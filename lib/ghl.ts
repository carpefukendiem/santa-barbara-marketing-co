import { addonTags, type AddonId } from '@/lib/addons';
import {
  attributionCustomFields,
  emptyAttribution,
  type Attribution,
} from '@/lib/attribution';
import type { ContactInput } from '@/lib/schemas';

const GHL_BASE = 'https://services.leadconnectorhq.com';
const GHL_VERSION = '2021-07-28';

const INTEREST_TAGS: Record<ContactInput['interest'], string> = {
  digital: 'interest-digital',
  print: 'interest-print',
  both: 'interest-both',
  unsure: 'interest-unsure',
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

function headers(): HeadersInit {
  const token = process.env.GHL_PRIVATE_TOKEN;
  if (!token) {
    throw new Error('GHL_PRIVATE_TOKEN is not set.');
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
    console.error('[ghl] request failed', {
      path,
      status,
      method: (init.method || 'GET').toString(),
      attempt,
      willRetry: shouldRetry,
    });
    if (!shouldRetry) {
      throw new Error(`GHL ${path} failed (${status})`);
    }
    attempt += 1;
    await new Promise((r) => setTimeout(r, 350));
  }
}

export async function upsertGhlContact(
  lead: ContactInput,
  pagePath: string,
): Promise<string | undefined> {
  const locationId = process.env.GHL_LOCATION_ID;
  if (!locationId) {
    throw new Error('GHL_LOCATION_ID is not set.');
  }
  const { firstName, lastName } = splitName(lead.name);
  const tags = [
    'website-lead',
    pageSlug(pagePath),
    INTEREST_TAGS[lead.interest],
  ];
  if (pagePath.includes('/services/print-and-apparel') || pagePath.includes('/services/screen-printing') || pagePath.includes('/services/custom-apparel') || pagePath.includes('/services/promotional-products') || pagePath.includes('/services/team-stores')) {
    if (!tags.includes('interest-print')) tags.push('interest-print');
  }

  const payload = {
    locationId,
    firstName,
    lastName,
    email: lead.email,
    ...(lead.phone ? { phone: lead.phone } : {}),
    companyName: lead.businessName,
    source: `Website — ${pagePath || '/'}`,
    tags,
    customFields: [
      { key: 'message', field_value: lead.message },
      ...attributionCustomFields(lead.attribution),
    ],
  };

  const result = await ghlFetch<{ contact?: { id?: string }; id?: string }>(
    '/contacts/upsert',
    { method: 'POST', body: JSON.stringify(payload) },
  );
  return result.contact?.id ?? result.id;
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
    console.info('[ghl] skipping opportunity — pipeline env not fully set');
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
      name: `${businessName} — website`,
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
    console.info('[ghl] skipping paid enroll — GHL env not set');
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
        source: 'Website — /get-started',
        tags,
        customFields: attributionCustomFields(enrollment.attribution ?? emptyAttribution()),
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
    `Local Lead Plan ${intervalLabel} — ${enrollment.status}.`,
    addonNote,
    enrollment.stripeCustomerId ? `Stripe customer ${enrollment.stripeCustomerId}.` : '',
    enrollment.stripeSubscriptionId
      ? `Subscription ${enrollment.stripeSubscriptionId}.`
      : '',
  ].filter(Boolean);

  try {
    await ghlFetch(`/contacts/${contactId}/notes`, {
      method: 'POST',
      body: JSON.stringify({ body: noteParts.join(' ') }),
    });
  } catch (error) {
    console.error('[ghl] paid note failed', error);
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
      console.error('[ghl] workflow enroll failed', error);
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
          name: `${enrollment.businessName || firstName} — Local Lead Plan ${intervalLabel}`,
          status: 'open',
          source: 'website-checkout',
        }),
      });
    } catch (error) {
      console.error('[ghl] paid opportunity failed', error);
    }
  }
}

export type WebsiteLeadDelivery =
  | { ok: true; contactId?: string }
  | { ok: false; reason: 'missing_config' | 'crm_failed'; error: string };

