import { addonTags, type AddonId } from '@/lib/addons';
import {
  crmSafeAttributionCustomFields,
  emptyAttribution,
  formatAttributionNote,
  type Attribution,
} from '@/lib/attribution';
import { LEAD_DELIVERY_ERROR, type LeadDeliveryResult, type LeadFormType } from '@/lib/lead-delivery';
import { getLeadProvider } from '@/lib/leads';
import type { ContactInput } from '@/lib/schemas';
import { SITE_URL } from '@/lib/siteUrl';

const GHL_BASE = 'https://services.leadconnectorhq.com';
const GHL_VERSION = '2021-07-28';

const INTEREST_TAGS: Record<ContactInput['interest'], string> = {
  digital: 'interest-digital',
  print: 'interest-print',
  both: 'interest-both',
  unsure: 'interest-unsure',
};

export type CrmCustomField = { key: string; field_value: string };

export type CrmContactInput = {
  name: string;
  email?: string;
  phone?: string;
  companyName?: string;
  source: string;
  tags: string[];
  customFields?: CrmCustomField[];
};

function splitName(name: string): { firstName: string; lastName: string } {
  const parts = name.trim().split(/\s+/);
  const firstName = parts[0] ?? name;
  const lastName = parts.slice(1).join(' ');
  return { firstName, lastName };
}

