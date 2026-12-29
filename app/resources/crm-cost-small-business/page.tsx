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

const path = '/resources/crm-cost-small-business'

export const metadata = buildMetadata({
  title: 'CRM Cost for Small Business',
  description:
    'How much does a CRM cost for a small business? Compare stacked tools with the full CRM included in The Local Lead Plan at $297/mo from SBMC. Read the guide.',
  path,
  image: heroes.guideCrmCost.src,
  imageWidth: heroes.guideCrmCost.width,
  imageHeight: heroes.guideCrmCost.height,
})

const faqs = [
  {
    question: 'How much does a CRM cost for a small business?',
    answer: `The software sticker is only part of the bill. Many shops pay for a CRM, a form tool, a texting app, a review tool, and a missed-call widget. The Local Lead Plan is $${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount}/yr and includes a full CRM with the website and follow-up system.`,
  },
  {
    question: 'Why do contractors overpay for CRM?',
    answer:
      'They stitch four or five separate tools, then still copy leads into a spreadsheet. The monthly total is higher than one system, and nobody owns the pipeline.',
  },
  {
    question: 'Is a free CRM actually free?',
    answer:
      'The login can be free. Setup, texting, extra seats, and the hours spent wiring forms are not. Price the working system, not the trial.',
  },
  {
    question: 'Does The Local Lead Plan include a full CRM?',
    answer: `Yes. The Local Lead Plan is $${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount}/yr. It includes the marketing website, local SEO, review requests, missed-call text back, lead follow-up, and a full CRM. Google Ads media is separate.`,
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the tools you pay for today and where leads currently land. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function CrmCostSmallBusinessPage() {
  return (
    <MoneyPage
      path={path}
      title="CRM Cost for Small Business"
      description="Small business CRM pricing versus a full CRM in The Local Lead Plan."
      h1="How much does a CRM cost for a small business"
      accent="CRM"
      lede="A CRM looks cheap until the form tool, the texting app, the review tool, and the missed-call widget each send their own invoice."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'CRM cost for small business' },
      ]}
      image={heroes.guideCrmCost}
      answer={`Small business CRM pricing is often the sum of four or five separate tools. Santa Barbara Marketing Co includes a full CRM inside The Local Lead Plan at $${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount}/yr, with the website, local SEO, review requests, and lead follow-up. We do not publish a fake industry average. We show the stack owners actually pay for.`}
      facts={[
        { label: 'Local Lead Plan', value: `$${pricingPlan.monthlyAmount}/mo` },
        { label: 'Annual', value: `$${pricingPlan.annualAmount}/yr` },
        { label: 'CRM', value: 'Full CRM included' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="CRM cost for small business"
      serviceType="Small business CRM pricing"
      faqs={faqs}
      extraSchema={[
        articleSchema({
          headline: 'How much does a CRM cost for a small business',
          description:
            'Small business CRM pricing versus a full CRM included in The Local Lead Plan.',
          url: absoluteUrl(path),
          datePublished: '2026-12-23',
          dateModified: '2026-12-23',
          image: absoluteUrl(heroes.guideCrmCost.src),
        }),
      ]}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Count the stack, not the login</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            CRM for contractors cost is usually a pile of subscriptions that
            do not share a pipeline. The commercial follow-up service is{' '}
            <Link
              href="/services/marketing-automation"
              className="text-ocean underline underline-offset-4"
            >
              marketing automation
            </Link>
            . This guide stays the pricing page.
          </p>
          <div className="mt-10">
            <ComparisonTable
              caption="Stacked tools versus a full CRM in The Local Lead Plan"
              columns={['Cost line', 'Typical stacked setup', 'Local Lead Plan']}
              rows={[
                [
                  'CRM login',
                  'A monthly seat, often plus setup',
                  `Included in $${pricingPlan.monthlyAmount}/mo`,
                ],
                [
                  'Forms, SMS, reviews, missed-call',
                  'Four extra tools with four logins',
                  'Follow-up paths in the same plan',
                ],
                [
                  'Website and local SEO',
                  'Usually a separate vendor',
                  'Included with the plan',
                ],
              ]}
            />
          </div>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Where small businesses overpay</Heading>
          <ScopeCards
            items={[
              {
                title: 'Four or five tools',
                body: 'A CRM, a form builder, a texting app, a review tool, and a missed-call widget. Each one is a login. None of them is the system.',
              },
              {
                title: 'A spreadsheet beside the CRM',
                body: 'If staff still keep a shadow list, the software is not cheaper. It is unused.',
              },
              {
                title: 'Contractor lead sources',
                body: 'Calls, forms, and Google messages have to land in one board. A CRM that only stores website forms still leaks the phone.',
              },
              {
                title: 'The Local Lead Plan: Website, Local SEO, and CRM',
                body: `$${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount}/yr includes a full CRM with the site and follow-up. See /local-lead-plan and /pricing.`,
              },
            ]}
          />
          <RelatedLinks
            links={[
              { href: '/local-lead-plan', label: 'The Local Lead Plan' },
              { href: '/pricing', label: 'Pricing' },
              { href: '/services/marketing-automation', label: 'Marketing automation' },
              {
                href: '/resources/marketing-agency-cost-santa-barbara',
                label: 'Marketing agency cost',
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
