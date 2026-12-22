import { NextResponse } from 'next/server';
import { clientIp, rateLimit } from '@/lib/rateLimit';
import { demoLeadSchema, submitDemoLead } from '@/lib/demo-leads';
import { LEAD_DELIVERY_ERROR } from '@/lib/lead-delivery';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  if (!rateLimit(`demo-lead:${ip}`)) {
    return NextResponse.json(
      { ok: false, error: 'Too many submissions. Try again shortly.' },
      { status: 429 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  const parsed = demoLeadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? 'Check the form and try again.',
      },
      { status: 400 },
    );
  }

  const lead = parsed.data;

  // Honeypot: pretend success, do not forward
  if (lead.company_website && lead.company_website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const result = await submitDemoLead(lead);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error || LEAD_DELIVERY_ERROR },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
