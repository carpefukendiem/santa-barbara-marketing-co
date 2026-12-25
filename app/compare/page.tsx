import type { Metadata } from 'next'
import Link from 'next/link'
import { CompareExperience } from '@/components/compare/CompareExperience'
import styles from '@/components/compare/compare.module.css'
import { DualCta } from '@/components/pages/DualCta'
import { CtaBand } from '@/components/sections/CtaBand'
import { AnswerFirst } from '@/components/seo/AnswerFirst'
import { JsonLd } from '@/components/seo/JsonLd'
import { FAQAccordion } from '@/components/ui/Accordion'
import { Heading } from '@/components/ui/Heading'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { COMPARE_ADDONS, COMPARE_ALACARTE } from '@/data/compare'
import { heroes } from '@/data/images'
import { pricingPlan } from '@/data/pricing'
import { pageBusinessSchema } from '@/lib/pageNap'
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/utils'

const path = '/compare'
const title = 'SBMC vs Agencies vs DIY Website Builders'
const description =
  'Santa Barbara marketing agency comparison: The Local Lead Plan at $297/mo versus typical agency retainers and DIY builders such as Wix, Squarespace, and GoDaddy. White-glove a la carte options included.'

export const metadata: Metadata = buildMetadata({
  title,
  description,
  path,
  image: heroes.conversionOptimization.src,
  imageWidth: heroes.conversionOptimization.width,
  imageHeight: heroes.conversionOptimization.height,
})

const faqs = [
  {
    question: 'How is Santa Barbara Marketing Co different from a typical local agency?',
    answer: `The Local Lead Plan is $${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount.toLocaleString('en-US')}/yr, with no setup fee. A typical local agency often charges $1,500 to $3,500 or more per month, plus $3,000 to $8,000 setup and a 6 to 12 month contract. The plan includes a custom website, local SEO, schema, and a full CRM with missed-call text-back.`,
  },
  {
    question: 'Why not just use Wix, Squarespace, or GoDaddy?',
    answer:
      'Those builders have a low sticker price. They do not include local SEO, Google Business Profile work, AI Search schema, a full CRM, or missed-call text-back. The owner spends nights and weekends fixing the site. SBMC is white-glove and done for you.',
  },
  {
    question: 'Can I buy one piece instead of The Local Lead Plan?',
    answer:
      'Yes. White-glove a la carte options include Local Citation Campaign at $300 for the first 3 months then $49/mo, Google Ads at $150/mo plus ad spend, Social Ads at $200/mo plus ad spend, Local SEO Technical Optimization and Report at $500, Website Hosting at $40/mo, Technical Setup at $400, and Social Posting at $300/mo.',
  },
  {
    question: 'Is there a long-term contract?',
    answer:
      'No. The Local Lead Plan is billed monthly or annually. Cancel anytime with 30-day written notice.',
  },
  {
    question: 'How do I start?',
    answer:
      'Get started or schedule a call. Santa Barbara Marketing Co is at 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Phone (805) 307-7600. Email info@sbmc.io. Hours 24/7.',
  },
]

export default function ComparePage() {
  const url = absoluteUrl(path)

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path, name: title, description }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Compare', path },
          ]),
          pageBusinessSchema({ url, description }),
          faqPageSchema(faqs),
        ]}
      />
      <PageHero
        variant="photo"
        title="SBMC, a typical agency, or a DIY builder"
        accent="DIY builder"
        subhead="Compare cost, contract, website, local SEO, CRM follow-up, and local support before you sign a retainer or spend another weekend in a template."
        breadcrumbs={[
          { href: '/', label: 'Home' },
          { label: 'Compare' },
        ]}
        image={heroes.conversionOptimization}
        proof
        primaryCta={{ href: '/get-started', label: 'Get started' }}
        secondaryCta={{ href: '/book-a-call', label: 'Schedule a call' }}
      />
      <Reveal>
        <AnswerFirst
          answer="Santa Barbara Marketing Co sells The Local Lead Plan at $297/mo or $2,970/yr with no setup fee and 30-day cancel. A typical local agency often charges $1,500 to $3,500 a month plus setup and a longer contract. DIY builders have a low sticker price and leave SEO, CRM, and follow-up to the owner."
          facts={[
            { label: 'SBMC', value: `$${pricingPlan.monthlyAmount}/mo, no setup fee` },
            { label: 'Typical agency', value: '$1,500 to $3,500+/mo' },
            { label: 'DIY builders', value: 'Low sticker, owner does the work' },
            { label: 'Cancel', value: '30-day written notice' },
          ]}
        />
      </Reveal>

      <Section bg="cream">
        <Reveal>
          <Heading as="h2">Santa Barbara marketing agency comparison</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Highlight one column, or scan all three. The graphic puts monthly
            cost next to the deliverables that actually ship: website, Maps
            work, schema, CRM, hosting, contract, and local support.
          </p>
        </Reveal>
        <div className="mt-10">
          <CompareExperience />
        </div>
      </Section>

      <Section bg="white">
        <Reveal>
          <Heading as="h2">
            Why local businesses switch from retainers and DIY builders
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Owners leave a large retainer when the monthly fee buys meetings
            instead of a site, a listing, and follow-up. They leave a DIY
            builder when the nights and weekends never end, and missed calls
            still go to voicemail. The Local Lead Plan is the white-glove middle
            path: one monthly system, a local team, and no setup fee.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Want the math on missed calls first? Use the{' '}
            <Link
              href="/roi-calculator"
              className="text-tile underline-offset-4 hover:underline"
            >
              local lead ROI calculator
            </Link>
            . Full plan details live on{' '}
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

      <Section bg="cream">
        <Reveal>
          <Heading as="h2">White-glove a la carte, if you only want one piece</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Some owners want citations, ads, hosting, or a technical report
            without starting the full plan. Each offer is done for you. See
            every price on{' '}
            <Link href="/pricing" className="text-tile underline-offset-4 hover:underline">
              pricing
            </Link>
            .
          </p>
        </Reveal>
        <div className={`${styles.alacarte} mt-10`}>
          {COMPARE_ALACARTE.map((item) => (
            <Link key={item.href} href={item.href} className={styles.alaCard}>
              <p className={styles.alaName}>{item.name}</p>
              <p className={styles.alaPrice}>{item.priceLabel}</p>
              <p className={styles.alaBlurb}>{item.blurb}</p>
              <span className={styles.alaCta}>View service</span>
            </Link>
          ))}
        </div>
        <div className={`${styles.alacarte} mt-6`}>
          {COMPARE_ADDONS.map((item) => (
            <Link key={item.name} href={item.href} className={styles.alaCard}>
              <p className={styles.alaName}>{item.name}</p>
              <p className={styles.alaPrice}>{item.price}</p>
              <p className={styles.alaBlurb}>{item.blurb}</p>
              <span className={styles.alaCta}>See pricing</span>
            </Link>
          ))}
        </div>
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
        heading="Pick the path, then start the work."
        subline="Get started on The Local Lead Plan, or schedule a call if you want to compare your current retainer first."
        ctaLabel="Get started"
        ctaHref="/get-started"
      />
    </>
  )
}
