import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { POST } from '@/app/api/lead/route';
import { LEAD_UNDELIVERED_MESSAGE } from '@/lib/leadDelivery';

const ORIGINAL_FETCH = globalThis.fetch;
const ENV_KEYS = [
  'GHL_PRIVATE_TOKEN',
  'GHL_LOCATION_ID',
  'GHL_PIPELINE_ID',
  'GHL_PIPELINE_STAGE_ID',
  'SUPABASE_URL',
  'SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'FAILURE_ALERT_WEBHOOK_URL',
  'FAILURE_ALERT_WEBHOOK_SECRET',
] as const;

type EnvSnapshot = Record<(typeof ENV_KEYS)[number], string | undefined>;

type FetchCall = {
  url: string;
  method: string;
  headers: Headers;
  body: string;
};

function snapshotEnv(): EnvSnapshot {
  return Object.fromEntries(ENV_KEYS.map((key) => [key, process.env[key]])) as EnvSnapshot;
}

function restoreEnv(snapshot: EnvSnapshot): void {
  for (const key of ENV_KEYS) {
    const value = snapshot[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function leadRequest(ip: string, overrides: Record<string, unknown> = {}): Request {
  return new Request('http://localhost/api/lead', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify({
      name: 'Pat Owner',
      email: 'pat@example.com',
      businessName: 'Harbor Co',
      phone: '8055550100',
      message: 'Need help with local SEO.',
      interest: 'digital',
      pagePath: '/contact',
      company_website: '',
      startedAt: Date.now() - 5_000,
      ...overrides,
    }),
  });
}

async function waitFor(predicate: () => boolean, timeoutMs = 500): Promise<void> {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (predicate()) return;
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  throw new Error('timed out waiting for condition');
}

describe('POST /api/lead', () => {
  let envSnapshot: EnvSnapshot;
  let calls: FetchCall[];

  beforeEach(() => {
    envSnapshot = snapshotEnv();
    calls = [];
    process.env.SUPABASE_URL = 'https://example.supabase.co';
    process.env.SUPABASE_ANON_KEY = 'anon-test-key';
    process.env.FAILURE_ALERT_WEBHOOK_URL = 'https://alerts.example.test/fail';
    process.env.FAILURE_ALERT_WEBHOOK_SECRET = 'alert-secret';
    delete process.env.GHL_PIPELINE_ID;
    delete process.env.GHL_PIPELINE_STAGE_ID;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  });

  afterEach(() => {
    globalThis.fetch = ORIGINAL_FETCH;
    restoreEnv(envSnapshot);
  });

  function mockFetch(handler: (call: FetchCall) => Response | Promise<Response>): void {
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      const headers = new Headers(init?.headers);
      const body = typeof init?.body === 'string' ? init.body : '';
      const call = { url, method: (init?.method || 'GET').toUpperCase(), headers, body };
      calls.push(call);
      return handler(call);
    }) as typeof fetch;
  }

  it('returns 503 and fires a failure alert when CRM secrets are missing', async () => {
    delete process.env.GHL_PRIVATE_TOKEN;
    delete process.env.GHL_LOCATION_ID;

    mockFetch((call) => {
      if (call.url.includes('/rest/v1/sbmc_lead_submissions') && call.method === 'POST') {
        return new Response(null, { status: 201 });
      }
      if (call.url.includes('/rpc/sbmc_lead_submissions_update_crm')) {
        return new Response(null, { status: 204 });
      }
      if (call.url === process.env.FAILURE_ALERT_WEBHOOK_URL) {
        return new Response(null, { status: 200 });
      }
      return jsonResponse(500, { error: `unexpected ${call.url}` });
    });

    const response = await POST(leadRequest('203.0.113.10'));
    const payload = (await response.json()) as { ok?: boolean; error?: string };

    assert.equal(response.status, 503);
    assert.equal(payload.ok, false);
    assert.equal(payload.error, LEAD_UNDELIVERED_MESSAGE);
    assert.match(payload.error ?? '', /\(805\) 307-7600/);
    assert.match(payload.error ?? '', /info@sbmc\.io/);

    const backup = calls.find((call) => call.url.endsWith('/rest/v1/sbmc_lead_submissions'));
    assert.ok(backup, 'expected a durable backup insert');
    const backupBody = JSON.parse(backup.body) as { id?: string; email?: string; crm_status?: string };
    assert.equal(backupBody.email, 'pat@example.com');
    assert.equal(backupBody.crm_status, 'pending');
    assert.ok(backupBody.id);

    await waitFor(() => calls.some((call) => call.url === process.env.FAILURE_ALERT_WEBHOOK_URL));
    const alert = calls.find((call) => call.url === process.env.FAILURE_ALERT_WEBHOOK_URL);
    assert.ok(alert);
    assert.equal(alert.headers.get('Authorization'), 'Bearer alert-secret');
    const alertBody = JSON.parse(alert.body) as {
      route?: string;
      errorCode?: string;
      leadBackupId?: string;
      email?: string;
    };
    assert.equal(alertBody.route, '/api/lead');
    assert.equal(alertBody.errorCode, 'missing_config');
    assert.equal(alertBody.leadBackupId, backupBody.id);
    assert.equal(alertBody.email, undefined);
    assert.equal(alert.body.includes('pat@example.com'), false);
    assert.equal(alert.body.includes('Need help with local SEO.'), false);
  });

  it('returns 502 and fires a failure alert when the CRM API fails', async () => {
    process.env.GHL_PRIVATE_TOKEN = 'ghl-token';
    process.env.GHL_LOCATION_ID = 'loc_test';

    mockFetch((call) => {
      if (call.url.includes('/rest/v1/sbmc_lead_submissions') && call.method === 'POST') {
        return new Response(null, { status: 201 });
      }
      if (call.url.includes('/rpc/sbmc_lead_submissions_update_crm')) {
        return new Response(null, { status: 204 });
      }
      if (call.url.includes('leadconnectorhq.com/contacts/upsert')) {
        return jsonResponse(400, { message: 'bad request' });
      }
      if (call.url === process.env.FAILURE_ALERT_WEBHOOK_URL) {
        return new Response(null, { status: 200 });
      }
      return jsonResponse(500, { error: `unexpected ${call.url}` });
    });

    const response = await POST(leadRequest('203.0.113.11'));
    const payload = (await response.json()) as { ok?: boolean; error?: string };

    assert.equal(response.status, 502);
    assert.equal(payload.ok, false);
    assert.equal(payload.error, LEAD_UNDELIVERED_MESSAGE);

    const backup = calls.find((call) => call.url.endsWith('/rest/v1/sbmc_lead_submissions'));
    assert.ok(backup);
    const backupBody = JSON.parse(backup.body) as { id?: string };

    const crmUpdate = calls.find((call) => call.url.includes('/rpc/sbmc_lead_submissions_update_crm'));
    assert.ok(crmUpdate);
    const updateBody = JSON.parse(crmUpdate.body) as { p_crm_status?: string; p_id?: string };
    assert.equal(updateBody.p_id, backupBody.id);
    assert.equal(updateBody.p_crm_status, 'failed');

    await waitFor(() => calls.some((call) => call.url === process.env.FAILURE_ALERT_WEBHOOK_URL));
    const alert = calls.find((call) => call.url === process.env.FAILURE_ALERT_WEBHOOK_URL);
    assert.ok(alert);
    const alertBody = JSON.parse(alert.body) as { errorCode?: string; leadBackupId?: string };
    assert.equal(alertBody.errorCode, 'crm_failed');
    assert.equal(alertBody.leadBackupId, backupBody.id);
  });

  it('returns 200 and saves a backup when the CRM accepts the lead', async () => {
    process.env.GHL_PRIVATE_TOKEN = 'ghl-token';
    process.env.GHL_LOCATION_ID = 'loc_test';

    mockFetch((call) => {
      if (call.url.includes('/rest/v1/sbmc_lead_submissions') && call.method === 'POST') {
        return new Response(null, { status: 201 });
      }
      if (call.url.includes('/rpc/sbmc_lead_submissions_update_crm')) {
        return new Response(null, { status: 204 });
      }
      if (call.url.includes('leadconnectorhq.com/contacts/upsert')) {
        return jsonResponse(200, { contact: { id: 'contact_123' } });
      }
      if (call.url === process.env.FAILURE_ALERT_WEBHOOK_URL) {
        return jsonResponse(500, { error: 'alert should not fire on success' });
      }
      return jsonResponse(500, { error: `unexpected ${call.url}` });
    });

    const response = await POST(leadRequest('203.0.113.12'));
    const payload = (await response.json()) as { ok?: boolean; discarded?: boolean };

    assert.equal(response.status, 200);
    assert.equal(payload.ok, true);
    assert.equal(payload.discarded, undefined);

    const backup = calls.find((call) => call.url.endsWith('/rest/v1/sbmc_lead_submissions'));
    assert.ok(backup, 'expected backup before CRM delivery');
    const backupIndex = calls.indexOf(backup);
    const crmIndex = calls.findIndex((call) => call.url.includes('leadconnectorhq.com/contacts/upsert'));
    assert.ok(crmIndex > backupIndex, 'backup must happen before the CRM call');

    const backupBody = JSON.parse(backup.body) as {
      id?: string;
      source_page?: string;
      company?: string;
      service?: string;
    };
    assert.equal(backupBody.source_page, '/contact');
    assert.equal(backupBody.company, 'Harbor Co');
    assert.equal(backupBody.service, 'digital');

    const crmUpdate = calls.find((call) => call.url.includes('/rpc/sbmc_lead_submissions_update_crm'));
    assert.ok(crmUpdate);
    const updateBody = JSON.parse(crmUpdate.body) as {
      p_crm_status?: string;
      p_crm_contact_id?: string;
    };
    assert.equal(updateBody.p_crm_status, 'delivered');
    assert.equal(updateBody.p_crm_contact_id, 'contact_123');

    await new Promise((resolve) => setTimeout(resolve, 30));
    assert.equal(
      calls.some((call) => call.url === process.env.FAILURE_ALERT_WEBHOOK_URL),
      false,
    );
  });

  it('discards a honeypot fill with the same success status and no CRM handoff', async () => {
    process.env.GHL_PRIVATE_TOKEN = 'ghl-token';
    process.env.GHL_LOCATION_ID = 'loc_test';

    mockFetch((call) => jsonResponse(500, { error: `unexpected ${call.url}` }));

    const response = await POST(
      leadRequest('203.0.113.14', { company_website: 'https://spam.example' }),
    );
    const payload = (await response.json()) as { ok?: boolean; discarded?: boolean };

    assert.equal(response.status, 200);
    assert.equal(payload.ok, true);
    assert.equal(payload.discarded, true);
    assert.equal(calls.length, 0);
  });

  it('does not mark a normal submit as discarded', async () => {
    process.env.GHL_PRIVATE_TOKEN = 'ghl-token';
    process.env.GHL_LOCATION_ID = 'loc_test';

    mockFetch((call) => {
      if (call.url.includes('/rest/v1/sbmc_lead_submissions') && call.method === 'POST') {
        return new Response(null, { status: 201 });
      }
      if (call.url.includes('/rpc/sbmc_lead_submissions_update_crm')) {
        return new Response(null, { status: 204 });
      }
      if (call.url.includes('leadconnectorhq.com/contacts/upsert')) {
        return jsonResponse(200, { contact: { id: 'contact_789' } });
      }
      return jsonResponse(500, { error: `unexpected ${call.url}` });
    });

    const response = await POST(leadRequest('203.0.113.15'));
    const payload = (await response.json()) as { ok?: boolean; discarded?: boolean };

    assert.equal(response.status, 200);
    assert.deepEqual(payload, { ok: true });
    assert.equal('discarded' in payload, false);
  });

  it('still delivers to the CRM when the backup store is unreachable', async () => {
    process.env.GHL_PRIVATE_TOKEN = 'ghl-token';
    process.env.GHL_LOCATION_ID = 'loc_test';

    mockFetch((call) => {
      if (call.url.includes('example.supabase.co')) {
        throw new Error('supabase down');
      }
      if (call.url.includes('leadconnectorhq.com/contacts/upsert')) {
        return jsonResponse(200, { contact: { id: 'contact_456' } });
      }
      return jsonResponse(500, { error: `unexpected ${call.url}` });
    });

    const response = await POST(leadRequest('203.0.113.13'));
    const payload = (await response.json()) as { ok?: boolean };
    assert.equal(response.status, 200);
    assert.equal(payload.ok, true);
  });
});
