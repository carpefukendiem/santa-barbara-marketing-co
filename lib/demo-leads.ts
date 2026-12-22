import { z } from 'zod';
import { crmConfigured, createCrmNote, upsertCrmContact } from '@/lib/ghl';
import { LEAD_DELIVERY_ERROR, type LeadDeliveryResult } from '@/lib/lead-delivery';
import { SITE_URL } from '@/lib/siteUrl';

export const DEMO_CLAIM_TAG = 'demo-claim-lead';
export const LAUNCH_DETAILS_TAG = 'launch-details-submitted';
export const GIZZMOVEST_QUESTIONS_TAG = 'gizzmovest-demo-questions';
export const LAUNCH_DETAILS_NOTE_PREFIX = 'Post-Payment Launch Details ($99/mo Demo Site)';

const optionalEmail = z
  .string()
  .trim()
  .max(200)
  .optional()
  .default('')
  .refine(
    (value) => value === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    'Enter a valid email.',
  );

export const demoLeadSchema = z.object({
  name: z.string().trim().min(1, 'Name is required.').max(120),
  phone: z.string().trim().min(7, 'Phone is required.').max(40),
  email: optionalEmail,
  best_time: z.string().trim().max(80).optional().default(''),
  note: z.string().trim().max(2000).optional().default(''),
  business_slug: z.string().trim().min(1).max(120),
  business_name: z.string().trim().min(1).max(200),
  demo_url: z.string().trim().max(500).optional().default(''),
  page_url: z.string().trim().max(500).optional().default(''),
  form_type: z.enum(['demo-claim', 'launch-details']).optional(),
  domain: z.string().trim().max(300).optional().default(''),
  tweaks: z.string().trim().max(2000).optional().default(''),
  company_website: z.string().optional(),
});

export type DemoLeadInput = z.infer<typeof demoLeadSchema>;

export type PackedLaunchDetails = {
  domain: string;
  tweaks: string;
  email: string;
};

export function isLaunchDetailsSubmission(lead: DemoLeadInput): boolean {
  if (lead.form_type === 'launch-details') return true;
  if (lead.business_slug.startsWith('launch-details-')) return true;
  return lead.note.startsWith(LAUNCH_DETAILS_NOTE_PREFIX);
}

export function parsePackedLaunchDetails(note: string): PackedLaunchDetails {
  const domainMatch = note.match(/^Domain:\s*(.*)$/m);
  const tweaksMatch = note.match(/^Tweaks before launch:\s*(.*)$/m);
  const emailMatch = note.match(/^Contact email:\s*(.*)$/m);
  const domain = (domainMatch?.[1] ?? '').trim();
  const tweaks = (tweaksMatch?.[1] ?? '').trim();
  const email = (emailMatch?.[1] ?? '').trim();
  return {
    domain: domain === 'Not provided' ? '' : domain,
    tweaks: tweaks === 'None listed' ? '' : tweaks,
    email: email === '(none)' ? '' : email,
  };
}

function pageUrlFor(lead: DemoLeadInput, fallbackPath: string): string {
  return lead.page_url || lead.demo_url || `${SITE_URL}${fallbackPath}`;
}

function demoClaimNote(lead: DemoLeadInput, pageUrl: string): string {
  return [
    'Form type: demo-claim',
    `Page URL: ${pageUrl}`,
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email || '(none)'}`,
    `Best time: ${lead.best_time || '(none)'}`,
    `Business: ${lead.business_name}`,
    `Business slug: ${lead.business_slug}`,
    `Demo URL: ${lead.demo_url || '(none)'}`,
    '',
    'Note:',
    lead.note || '(none)',
  ].join('\n');
}

function launchDetailsNote(
  lead: DemoLeadInput,
  pageUrl: string,
  domain: string,
  tweaks: string,
  email: string,
): string {
  return [
    'Form type: launch-details',
    `Page URL: ${pageUrl}`,
    `Business: ${lead.business_name}`,
    `Domain: ${domain || '(none)'}`,
    `Tweaks: ${tweaks || '(none)'}`,
    `Email: ${email || '(none)'}`,
    `Phone: ${lead.phone}`,
    '',
    'Full submission:',
    lead.note || '(none)',
  ].join('\n');
}

export async function submitDemoLead(lead: DemoLeadInput): Promise<LeadDeliveryResult> {
  if (!crmConfigured()) {
    console.error('[crm] demo lead skipped because CRM credentials are missing');
    return { ok: false, error: LEAD_DELIVERY_ERROR };
  }

  const launchDetails = isLaunchDetailsSubmission(lead);
  const packed = launchDetails ? parsePackedLaunchDetails(lead.note) : null;
  const email = lead.email || packed?.email || '';
  const domain = lead.domain || packed?.domain || '';
  const tweaks = lead.tweaks || packed?.tweaks || '';
  const pageUrl = pageUrlFor(
    lead,
    launchDetails ? '/demos/claim/welcome' : `/demos/${lead.business_slug}`,
  );

  try {
    if (launchDetails) {
      const contactId = await upsertCrmContact({
        name: lead.name,
        email: email || undefined,
        phone: lead.phone,
        companyName: lead.business_name,
        source: 'Website launch details',
        tags: [LAUNCH_DETAILS_TAG],
        customFields: [
          { key: 'demo_business_name', field_value: lead.business_name },
          { key: 'demo_url', field_value: lead.demo_url },
          { key: 'launch_domain', field_value: domain },
          { key: 'launch_tweaks', field_value: tweaks },
          { key: 'lead_page_url', field_value: pageUrl },
          { key: 'lead_form_type', field_value: 'launch-details' },
        ],
      });
      await createCrmNote(contactId, launchDetailsNote(lead, pageUrl, domain, tweaks, email));
      return { ok: true };
    }

    const contactId = await upsertCrmContact({
      name: lead.name,
      email: email || undefined,
      phone: lead.phone,
      companyName: lead.business_name,
      source: 'Website demo claim',
      tags: [DEMO_CLAIM_TAG],
      customFields: [
        { key: 'demo_business_name', field_value: lead.business_name },
        { key: 'demo_url', field_value: lead.demo_url },
        { key: 'lead_best_time', field_value: lead.best_time },
        { key: 'lead_page_url', field_value: pageUrl },
        { key: 'lead_form_type', field_value: 'demo-claim' },
      ],
    });
    await createCrmNote(contactId, demoClaimNote(lead, pageUrl));
    return { ok: true };
  } catch (error) {
    console.error('[crm] demo lead delivery failed', error);
    return { ok: false, error: LEAD_DELIVERY_ERROR };
  }
}
