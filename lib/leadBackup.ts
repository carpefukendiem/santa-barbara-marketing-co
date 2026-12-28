import { randomUUID } from 'crypto';
import type { ContactInput } from '@/lib/schemas';

export type LeadCrmStatus = 'pending' | 'delivered' | 'failed' | 'missing_config';

type SupabaseConfig = { url: string; key: string };

function supabaseConfig(): SupabaseConfig | null {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, '');
  if (!url) return null;
  const anon = process.env.SUPABASE_ANON_KEY?.trim();
  if (anon) return { url, key: anon };
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (service) return { url, key: service };
  return null;
}

function clip(value: string | undefined, max: number): string {
  return (value ?? '').trim().slice(0, max);
}

function rawPayload(lead: ContactInput, sourcePage: string): Record<string, unknown> {
  return {
    name: lead.name,
    email: lead.email,
    phone: lead.phone || '',
    businessName: lead.businessName,
    message: lead.message,
    interest: lead.interest,
    pagePath: sourcePage,
    attribution: lead.attribution ?? {},
  };
}

/**
 * Best-effort durable backup. Returns the row id when the insert succeeds.
 * Never throws: a down or unconfigured store must not block CRM delivery.
 */
export async function backupLeadSubmission(
  lead: ContactInput,
  sourcePage: string,
): Promise<string | null> {
  const config = supabaseConfig();
  if (!config) {
    console.error('[lead] backup skipped — Supabase is not configured');
    return null;
  }

  const id = randomUUID();
  try {
    const response = await fetch(`${config.url}/rest/v1/sbmc_lead_submissions`, {
      method: 'POST',
      headers: {
        apikey: config.key,
        Authorization: `Bearer ${config.key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        id,
        source_page: clip(sourcePage, 200),
        name: clip(lead.name, 120),
        email: clip(lead.email, 254),
        phone: clip(lead.phone, 40),
        company: clip(lead.businessName, 160),
        service: clip(lead.interest, 40),
        message: clip(lead.message, 4000),
        raw_payload: rawPayload(lead, sourcePage),
        crm_status: 'pending',
      }),
    });
    if (!response.ok) {
      console.error('[lead] backup insert failed', { status: response.status, id });
      return null;
    }
    return id;
  } catch {
    console.error('[lead] backup insert unreachable', { id });
    return null;
  }
}

export async function updateLeadCrmOutcome(
  id: string | null,
  outcome: {
    crmStatus: LeadCrmStatus;
    crmContactId?: string;
    crmError?: string;
  },
): Promise<void> {
  if (!id) return;
  const config = supabaseConfig();
  if (!config) return;

  try {
    const response = await fetch(
      `${config.url}/rest/v1/rpc/sbmc_lead_submissions_update_crm`,
      {
        method: 'POST',
        headers: {
          apikey: config.key,
          Authorization: `Bearer ${config.key}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          p_id: id,
          p_crm_status: outcome.crmStatus,
          p_crm_contact_id: clip(outcome.crmContactId, 80),
          p_crm_error: clip(outcome.crmError, 240),
        }),
      },
    );
    if (!response.ok) {
      console.error('[lead] backup crm update failed', {
        status: response.status,
        id,
      });
    }
  } catch {
    console.error('[lead] backup crm update unreachable', { id });
  }
}
