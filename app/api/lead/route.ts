import { NextResponse } from 'next/server';
import { resolveAttribution } from '@/lib/attribution';
import { sendFailureAlert } from '@/lib/failureAlert';
import { submitWebsiteLead } from '@/lib/ghl';
import { backupLeadSubmission, updateLeadCrmOutcome } from '@/lib/leadBackup';
import { LEAD_UNDELIVERED_MESSAGE } from '@/lib/leadDelivery';
import { contactSchema } from '@/lib/schemas';
import { clientIp, rateLimit } from '@/lib/rateLimit';

export const runtime = 'nodejs';

const MIN_MS = 3_000;

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  if (!rateLimit(`lead:${ip}`)) {
    return NextResponse.json({ ok: false, error: 'Too many submissions. Try again shortly.' }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? 'Check the form and try again.' },
      { status: 400 },
    );
  }

  const lead = parsed.data;
  if (lead.company_website) {
    return NextResponse.json({ ok: true, discarded: true });
  }
  if (Date.now() - lead.startedAt < MIN_MS) {
    return NextResponse.json({ ok: false, error: 'Please take a moment and try again.' }, { status: 400 });
  }

  const attribution = resolveAttribution(request.headers.get('cookie'), lead.attribution);
  const sourcePage = lead.pagePath || '/';
  const attributedLead = { ...lead, attribution };

  const backupId = await backupLeadSubmission(attributedLead, sourcePage);
  const delivery = await submitWebsiteLead(attributedLead, sourcePage);

  if (delivery.ok) {
    await updateLeadCrmOutcome(backupId, {
      crmStatus: 'delivered',
      crmContactId: delivery.contactId,
    });
    return NextResponse.json({ ok: true });
  }

  const missingConfig = delivery.reason === 'missing_config';
  await updateLeadCrmOutcome(backupId, {
    crmStatus: missingConfig ? 'missing_config' : 'failed',
    crmError: delivery.error,
  });
  sendFailureAlert({
    route: '/api/lead',
    errorCode: missingConfig ? 'missing_config' : 'crm_failed',
    summary: missingConfig
      ? 'Lead CRM credentials are not configured.'
      : 'Lead CRM request failed.',
    leadBackupId: backupId,
  });

  return NextResponse.json(
    { ok: false, error: LEAD_UNDELIVERED_MESSAGE },
    { status: missingConfig ? 503 : 502 },
  );
}
