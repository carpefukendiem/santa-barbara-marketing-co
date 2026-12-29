import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { Heading } from '@/components/ui/Heading';
import { Button } from '@/components/ui/Button';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { pricingPlan } from '@/data/pricing';
import { ppcManagement } from '@/data/ppc-management';
import { standardSecondaryCta } from '@/data/navigation';
import { ADDONS } from '@/lib/addons';
import { formatUsd } from '@/lib/utils';

export const metadata: Metadata = buildMetadata({
  title: 'The Local Lead Plan',
  description:
    'The Local Lead Plan is $297/mo, or $2,970/yr with 2 months free. Website, Local SEO, review requests, and follow-up for Santa Barbara businesses. Optional add-ons are separate.',
  path: '/local-lead-plan',
});

export default function LocalLeadPlanPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'The Local Lead Plan', path: '/local-lead-plan' },
        ])}
      />
      <PageHero
        variant="simple"
        eyebrow="The Local Lead Plan"
        title="One plan for getting found and followed up with."
        subhead={`${formatUsd(pricingPlan.monthlyAmount)}/mo, or ${formatUsd(pricingPlan.annualAmount)}/yr with 2 months free. You save ${formatUsd(pricingPlan.monthlyAmount * 12 - pricingPlan.annualAmount)} versus paying monthly. Voice AI, Chat AI, and PPC Management are optional and are not included.`}
        breadcrumbs={[
          { href: '/', label: 'Home' },
          { label: 'The Local Lead Plan' },
        ]}
        primaryCta={{ href: '/get-started', label: 'Get Started' }}
        secondaryCta={standardSecondaryCta}
        compact
      />
      <Section bg="cream">
        <Heading as="h2">What the plan includes</Heading>
        <ul className="mt-10 max-w-2xl divide-y divide-rule">
          {pricingPlan.included.map((item) => (
            <li key={item.title} className="py-6">
              <Link href={item.href} className="tap-link font-display text-2xl text-ink hover:text-tile">
                {item.title}
              </Link>
              <p className="mt-2 text-stone">{item.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Button href="/get-started">Get Started</Button>
          <Button variant="ghost" href={standardSecondaryCta.href}>
            {standardSecondaryCta.label}
          </Button>
        </div>
      </Section>
      <Section>
        <Heading as="h2">Optional add-ons</Heading>
        <p className="mt-4 max-w-2xl text-stone">
          Not included in the {formatUsd(pricingPlan.monthlyAmount)}/mo plan.
        </p>
        <ul className="mt-10 max-w-2xl divide-y divide-rule">
          <li className="py-6">
            <p className="font-display text-2xl text-ink">
              Voice AI · {formatUsd(ADDONS.voice_ai.monthlyAmount)}/mo
            </p>
            <p className="mt-2 text-stone">{ADDONS.voice_ai.blurb}</p>
          </li>
          <li className="py-6">
            <p className="font-display text-2xl text-ink">
              Chat AI · {formatUsd(ADDONS.chat_ai.monthlyAmount)}/mo
            </p>
            <p className="mt-2 text-stone">{ADDONS.chat_ai.blurb}</p>
          </li>
          <li className="py-6">
            <Link
              href={ppcManagement.href}
              className="tap-link font-display text-2xl text-ink hover:text-tile"
            >
              {ppcManagement.name} · {formatUsd(ppcManagement.monthlyAmount)}/mo
            </Link>
            <p className="mt-2 text-stone">{ppcManagement.addonBlurb}</p>
            <p className="mt-2 text-stone">{ppcManagement.planClientNote}</p>
          </li>
        </ul>
      </Section>
    </>
  );
}
