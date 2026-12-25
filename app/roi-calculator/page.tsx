import type { Metadata } from 'next'
import Link from 'next/link'
import { LocalLeadRoiCalculator } from '@/components/roi/LocalLeadRoiCalculator'
import { DualCta } from '@/components/pages/DualCta'
import { CtaBand } from '@/components/sections/CtaBand'
import { AnswerFirst } from '@/components/seo/AnswerFirst'
import { JsonLd } from '@/components/seo/JsonLd'
import { FAQAccordion } from '@/components/ui/Accordion'
import { Heading } from '@/components/ui/Heading'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { pricingPlan } from '@/data/pricing'
import { ppcManagement } from '@/data/ppc-management'
import { ADDONS } from '@/lib/addons'
import { pageBusinessSchema } from '@/lib/pageNap'
import {
  breadcrumbSchema,
  faqPageSchema,
  webApplicationSchema,
  webPageSchema,
} from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/utils'

const path = '/roi-calculator'
const title = 'Local Lead and Missed-Call ROI Calculator'
const description =
  'Interactive local marketing ROI calculator for Santa Barbara businesses. Estimate missed-call revenue, break-even jobs for The Local Lead Plan at $297/mo, and annual upside from your own numbers.'

export const metadata: Metadata = buildMetadata({
  title,
  description,
  path,
  image: heroes.googleMapsSeo.src,
  imageWidth: heroes.googleMapsSeo.width,
  imageHeight: heroes.googleMapsSeo.height,
})

const faqs = [
  {
    question: 'What does this local marketing ROI calculator estimate?',
    answer:
      'It estimates monthly revenue left on the table from missed calls and weak Maps visibility, how many jobs pay for The Local Lead Plan, and annual net upside after the plan cost. Every figure is an interactive estimate from the numbers you enter.',
  },
  {
    question: 'How many jobs does it take to pay for local SEO and a custom website?',
    answer: `Divide the monthly plan cost by your average job value. At $${pricingPlan.monthlyAmount}/mo, a $650 job pays for the plan in less than one booked job. Annual billing is $${pricingPlan.annualAmount}/yr, which saves 2 months.`,
  },
  {
    question: 'Are the calculator results a promise of revenue?',
    answer:
      'No. The calculator uses your job value, inbound volume, missed calls, close rate, and Maps visibility, plus labeled recovery assumptions. It is a planning estimate, not a prediction of rankings, leads, or revenue.',
  },
  {
    question: 'Does Voice AI or Google Ads change the estimate?',
    answer: `Yes, if you turn them on. Voice AI is $${ADDONS.voice_ai.monthlyAmount}/mo and raises the modeled missed-call recovery. Google Ads management is $${ppcManagement.monthlyAmount}/mo. Ad spend is paid to Google. Extra jobs from ads stay at zero unless you enter your own expectation.`,
  },
  {
    question: 'How do I start if the numbers look worth it?',
    answer:
      'Get started on The Local Lead Plan, or schedule a call. Santa Barbara Marketing Co is at 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Phone (805) 307-7600. Email info@sbmc.io. Hours 24/7. Cancel anytime with 30-day written notice.',
  },
]

export default function RoiCalculatorPage() {
  const url = absoluteUrl(path)

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path, name: title, description }),
          webApplicationSchema({
            path,
            name: title,
            description,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'ROI calculator', path },
          ]),
          pageBusinessSchema({ url, description }),
          faqPageSchema(faqs),
        ]}
      />
      <PageHero
        variant="photo"
        title="See what missed calls cost your Santa Barbara business"
        accent="missed calls"
        subhead="Move the sliders. The panel updates with an estimate from your job value, inbound volume, missed calls, and close rate."
        breadcrumbs={[
          { href: '/', label: 'Home' },
          { label: 'ROI calculator' },
        ]}
        image={heroes.googleMapsSeo}
        proof
        primaryCta={{ href: '/get-started', label: 'Get started' }}
        secondaryCta={{ href: '/book-a-call', label: 'Schedule a call' }}
      />
      <Reveal>
        <AnswerFirst
          answer="The Santa Barbara Marketing Co ROI calculator estimates monthly revenue left on the table from missed calls and weak Maps visibility, then shows how many jobs pay for The Local Lead Plan at $297/mo or $2,970/yr. Figures are interactive estimates from the numbers you enter, not a prediction of results."
          facts={[
            { label: 'Plan', value: `$${pricingPlan.monthlyAmount}/mo` },
            { label: 'Annual', value: `$${pricingPlan.annualAmount.toLocaleString('en-US')}/yr` },
            { label: 'Voice AI', value: `$${ADDONS.voice_ai.monthlyAmount}/mo optional` },
            { label: 'Google Ads', value: `$${ppcManagement.monthlyAmount}/mo optional` },
          ]}
        />
      </Reveal>

      <Section bg="cream">
        <Reveal>
          <Heading as="h2">Local marketing ROI calculator for Santa Barbara businesses</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Use a preset for home services, med spa or dental, auto repair,
            restaurants, or wineries, then change any number. The live panel
            shows missed-call leak, break-even jobs, and annual net upside.
          </p>
        </Reveal>
        <div className="mt-10">
          <LocalLeadRoiCalculator />
        </div>
      </Section>

      <Section bg="white">
        <Reveal>
          <Heading as="h2">
            How many jobs does it take to pay for local SEO and a custom website?
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            The Local Lead Plan is ${pricingPlan.monthlyAmount}/mo, or $
            {pricingPlan.annualAmount.toLocaleString('en-US')}/yr with 2 months
            free. Divide that monthly cost by your average job value. For many
            Santa Barbara trades, the break-even is less than one job. The
            calculator does that division live, including Voice AI or Google Ads
            if you add them.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Compare the plan with a typical agency retainer or a DIY builder on
            the{' '}
            <Link href="/compare" className="text-tile underline-offset-4 hover:underline">
              comparison page
            </Link>
            , or read the full offer on{' '}
            <Link href="/pricing" className="text-tile underline-offset-4 hover:underline">
              pricing
            </Link>
            .
          </p>
          <div className="mt-10">
            <DualCta />
          </div>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Questions owners ask</Heading>
          <FAQAccordion className="mt-10" items={faqs} revealItems />
          <div className="mt-10">
            <DualCta />
          </div>
        </Reveal>
      </Section>
      <CtaBand
        heading="Run the numbers, then put the work on a calendar."
        subline="Get started on The Local Lead Plan, or schedule a call and we will look at your listing and missed-call path."
        ctaLabel="Get started"
        ctaHref="/get-started"
      />
    </>
  )
}
