import { NextResponse } from 'next/server';
import {
  buildALaCarteCheckoutPlan,
  validateALaCarteServiceSlugs,
} from '@/lib/a-la-carte-checkout';
import { clientIp, rateLimit } from '@/lib/rateLimit';
import { getStripe } from '@/lib/stripe';
import { absoluteUrl } from '@/lib/utils';

export const runtime = 'nodejs';

const INTEGRATION_IDENTIFIER = 'sbmc-alacarte-wkqpmnrs';

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  if (!rateLimit(`checkout-a-la-carte:${ip}`)) {
    return NextResponse.json(
      { ok: false, error: 'Too many attempts. Try again shortly.' },
      { status: 429 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  const serviceSlugs =
    json && typeof json === 'object' && 'serviceSlugs' in json
      ? (json as { serviceSlugs?: unknown }).serviceSlugs
      : undefined;
  const validation = validateALaCarteServiceSlugs(serviceSlugs);
  if (!validation.ok) {
    return NextResponse.json({ ok: false, error: validation.error }, { status: 400 });
  }

  const plan = buildALaCarteCheckoutPlan(validation.slugs);
  if (plan.kind === 'citation-link') {
    return NextResponse.json({ ok: true, url: plan.url, mode: 'citation' });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Checkout is not available right now. Call (805) 307-7600 and we will enroll you from there.',
      },
      { status: 503 },
    );
  }

  try {
    const origin = absoluteUrl('/');
    const session = await stripe.checkout.sessions.create({
      mode: plan.mode,
      line_items: plan.lineItems,
      success_url: `${origin}/services/checkout-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/services?checkout=canceled`,
      phone_number_collection: { enabled: true },
      billing_address_collection: 'required',
      metadata: plan.metadata,
      client_reference_id: `a-la-carte-${plan.slugs.join('-')}`.slice(0, 200),
      integration_identifier: INTEGRATION_IDENTIFIER,
      ...(plan.mode === 'payment'
        ? {
            customer_creation: 'always' as const,
            payment_intent_data: { metadata: plan.metadata },
          }
        : { subscription_data: { metadata: plan.metadata } }),
    });

    if (!session.url) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Checkout could not start. Call (805) 307-7600 and we will send a link.',
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      url: session.url,
      mode: plan.mode,
    });
  } catch (error) {
    console.error('[checkout] a la carte session create failed', error);
    return NextResponse.json(
      {
        ok: false,
        error:
          'Checkout could not start. Call (805) 307-7600 and we will enroll you from there.',
      },
      { status: 502 },
    );
  }
}
