import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { sendFailureAlert } from '@/lib/failureAlert';

const ORIGINAL_FETCH = globalThis.fetch;

describe('sendFailureAlert', () => {
  const originalUrl = process.env.FAILURE_ALERT_WEBHOOK_URL;
  const originalSecret = process.env.FAILURE_ALERT_WEBHOOK_SECRET;

  beforeEach(() => {
    process.env.FAILURE_ALERT_WEBHOOK_URL = 'https://alerts.example.test/fail';
    process.env.FAILURE_ALERT_WEBHOOK_SECRET = 'alert-secret';
  });

  afterEach(() => {
    globalThis.fetch = ORIGINAL_FETCH;
    if (originalUrl === undefined) delete process.env.FAILURE_ALERT_WEBHOOK_URL;
    else process.env.FAILURE_ALERT_WEBHOOK_URL = originalUrl;
    if (originalSecret === undefined) delete process.env.FAILURE_ALERT_WEBHOOK_SECRET;
    else process.env.FAILURE_ALERT_WEBHOOK_SECRET = originalSecret;
  });

  it('posts a bearer-authenticated JSON alert without waiting on the caller', async () => {
    let captured: { url: string; headers: Headers; body: string } | null = null;
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      captured = {
        url: typeof input === 'string' ? input : input instanceof URL ? input.href : input.url,
        headers: new Headers(init?.headers),
        body: typeof init?.body === 'string' ? init.body : '',
      };
      return new Response(null, { status: 200 });
    }) as typeof fetch;

    sendFailureAlert({
      route: '/api/checkout',
      errorCode: 'missing_config',
      summary: 'Stripe is not configured.',
    });

    const started = Date.now();
    while (!captured && Date.now() - started < 500) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }

    assert.ok(captured);
    assert.equal(captured.url, 'https://alerts.example.test/fail');
    assert.equal(captured.headers.get('Authorization'), 'Bearer alert-secret');
    const payload = JSON.parse(captured.body) as {
      route?: string;
      errorCode?: string;
      summary?: string;
      timestamp?: string;
    };
    assert.equal(payload.route, '/api/checkout');
    assert.equal(payload.errorCode, 'missing_config');
    assert.equal(payload.summary, 'Stripe is not configured.');
    assert.equal(typeof payload.timestamp, 'string');
  });
});
