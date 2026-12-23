import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/industries/holiday-lighting'

export const metadata = buildMetadata({
  title: 'Holiday Lighting Business Marketing',
  description:
    'Holiday lighting business marketing: seasonal demand capture, early-bird Google Ads, local SEO, and fast estimate booking. Proof from Glow Installations.',
  path,
  image: heroes.industriesHolidayLighting.src,
  imageWidth: heroes.industriesHolidayLighting.width,
  imageHeight: heroes.industriesHolidayLighting.height,
})

const faqs = [
  {
    question: 'When should a holiday lighting company start marketing?',
    answer:
      'Before the first cool weekend, not the week of Thanksgiving. Early-bird Google Ads and a booking path that works in September beat a December scramble.',
  },
  {
    question: 'Do you have a holiday lighting client?',
    answer:
      'Yes. Glow Installations installs holiday lighting for homes and businesses from the Santa Ynez Valley through Santa Barbara and Montecito. We rebuilt the site in Next.js. See /work/glow-installations. We do not invent install counts.',
  },
  {
    question: 'Does local SEO matter for a seasonal trade?',
    answer:
      'Yes. Homeowners still search holiday lighting near me and city names. The Map Pack and a fast estimate page decide who gets the walkthrough.',
  },
  {
    question: 'Should ads run all year?',
    answer:
      'Usually no. Spend should follow the weeks you can hang lights. We will not keep a campaign live in July because a dashboard looks busy.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring last season calendar, the cities you serve, and who books estimates. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function HolidayLightingIndustryPage() {
  return (
    <MoneyPage
      path={path}
      title="Holiday Lighting Business Marketing"
      description="Holiday lighting business marketing for seasonal demand, ads, and estimate booking."
      h1="Holiday lighting business marketing"
      accent="marketing"
      lede="Holiday lighting demand is a short calendar. The company that captures early-bird searches and books the estimate first fills the crew."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Holiday Lighting' },
      ]}
      image={heroes.industriesHolidayLighting}
      answer="Holiday lighting business marketing at Santa Barbara Marketing Co is seasonal demand capture, early-bird Google Ads, local SEO, and fast estimate booking. Glow Installations is the live proof: holiday lighting from the Santa Ynez Valley through Santa Barbara and Montecito, with a Next.js rebuild. We do not invent install counts."
      facts={[
        { label: 'Proof', value: 'Glow Installations' },
        { label: 'Season', value: 'Early-bird through install' },
        { label: 'Booking', value: 'Fast estimate path' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Holiday lighting business marketing"
      serviceType="Holiday lighting business marketing"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Glow Installations: a seasonal site that can take the estimate</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Glow Installations hangs holiday lighting for homes and businesses
            from the Santa Ynez Valley through Santa Barbara and Montecito. We
            rebuilt the site in Next.js. See{' '}
            <Link
              href="/work/glow-installations"
              className="text-ocean underline underline-offset-4"
            >
              Glow Installations
            </Link>
            . The marketing job around that site is the calendar: capture
            demand early, then book the walkthrough before the crew is full.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Seasonal demand capture',
                body: 'Pages and offers that match early-bird shoppers, not a homepage that still says last January.',
              },
              {
                title: 'Early-bird Google Ads',
                body: 'Campaigns that start when homeowners begin planning, with geo that matches the valleys and cities you serve.',
              },
              {
                title: 'Local SEO',
                body: 'Map Pack and city relevance for holiday lighting searches. Reviews after real installs, not a purchased average.',
              },
              {
                title: 'Fast estimate booking',
                body: 'A phone path and a short form that work on a driveway. Instant follow-up so the estimate does not wait until Monday.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">The season is short. The site cannot be slow.</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            A December visitor will not wait on a heavy template. Speed work
            lives on{' '}
            <Link
              href="/resources/website-speed-core-web-vitals"
              className="text-ocean underline underline-offset-4"
            >
              Core Web Vitals for small business
            </Link>
            . If last year&apos;s site cannot take a booking, redesign planning lives
            on{' '}
            <Link
              href="/resources/website-redesign-without-losing-seo"
              className="text-ocean underline underline-offset-4"
            >
              redesign without losing SEO
            </Link>
            .
          </p>
          <div className="mt-12">
            <ComparisonTable
              caption="Holiday lighting marketing calendar"
              columns={['Window', 'What to run', 'What to pause']}
              rows={[
                [
                  'Late summer / early fall',
                  'Early-bird ads, estimate booking, local SEO',
                  'A silent site waiting for November',
                ],
                [
                  'Peak install weeks',
                  'Ads only if the crew can still take jobs',
                  'Spend after the calendar is full',
                ],
                [
                  'After takedown',
                  'Review requests and site updates',
                  'Year-round ads with no offer',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/work/glow-installations', label: 'Glow Installations' },
              { href: '/services/google-ads', label: 'Google Ads' },
              { href: '/santa-barbara-seo', label: 'Santa Barbara SEO' },
              { href: '/get-started', label: 'Get started' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
