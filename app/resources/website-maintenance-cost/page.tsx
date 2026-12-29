import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { pricingPlan } from '@/data/pricing'
import { articleSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/utils'

const path = '/resources/website-maintenance-cost'

export const metadata = buildMetadata({
  title: 'Website Maintenance Cost',
  description:
    'Website maintenance cost, website hosting cost for small business, and website care plan price. Managed hosting is $40/mo. The Local Lead Plan is $297/mo.',
  path,
  image: heroes.guideWebsiteMaintenanceCost.src,
  imageWidth: heroes.guideWebsiteMaintenanceCost.width,
  imageHeight: heroes.guideWebsiteMaintenanceCost.height,
})

const faqs = [
  {
    question: 'How much does website maintenance cost?',
    answer: `It depends on the job. Managed hosting at Santa Barbara Marketing Co is $40/mo. Ongoing maintenance, updates, and security live on /services/website-maintenance. For most clients the care plan is The Local Lead Plan at $${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount}/yr.`,
  },
  {
    question: 'What does website hosting cost for a small business?',
    answer:
      'A cheap host can be a few dollars and nobody watching the form. Managed hosting here is $40/mo and includes SSL, backups, monitoring, DNS care, and a local team to call.',
  },
  {
    question: 'Is hosting the same as maintenance?',
    answer:
      'No. Hosting keeps the site available. Maintenance is updates, security, and conversion checks. The two pages stay separate on purpose.',
  },
  {
    question: 'When is a care plan the honest buy?',
    answer: `When the site also needs local SEO, review requests, and follow-up. That is The Local Lead Plan at $${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount}/yr. If you only need DNS and SSL, say so.`,
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the current host, who edits the site, and whether forms still reach you. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function WebsiteMaintenanceCostPage() {
  return (
    <MoneyPage
      path={path}
      title="Website Maintenance Cost"
      description="Honest website maintenance, hosting, and care plan pricing."
      h1="Website maintenance cost"
      accent="cost"
      lede="A $10 host with nobody watching the form is not cheaper once the ads hit a dead page. Price hosting, edits, and the care plan as separate jobs."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'Website maintenance cost' },
      ]}
      image={heroes.guideWebsiteMaintenanceCost}
      answer={`Website maintenance cost depends on whether you need hosting, edits, or a full care plan. Santa Barbara Marketing Co managed hosting is $40/mo. Website maintenance, updates, and security are scoped on /services/website-maintenance. For most clients the care plan is The Local Lead Plan at $${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount}/yr. We will not invent a national average.`}
      facts={[
        { label: 'Managed hosting', value: '$40/mo' },
        { label: 'Local Lead Plan', value: `$${pricingPlan.monthlyAmount}/mo` },
        { label: 'Maintenance', value: 'Updates and security' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Website maintenance cost"
      serviceType="Website hosting cost and care plan pricing"
      faqs={faqs}
      extraSchema={[
        articleSchema({
          headline: 'Website maintenance cost',
          description:
            'Honest pricing for website hosting, maintenance, and care plans.',
          url: absoluteUrl(path),
          datePublished: '2026-12-23',
          dateModified: '2026-12-23',
          image: absoluteUrl(heroes.guideWebsiteMaintenanceCost.src),
        }),
      ]}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Separate hosting from care</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Website care plan price gets muddy when hosting, plugin updates,
            and SEO retainers share one invoice. Managed hosting is{' '}
            <Link
              href="/services/website-hosting"
              className="text-ocean underline underline-offset-4"
            >
              $40/mo website hosting
            </Link>
            . Updates and security are{' '}
            <Link
              href="/services/website-maintenance"
              className="text-ocean underline underline-offset-4"
            >
              website maintenance
            </Link>
            .
          </p>
          <div className="mt-10">
            <ComparisonTable
              caption="Website maintenance cost by job"
              columns={['Job', 'SBMC price', 'What it covers']}
              rows={[
                [
                  'Managed hosting',
                  '$40/mo',
                  'Edge delivery, SSL, backups, monitoring, DNS care',
                ],
                [
                  'Website maintenance',
                  'Scoped on the maintenance page',
                  'Updates, security, and conversion checks',
                ],
                [
                  'Local Lead Plan',
                  `$${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount}/yr`,
                  'Site, local SEO, reviews, follow-up, and care',
                ],
              ]}
            />
          </div>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">What small businesses actually pay for</Heading>
          <ScopeCards
            items={[
              {
                title: 'Hosting only',
                body: 'The site stays available. SSL, backups, and monitoring are the job. Edits and SEO are not included in the $40/mo hosting offer.',
              },
              {
                title: 'Maintenance and updates',
                body: 'Hours, photos, forms, and security. A care ticket is not a redesign.',
              },
              {
                title: 'The Local Lead Plan: Website, Local SEO, and CRM',
                body: `$${pricingPlan.monthlyAmount}/mo is the care plan for sites we build and support: hosting with the marketing site, local SEO, reviews, and follow-up.`,
              },
              {
                title: 'When to redesign first',
                body: 'If the current stack cannot be hosted responsibly, maintenance is the wrong spend. See /resources/website-redesign-without-losing-seo.',
              },
            ]}
          />
          <RelatedLinks
            links={[
              { href: '/services/website-hosting', label: 'Website hosting' },
              { href: '/services/website-maintenance', label: 'Website maintenance' },
              { href: '/local-lead-plan', label: 'The Local Lead Plan' },
              {
                href: '/resources/web-design-cost-santa-barbara',
                label: 'Website cost in Santa Barbara',
              },
              { href: '/get-started', label: 'Get started' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
