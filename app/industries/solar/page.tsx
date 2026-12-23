import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/industries/solar'

export const metadata = buildMetadata({
  title: 'Solar Company Marketing',
  description:
    'Solar company marketing for Central Coast and Santa Barbara installers: local SEO, Map Pack, Google Ads, and quote funnels. No invented client stats.',
  path,
  image: heroes.industriesSolar.src,
  imageWidth: heroes.industriesSolar.width,
  imageHeight: heroes.industriesSolar.height,
})

const faqs = [
  {
    question: 'What does solar company marketing include?',
    answer:
      'Local SEO, Map Pack work, Google Ads, and a quote funnel that can take a roof address and a callback. The job is a booked consult, not a vanity traffic chart.',
  },
  {
    question: 'Do you have a published solar case study?',
    answer:
      'Not on this page. We will not invent a solar client, a lead count, or a ranking. When a verified project exists, it will sit on /work.',
  },
  {
    question: 'Should a solar installer run Google Ads?',
    answer:
      'Often yes, because homeowners research and then request quotes. Management is $150/mo plus ad spend. The landing page has to match the ad and load on a phone.',
  },
  {
    question: 'Does Map Pack matter if we sell across the Central Coast?',
    answer:
      'Yes, for near-me and city searches. A service-area profile still needs honest geography. See /resources/service-area-business-google-maps and /santa-barbara-google-maps-seo.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the cities you install in, the offers you can honor, and who calls quotes back. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function SolarIndustryPage() {
  return (
    <MoneyPage
      path={path}
      title="Solar Company Marketing"
      description="Solar company marketing for Central Coast and Santa Barbara installers."
      h1="Solar company marketing"
      accent="marketing"
      lede="A solar quote starts with a roof, a bill, and a homeowner who will compare three installers. Marketing that cannot take that quote wastes the click."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Solar' },
      ]}
      image={heroes.industriesSolar}
      answer="Solar company marketing at Santa Barbara Marketing Co is local SEO, Map Pack work, Google Ads, and high-converting quote funnels for Central Coast and Santa Barbara solar installers. We do not invent client stats, lead counts, or ranking promises."
      facts={[
        { label: 'Market', value: 'Central Coast / Santa Barbara' },
        { label: 'Channels', value: 'SEO, Maps, Ads, quotes' },
        { label: 'Proof rule', value: 'No invented stats' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Solar company marketing"
      serviceType="Solar company marketing"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">The quote funnel is the product</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Homeowners searching solar installer Santa Barbara or solar company
            Goleta want a consult, not a white paper. The site has to load,
            name the cities you serve, and ask for the roof address and a
            callback. Pair this page with{' '}
            <Link
              href="/santa-barbara-web-design"
              className="text-ocean underline underline-offset-4"
            >
              Santa Barbara web design
            </Link>{' '}
            when the site itself is the leak.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Local SEO',
                body: 'Pages that name the cities you install in and the systems you actually sell. Thin city clones stay unpublished.',
              },
              {
                title: 'Map Pack',
                body: 'A complete Google Business Profile, honest service area, and reviews after real installs. We do not buy reviews.',
              },
              {
                title: 'Google Ads',
                body: 'Hire-intent quote searches. Management is $150/mo plus ad spend. Tracking has to show a real inquiry.',
              },
              {
                title: 'Quote funnels',
                body: 'A short form, a phone path, and follow-up in the full CRM. A 14-field form on a slow template loses the consult.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">No invented solar results</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            This page does not list a solar client metric because we do not
            have an approved, verified figure to show. We will not borrow
            numbers from another trade. The work is still specific: local
            search, ads, and a quote path a homeowner can finish.
          </p>
          <div className="mt-12">
            <ComparisonTable
              caption="What solar company marketing has to cover"
              columns={['Job', 'What we build', 'What we will not claim']}
              rows={[
                [
                  'Local SEO and Map Pack',
                  'City pages, profile, reviews, citations',
                  'A guaranteed first-page date',
                ],
                [
                  'Google Ads',
                  '$150/mo management plus ad spend',
                  'A promised cost per install',
                ],
                [
                  'Quote funnel',
                  'Fast page, short form, CRM follow-up',
                  'Invented close rates',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/santa-barbara-seo', label: 'Santa Barbara SEO' },
              {
                href: '/santa-barbara-google-maps-seo',
                label: 'Santa Barbara Google Maps SEO',
              },
              { href: '/services/google-ads', label: 'Google Ads' },
              {
                href: '/resources/website-speed-core-web-vitals',
                label: 'Core Web Vitals',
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