export async function submitWebsiteLead(
  lead: ContactInput,
  pagePath: string,
): Promise<WebsiteLeadDelivery> {
  if (!process.env.GHL_PRIVATE_TOKEN?.trim() || !process.env.GHL_LOCATION_ID?.trim()) {
    console.error('[ghl] website lead blocked — CRM env not set');
    return {
      ok: false,
      reason: 'missing_config',
      error: 'CRM credentials are not configured.',
    };
  }

  try {
    const contactId = await upsertGhlContact(lead, pagePath);
    if (contactId) {
      try {
        await createGhlOpportunity(contactId, lead.businessName, lead.interest);
      } catch (error) {
        console.error('[ghl] opportunity create failed after contact upsert', {
          contactId,
          message: error instanceof Error ? error.message : 'unknown',
        });
      }
    }
    return { ok: true, contactId };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'CRM request failed';
    console.error('[ghl] website lead submit failed', { message });
    return { ok: false, reason: 'crm_failed', error: message };
  }
}

export type ALaCarteBuyerSync = {
  name: string;
  email: string;
  phone?: string;
  services: string[];
  serviceNames: string[];
  amountTotalCents?: number | null;
  sessionId: string;
  citationMaintenanceDay91: boolean;
};

export async function syncALaCarteBuyer(
  buyer: ALaCarteBuyerSync,
): Promise<void> {
  const locationId = process.env.GHL_LOCATION_ID;
  if (!process.env.GHL_PRIVATE_TOKEN || !locationId) {
    console.info('[ghl] skipping a la carte sync: CRM env not set');
    return;
  }

  const { firstName, lastName } = splitName(buyer.name || 'A la carte buyer');
  const tags = [
    'a-la-carte-buyer',
    ...buyer.services.map((slug) => `service:${slug}`),
    ...(buyer.citationMaintenanceDay91 ? ['citation-maintenance-day91'] : []),
  ];

  try {
    const result = await ghlFetch<{ contact?: { id?: string }; id?: string }>(
      '/contacts/upsert',
      {
        method: 'POST',
        body: JSON.stringify({
          locationId,
          firstName,
          lastName,
          email: buyer.email,
          ...(buyer.phone ? { phone: buyer.phone } : {}),
          source: 'Website a la carte checkout',
          tags,
        }),
      },
    );
    const contactId = result.contact?.id ?? result.id;
    if (!contactId) return;

    const amount =
      typeof buyer.amountTotalCents === 'number'
        ? `$${(buyer.amountTotalCents / 100).toFixed(2)}`
        : 'amount unavailable';
    const note = [
      `A la carte purchase: ${buyer.serviceNames.join(', ') || buyer.services.join(', ')}.`,
      `Total paid: ${amount}.`,
      `Stripe session ${buyer.sessionId}.`,
      buyer.citationMaintenanceDay91
        ? 'Includes $300 3-month Local Citation Campaign build; optional $49/month ongoing maintenance starts Day 91.'
        : '',
    ]
      .filter(Boolean)
      .join(' ');

    try {
      const existing = await ghlFetch<{
        notes?: Array<{ body?: string | null }>;
      }>(`/contacts/${contactId}/notes`, { method: 'GET' });
      const alreadyNoted = (existing.notes ?? []).some((item) =>
        item.body?.includes(buyer.sessionId),
      );
      if (alreadyNoted) return;
    } catch (error) {
      console.error('[ghl] a la carte note lookup failed', error);
    }

    try {
      await ghlFetch(`/contacts/${contactId}/notes`, {
        method: 'POST',
        body: JSON.stringify({ body: note }),
      });
    } catch (error) {
      console.error('[ghl] a la carte note failed', error);
    }
  } catch (error) {
    console.error('[ghl] a la carte buyer sync failed', error);
  }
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
    console.info('[ghl] skipping checkout-start — GHL env not set');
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
        source: 'Website — /get-started',
        tags,
        customFields: attributionCustomFields(input.attribution ?? emptyAttribution()),
      }),
    });
  } catch (error) {
    console.error('[ghl] checkout-start upsert failed', error);
  }
}
