import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { LocationCard } from '@/components/ui/LocationCard'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { StaggerReveal } from '@/components/ui/StaggerReveal'
import { heroes } from '@/data/images'
import { getLocation, locationCardImage } from '@/data/locations'
import { buildMetadata } from '@/lib/seo'

const path = '/industries/wineries'

export const metadata = buildMetadata({
  title: 'Marketing for Santa Barbara Wineries',
  description:
    'Santa Ynez Valley winery SEO, Maps, and tasting-room paths for Solvang, Los Olivos, Buellton, Santa Barbara, and Carpinteria. Get started or schedule a call.',
  path,
  image: heroes.industriesWineries.src,
  imageWidth: heroes.industriesWineries.width,
  imageHeight: heroes.industriesWineries.height,
})

const faqs = [
  {
    question: 'What is Santa Ynez Valley winery SEO?',
    answer:
      'It is search work for tasting rooms in Solvang, Los Olivos, Buellton, and Santa Ynez: hours, reservation rules, photos of the actual room, and pages that name the town the visitor typed. A Funk Zone pin is a different job.',
  },
  {
    question: 'Does a Funk Zone tasting room need different search work than a Santa Ynez Valley winery?',
    answer:
      'Yes. Funk Zone queries mix visitors, downtown overflow, and same-day walk-ups. Valley queries mix day-trip planners moving between Los Olivos, Solvang, and Buellton.',
  },
  {
    question: 'Should wineries run Google Ads year-round?',
    answer:
      'Not by default at full throttle. Media should follow when you can seat tastings. Brand campaigns can stay modest year-round. Management is $150/mo plus ad spend.',
  },
  {
    question: 'Do we need reservations on the website if we are walk-in only?',
    answer:
      'No. Say that clearly. Put hours, what to expect, parking notes, and a map that matches the door.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Tell us whether you are valley-first, Funk Zone-first, or both. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

const cityCards = [
  {
    slug: 'santa-ynez-valley-digital-marketing',
    tagline: 'Santa Ynez Valley digital marketing',
  },
  {
    slug: 'santa-ynez-valley-seo',
    tagline: 'Santa Ynez Valley winery SEO',
  },
  {
    slug: 'santa-barbara-digital-marketing',
    tagline: 'Santa Barbara marketing agency',
  },
  {
    slug: 'carpinteria-digital-marketing',
    tagline: 'Carpinteria digital marketing',
  },
  {
    slug: 'solvang-digital-marketing',
    tagline: 'Solvang digital marketing',
  },
  {
    slug: 'paso-robles-digital-marketing',
    tagline: 'Paso Robles digital marketing',
  },
] as const

export default function WineriesIndustryPage() {
  const locations = cityCards.flatMap((card) => {
    const location = getLocation(card.slug)
    return location ? [{ location, tagline: card.tagline }] : []
  })

  return (
    <MoneyPage
      path={path}
      title="Marketing for Santa Barbara Wineries"
      description="Santa Ynez Valley winery SEO and tasting-room marketing for the valley and the Funk Zone."
      h1="Winery marketing"
      accent="marketing"
      lede="A couple planning a Santa Ynez Valley tasting day and a visitor walking the Funk Zone are both on Maps. Hours, reservation rules, and photos of the room decide the tap."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Wineries' },
      ]}
      image={heroes.industriesWineries}
      answer="Santa Ynez Valley winery SEO at Santa Barbara Marketing Co is Maps, tasting-room pages, and visit facts for Solvang, Los Olivos, Buellton, and Santa Ynez, plus Funk Zone rooms in Santa Barbara. The Local Lead Plan is $297/mo or $2,970/yr. We will not invent club-size or production numbers. Get started or schedule a call."
      facts={[
        { label: 'Valley towns', value: 'Solvang, Los Olivos, Buellton' },
        { label: 'Also', value: 'Santa Barbara and Carpinteria' },
        { label: 'Plan', value: '$297/mo or $2,970/yr' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Winery marketing"
      serviceType="Winery marketing"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Santa Ynez Valley winery SEO</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Winery search in this county splits by geography. Valley queries
            look like Santa Ynez tasting rooms, Solvang wineries, Los Olivos
            wine tasting, or Buellton tasting room. Visitors plan a day. Funk
            Zone queries mix walk-up visitors and hotel guests. Maps is first
            for almost everyone. Wrong hours are a conversion failure.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Hours and reservation rules',
                body: 'The Google Business Profile is the front door. Seasonal closures cannot stay listed as open. Separate pins when valley and Funk Zone rooms are truly separate.',
              },
              {
                title: 'Town-specific pages',
                body: 'Solvang, Los Olivos, Buellton, and Santa Ynez are not interchangeable to someone budgeting a day on Highway 246. Cloning one essay with a different town name does not help.',
              },
              {
                title: 'Visit path on a phone',
                body: 'Directions, walk-in versus appointment, and how to join a club without a scavenger hunt. Dual-location brands need a clear location switcher.',
              },
              {
                title: 'Seasonal spend',
                body: 'Harvest weekends and a quiet February are different calendars. We aim spend at weeks you can seat, and we keep club follow-up human.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Cities where this work shows up</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Santa Ynez Valley coverage includes Solvang, Los Olivos, Buellton,
            and Santa Ynez. South Coast rooms still show up in Santa Barbara
            and Carpinteria. Each pin keeps its own hours and photos.
          </p>
          <StaggerReveal className="mt-12 grid gap-5 sm:grid-cols-2">
            {locations.map(({ location, tagline }) => (
              <LocationCard
                key={location.slug}
                href={`/${location.slug}`}
                city={location.city}
                tagline={tagline}
                image={locationCardImage(location)}
              />
            ))}
          </StaggerReveal>
        </Reveal>
      </Section>

      <Section bg="white">
        <Reveal>
          <Heading as="h2">Valley tasting rooms versus Funk Zone walk-ups</Heading>
          <div className="mt-10">
            <ComparisonTable
              caption="Two winery search jobs"
              columns={['Job', 'Santa Ynez Valley', 'Funk Zone / Santa Barbara']}
              rows={[
                [
                  'Intent',
                  'Day-trip planners comparing two or three rooms',
                  'Same-day walk-ups and hotel guests',
                ],
                [
                  'Page facts',
                  'Town, drive, reservation rule, picnic notes',
                  'Open now, parking, walk-in policy',
                ],
                [
                  'SEO',
                  'Santa Ynez Valley winery SEO on this page',
                  'Santa Barbara Maps and downtown tasting queries',
                ],
              ]}
            />
          </div>
          <Heading as="h2" className="mt-12">
            Winery marketing pricing
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            The Local Lead Plan is $297/mo or $2,970/yr. Google Ads management
            is $150/mo plus ad spend when Search is the right next dollar.
            There is no setup fee. Cancel anytime with 30-day written notice.
            Get started or schedule a call. We will not invent production
            volume or club-size statistics.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Guides:{' '}
            <Link
              href="/resources/winery-website-guide-santa-ynez"
              className="text-ocean underline underline-offset-4"
            >
              winery website guide for the Santa Ynez Valley
            </Link>{' '}
            and{' '}
            <Link
              href="/santa-ynez-valley-seo"
              className="text-ocean underline underline-offset-4"
            >
              Santa Ynez Valley SEO
            </Link>
            .
          </p>
          <RelatedLinks
            links={[
              { href: '/industries/restaurants-hospitality', label: 'Restaurant marketing' },
              { href: '/central-coast-marketing', label: 'Central Coast marketing' },
              { href: '/get-started', label: 'Get started' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
