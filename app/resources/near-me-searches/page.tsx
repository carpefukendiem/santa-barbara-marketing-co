import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { articleSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/utils'

const path = '/resources/near-me-searches'

export const metadata = buildMetadata({
  title: 'How to Show Up in Near Me Searches',
  description:
    'How to show up in near me searches and rank for near me: Google Business Profile categories, proximity, NAP consistency, reviews, and localized pages.',
  path,
  image: heroes.guideNearMeSearches.src,
  imageWidth: heroes.guideNearMeSearches.width,
  imageHeight: heroes.guideNearMeSearches.height,
})

const faqs = [
  {
    question: 'How do you show up in near me searches?',
    answer:
      'Google has to place the business, trust the listing, and match the query. That means the right categories, honest proximity, consistent NAP, recent reviews, and pages that name the city and the service.',
  },
  {
    question: 'Can I rank for near me in a city where I have no pin?',
    answer:
      'Often no for the Map Pack. Proximity is a real limit. You can still win the cities you actually serve. We will say when a keyword is out of range.',
  },
  {
    question: 'Do I need a page for every neighborhood?',
    answer:
      'No. Thin neighborhood clones are doorway pages. Publish a page when the service, the city, and the proof are real.',
  },
  {
    question: 'Where is the Maps commercial page?',
    answer:
      'Santa Barbara Google Maps SEO is /santa-barbara-google-maps-seo. NAP cleanup is /resources/local-citations-nap-consistency. This guide stays the near me playbook.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the Google Business Profile, the cities you serve, and the current website. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function NearMeSearchesPage() {
  return (
    <MoneyPage
      path={path}
      title="How to Show Up in Near Me Searches"
      description="Near me SEO: categories, proximity, NAP, reviews, and localized pages."
      h1="How to show up in near me searches"
      accent="searches"
      lede="Near me is not a magic keyword. It is a local pack decision: category, distance, prominence, and a page that matches the job."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'Near me searches' },
      ]}
      image={heroes.guideNearMeSearches}
      answer="To show up in near me searches, set the right Google Business Profile categories, keep NAP consistent, earn recent reviews, and publish localized pages that name the city and the service. Proximity still limits the Map Pack. Santa Barbara Maps work lives on /santa-barbara-google-maps-seo. Citation cleanup lives on /resources/local-citations-nap-consistency."
      facts={[
        { label: 'Pack factors', value: 'Category, proximity, prominence' },
        { label: 'NAP', value: 'Name, address, phone' },
        { label: 'Pages', value: 'City and service, not clones' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Near me SEO"
      serviceType="How to rank for near me searches"
      faqs={faqs}
      extraSchema={[
        articleSchema({
          headline: 'How to show up in near me searches',
          description:
            'Actionable near me SEO covering categories, proximity, NAP, reviews, and localized pages.',
          url: absoluteUrl(path),
          datePublished: '2026-12-23',
          dateModified: '2026-12-23',
          image: absoluteUrl(heroes.guideNearMeSearches.src),
        }),
      ]}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Near me SEO is a local system</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Ranking for near me starts with the listing Google can place. The
            commercial Maps page is{' '}
            <Link
              href="/santa-barbara-google-maps-seo"
              className="text-ocean underline underline-offset-4"
            >
              Santa Barbara Google Maps SEO
            </Link>
            . Citation cleanup is{' '}
            <Link
              href="/resources/local-citations-nap-consistency"
              className="text-ocean underline underline-offset-4"
            >
              NAP consistency and local citations
            </Link>
            .
          </p>
          <ScopeCards
            items={[
              {
                title: 'Google Business Profile categories',
                body: 'The primary category has to match the job. Extra categories help only when the work is real. A stuffed business name is a suspension risk.',
              },
              {
                title: 'Proximity',
                body: 'A Goleta pin and a downtown pin do not compete equally for the same street. Plan the geography you can actually win.',
              },
              {
                title: 'NAP consistency',
                body: 'Name, address, and phone have to agree on the site and the listings customers use. Official SBMC NAP is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101, (805) 307-7600.',
              },
              {
                title: 'Reviews and localized pages',
                body: 'Recent reviews after real jobs, plus pages that say the city, the service, and the next step. We do not buy reviews.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">What moves near me visibility</Heading>
          <div className="mt-12">
            <ComparisonTable
              caption="Near me ranking factors"
              columns={['Factor', 'What to do', 'What fails']}
              rows={[
                [
                  'Categories',
                  'Match the primary job',
                  'A vague or stuffed listing',
                ],
                [
                  'Proximity',
                  'Be honest about the pin and service area',
                  'Claiming every city equally',
                ],
                [
                  'NAP, reviews, pages',
                  'Consistent records, recent reviews, real city pages',
                  'Citation drift and doorway clones',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              {
                href: '/santa-barbara-google-maps-seo',
                label: 'Santa Barbara Google Maps SEO',
              },
              {
                href: '/resources/local-citations-nap-consistency',
                label: 'NAP consistency',
              },
              {
                href: '/resources/how-to-rank-in-google-maps',
                label: 'How to rank in Google Maps',
              },
              { href: '/services/local-seo', label: 'Local SEO' },
              { href: '/get-started', label: 'Get started' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
