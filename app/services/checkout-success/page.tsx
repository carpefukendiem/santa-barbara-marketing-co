import type { Metadata } from 'next';
import { ClearBundleOnSuccess } from '@/components/a-la-carte/ClearBundleOnSuccess';
import { Button } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { JsonLd } from '@/components/seo/JsonLd';
import { getALaCarteService } from '@/data/a-la-carte-services';
import { site } from '@/data/site';
import { isALaCarteBundleMetadata } from '@/lib/a-la-carte-checkout';
import { getStripe } from '@/lib/stripe';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { formatUsd } from '@/lib/utils';

export const metadata: Metadata = {
  ...buildMetadata({
    title: 'A la carte checkout complete',
    description:
      'Payment received for Santa Barbara Marketing Co white-glove a la carte services. Our team will follow up with next steps.',
    path: '/services/checkout-success',
    noIndex: true,
  }),
};

type SuccessPageProps = {
  searchParams: Promise<{ session_id?: string }>;
};

async function loadALaCarteSession(sessionId: string | undefined) {
  if (!sessionId || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return null;
  const stripe = getStripe();
  if (!stripe) return null;
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (!isALaCarteBundleMetadata(session.metadata)) return null;
    return session;
  } catch (error) {
    console.error('[checkout] a la carte success lookup failed', error);
    return null;
  }
}

export default async function ALaCarteCheckoutSuccessPage({
  searchParams,
}: SuccessPageProps) {
  const { session_id: sessionId } = await searchParams;
  const session = await loadALaCarteSession(sessionId);
  const slugs = (session?.metadata?.services ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  const services = slugs
    .map((slug) => getALaCarteService(slug))
    .filter((service) => Boolean(service));
  const citationDay91 = session?.metadata?.citation_maintenance_day91 === 'true';
  const amount =
    typeof session?.amount_total === 'number'
      ? formatUsd(session.amount_total / 100)
      : null;

  return (
    <>
      <ClearBundleOnSuccess />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: 'Checkout complete', path: '/services/checkout-success' },
        ])}
      />
      <PageHero
        variant="simple"
        eyebrow="White-glove checkout"
        title="Payment received."
        subhead="Stripe confirmed the payment. Our Santa Barbara team starts from that event, then follows up with the access and intake we need for each service."
        breadcrumbs={[
          { href: '/', label: 'Home' },
          { href: '/services', label: 'Services' },
          { label: 'Checkout complete' },
        ]}
        primaryCta={null}
        compact
      />
      <Section bg="cream">
        {services.length > 0 ? (
          <>
            <Heading>What you purchased</Heading>
            <ul className="mt-6 max-w-2xl space-y-3">
              {services.map((service) =>
                service ? (
                  <li key={service.slug} className="text-lg text-ink">
                    {service.name}: {service.priceLabel}
                  </li>
                ) : null,
              )}
            </ul>
            {amount ? (
              <p className="mt-4 text-lg text-navy">Paid today: {amount}</p>
            ) : null}
            {citationDay91 ? (
              <p className="mt-4 max-w-2xl text-lg text-stone">
                Includes $300 3-month Local Citation Campaign build; optional
                $49/month ongoing maintenance starts Day 91.
              </p>
            ) : null}
          </>
        ) : (
          <p className="max-w-2xl text-lg text-stone">
            If you just completed checkout, keep the receipt from Stripe. Our
            team will follow up at the email used for payment.
          </p>
        )}
        <Heading className="mt-12">What happens next</Heading>
        <ol className="mt-8 max-w-2xl space-y-6">
          <li>
            <p className="font-display text-2xl text-navy">We confirm the order</p>
            <p className="mt-2 text-stone">
              Your contact is updated from the payment, then we email next steps
              to the address you paid with.
            </p>
          </li>
          <li>
            <p className="font-display text-2xl text-navy">White-glove onboarding</p>
            <p className="mt-2 text-stone">
              We collect the access, brand assets, or intake each purchased
              service needs. You do not have to assemble the work yourself.
            </p>
          </li>
          <li>
            <p className="font-display text-2xl text-navy">Questions</p>
            <p className="mt-2 text-stone">
              Call (805) 307-7600 or email {site.email}. Santa Barbara Marketing
              Co, 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.
            </p>
          </li>
        </ol>
        <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row">
          <Button href="/services">Back to services</Button>
          <Button variant="ghost" href="/contact">
            Contact the team
          </Button>
        </div>
      </Section>
    </>
  );
}