function pageSlug(path: string): string {
  const cleaned = path.replace(/^\//, '').replace(/\/$/, '') || 'home';
  return cleaned.replace(/[^\w/-]+/g, '-').slice(0, 80);
}

export function crmConfigured(): boolean {
  return Boolean(process.env.GHL_PRIVATE_TOKEN && process.env.GHL_LOCATION_ID);
}

function headers(): HeadersInit {
  const token = process.env.GHL_PRIVATE_TOKEN;
  if (!token) {
    throw new Error('CRM token is not set.');
  }
  return {
    Authorization: `Bearer ${token}`,
    Version: GHL_VERSION,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
}

async function ghlFetch<T>(path: string, init: RequestInit): Promise<T> {
  const url = `${GHL_BASE}${path}`;
  let attempt = 0;
  // simple retry once on 5xx/429
  while (true) {
    const response = await fetch(url, {
      ...init,
      headers: { ...headers(), ...init.headers },
    });
    const text = await response.text();
    let json: unknown = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      json = { raw: text };
    }
    if (response.ok) {
      return json as T;
    }
    const status = response.status;
    const shouldRetry = (status === 429 || (status >= 500 && status <= 599)) && attempt < 1;
    console.error('[crm] request failed', {
      path,
      status,
      method: (init.method || 'GET').toString(),
      bodyPreview:
        typeof init.body === 'string'
          ? init.body.slice(0, 200)
          : init.body
          ? '[non-string body]'
          : '',
      response: json,
      attempt,
      willRetry: shouldRetry,
    });
    if (!shouldRetry) {
      throw new Error(`CRM ${path} failed (${status})`);
    }
    attempt += 1;
    await new Promise((r) => setTimeout(r, 350));
  }
}

function compactCustomFields(fields: CrmCustomField[] | undefined): CrmCustomField[] {
  if (!fields?.length) return [];
  return fields.filter((field) => field.key.trim() && field.field_value.trim());
}

export async function upsertCrmContact(input: CrmContactInput): Promise<string> {
  const locationId = process.env.GHL_LOCATION_ID;
  if (!locationId) {
    throw new Error('CRM location is not set.');
  }
  const { firstName, lastName } = splitName(input.name);
  const customFields = compactCustomFields(input.customFields);
  const payload = {
    locationId,
    firstName,
    lastName,
    ...(input.email ? { email: input.email } : {}),
    ...(input.phone ? { phone: input.phone } : {}),
    ...(input.companyName ? { companyName: input.companyName } : {}),
    source: input.source,
    tags: input.tags,
    ...(customFields.length ? { customFields } : {}),
  };

  try {
    const result = await ghlFetch<{ contact?: { id?: string }; id?: string }>(
      '/contacts/upsert',
      { method: 'POST', body: JSON.stringify(payload) },
    );
    const contactId = result.contact?.id ?? result.id;
    if (!contactId) throw new Error('CRM upsert returned no contact id.');
    return contactId;
  } catch (error) {
    if (!customFields.length) throw error;
    console.error('[crm] upsert with custom fields failed, retrying without them', error);
    const retryPayload = { ...payload };
    delete retryPayload.customFields;
    const result = await ghlFetch<{ contact?: { id?: string }; id?: string }>(
      '/contacts/upsert',
      { method: 'POST', body: JSON.stringify(retryPayload) },
    );
    const contactId = result.contact?.id ?? result.id;
    if (!contactId) throw new Error('CRM upsert returned no contact id.');
    return contactId;
  }
}

export async function createCrmNote(contactId: string, body: string): Promise<void> {
  await ghlFetch(`/contacts/${contactId}/notes`, {
    method: 'POST',
    body: JSON.stringify({ body }),
  });
}

export async function upsertGhlContact(
  lead: ContactInput,
  pagePath: string,
): Promise<string | undefined> {
  const tags = [
    'website-lead',
    pageSlug(pagePath),
    INTEREST_TAGS[lead.interest],
  ];
  if (pagePath.includes('/services/print-and-apparel') || pagePath.includes('/services/screen-printing') || pagePath.includes('/services/custom-apparel') || pagePath.includes('/services/promotional-products') || pagePath.includes('/services/team-stores')) {
    if (!tags.includes('interest-print')) tags.push('interest-print');
  }

  return upsertCrmContact({
    name: lead.name,
    email: lead.email,
    phone: lead.phone || undefined,
    companyName: lead.businessName,
    source: `Website ${pagePath || '/'}`,
    tags,
    customFields: [
      { key: 'message', field_value: lead.message },
      { key: 'lead_page_url', field_value: lead.pageUrl || `${SITE_URL}${pagePath || '/'}` },
      { key: 'lead_form_type', field_value: 'contact' },
      ...crmSafeAttributionCustomFields(lead.attribution),
    ],
  });
}

export async function createGhlOpportunity(
  contactId: string,
  businessName: string,
  interest: ContactInput['interest'],
): Promise<void> {
  const locationId = process.env.GHL_LOCATION_ID;
  const pipelineId = process.env.GHL_PIPELINE_ID;
  const defaultStage = process.env.GHL_PIPELINE_STAGE_ID;
  const printStage = process.env.GHL_PRINT_STAGE_ID;
  if (!locationId || !pipelineId || !defaultStage) {
    console.info('[crm] skipping opportunity because pipeline env is not fully set');
    return;
  }
  const printTagged = interest === 'print' || interest === 'both';
  const pipelineStageId =
    printTagged && printStage ? printStage : defaultStage;

  await ghlFetch('/opportunities/', {
    method: 'POST',
    body: JSON.stringify({
      locationId,
      pipelineId,
      pipelineStageId,
      contactId,
      name: `${businessName} website`,
      status: 'open',
      source: 'website',
    }),
  });
}

export type PaidEnrollment = {
  name: string;
  email: string;
  phone?: string;
  businessName: string;
  interval: 'month' | 'year';
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  status: 'paid' | 'failed' | 'cancelled' | 'refunded' | 'disputed';
  addons?: AddonId[];
  attribution?: Attribution;
};

export async function enrollPaidClient(enrollment: PaidEnrollment): Promise<void> {
  const locationId = process.env.GHL_LOCATION_ID;
  if (!process.env.GHL_PRIVATE_TOKEN || !locationId) {
    console.info('[crm] skipping paid enroll because CRM env is not set');
    return;
  }

  const { firstName, lastName } = splitName(enrollment.name || 'Local Lead Plan client');
  const intervalTag =
    enrollment.interval === 'year' ? '805-system-annual' : '805-system-monthly';
  const statusTag = `805-system-${enrollment.status}`;
  const tags = ['website-client', '805-system', intervalTag, statusTag, ...addonTags(enrollment.addons ?? [])];

  const result = await ghlFetch<{ contact?: { id?: string }; id?: string }>(
    '/contacts/upsert',
    {
      method: 'POST',
      body: JSON.stringify({
        locationId,
        firstName,
        lastName,
        email: enrollment.email,
        ...(enrollment.phone ? { phone: enrollment.phone } : {}),
        companyName: enrollment.businessName,
        source: 'Website /get-started',
        tags,
        customFields: crmSafeAttributionCustomFields(enrollment.attribution ?? emptyAttribution()),
      }),
    },
  );
  const contactId = result.contact?.id ?? result.id;
  if (!contactId) return;

  const intervalLabel = enrollment.interval === 'year' ? 'annual' : 'monthly';
  const addonNote = enrollment.addons?.length
    ? `Add-ons: ${enrollment.addons.join(', ')}.`
    : '';
  const noteParts = [
    `Local Lead Plan ${intervalLabel}: ${enrollment.status}.`,
    addonNote,
    enrollment.stripeCustomerId ? `Stripe customer ${enrollment.stripeCustomerId}.` : '',
    enrollment.stripeSubscriptionId
      ? `Subscription ${enrollment.stripeSubscriptionId}.`
      : '',
  ].filter(Boolean);

  try {
    await createCrmNote(contactId, noteParts.join(' '));
  } catch (error) {
    console.error('[crm] paid note failed', error);
  }

  if (enrollment.status !== 'paid') return;

  const workflowId = process.env.GHL_PAID_WORKFLOW_ID;
  if (workflowId) {
    try {
      await ghlFetch(`/contacts/${contactId}/workflow/${workflowId}`, {
        method: 'POST',
        body: JSON.stringify({}),
      });
    } catch (error) {
      console.error('[crm] workflow enroll failed', error);
    }
  }

  const pipelineId = process.env.GHL_PIPELINE_ID;
  const paidStage = process.env.GHL_PAID_STAGE_ID;
  if (pipelineId && paidStage) {
    try {
      await ghlFetch('/opportunities/', {
        method: 'POST',
        body: JSON.stringify({
          locationId,
          pipelineId,
          pipelineStageId: paidStage,
          contactId,
          name: `${enrollment.businessName || firstName} Local Lead Plan ${intervalLabel}`,
          status: 'open',
          source: 'website-checkout',
        }),
      });
    } catch (error) {
      console.error('[crm] paid opportunity failed', error);
    }
  }
}

function websiteLeadNote(
  lead: ContactInput,
  pagePath: string,
  pageUrl: string,
  formType: LeadFormType,
): string {
  return [
    `Form type: ${formType}`,
    `Page URL: ${pageUrl}`,
    `Page path: ${pagePath || '/'}`,
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone || '(none)'}`,
    `Business: ${lead.businessName}`,
    `Interest: ${lead.interest}`,
    '',
    'Message:',
    lead.message,
    '',
    'Attribution:',
    formatAttributionNote(lead.attribution),
  ].join('\n');
}

async function deliverViaRealFallback(lead: ContactInput): Promise<boolean> {
  const provider = (process.env.LEAD_PROVIDER ?? '').toLowerCase();
  if (provider !== 'webhook' || !process.env.LEAD_WEBHOOK_URL) return false;
  try {
    const result = await getLeadProvider().send({ type: 'contact', ...lead });
    return result.ok;
  } catch (error) {
    console.error('[lead] fallback provider failed', error);
    return false;
  }
}

export async function submitWebsiteLead(
  lead: ContactInput,
  pagePath: string,
): Promise<LeadDeliveryResult> {
  const resolvedPath = pagePath || '/';
  const pageUrl = lead.pageUrl?.trim() || `${SITE_URL}${resolvedPath}`;

  if (crmConfigured()) {
    try {
      const contactId = await upsertGhlContact({ ...lead, pageUrl }, resolvedPath);
      if (!contactId) {
        throw new Error('CRM upsert returned no contact id.');
      }
      await createCrmNote(contactId, websiteLeadNote(lead, resolvedPath, pageUrl, 'contact'));
      try {
        await createGhlOpportunity(contactId, lead.businessName, lead.interest);
      } catch (error) {
        console.error('[crm] opportunity failed after contact delivery', error);
      }
      return { ok: true };
    } catch (error) {
      console.error('[crm] website lead delivery failed', error);
    }
  } else {
    console.error('[crm] website lead skipped because CRM credentials are missing');
  }

  if (await deliverViaRealFallback(lead)) {
    return { ok: true };
  }

  return { ok: false, error: LEAD_DELIVERY_ERROR };
}

export async function recordCheckoutStart(input: {
  name: string;
  email: string;
  phone?: string;
  addons?: AddonId[];
  attribution?: Attribution;
}): Promise<void> {
  const locationId = process.env.GHL_LOCATION_ID;
  if (!process.env.GHL_PRIVATE_TOKEN || !locationId) {
    console.info('[crm] skipping checkout-start because CRM env is not set');
    return;
  }
  const { firstName, lastName } = splitName(input.name);
  const tags = [
    'website-lead',
    '805-system',
    '805-system-checkout-started',
    pageSlug('/get-started'),
    ...addonTags(input.addons ?? []),
  ];
  try {
    await ghlFetch('/contacts/upsert', {
      method: 'POST',
      body: JSON.stringify({
        locationId,
        firstName,
        lastName,
        email: input.email,
        ...(input.phone ? { phone: input.phone } : {}),
        source: 'Website /get-started',
        tags,
        customFields: crmSafeAttributionCustomFields(input.attribution ?? emptyAttribution()),
      }),
    });
  } catch (error) {
    console.error('[crm] checkout-start upsert failed', error);
  }
}
