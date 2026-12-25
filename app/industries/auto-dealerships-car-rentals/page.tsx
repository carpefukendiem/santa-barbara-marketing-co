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

const path = '/industries/auto-dealerships-car-rentals'

export const metadata = buildMetadata({
  title: 'Auto Dealership and Car Rental Marketing',
  description:
    'Auto dealership and car rental marketing for Santa Barbara, Goleta, Buellton, and the Santa Ynez Valley. Maps, booking, and CRM follow-up. Get started.',
  path,
  image: heroes.industriesAutoDealershipsCarRentals.src,
  imageWidth: heroes.industriesAutoDealershipsCarRentals.width,
  imageHeight: heroes.industriesAutoDealershipsCarRentals.height,
})

const faqs = [
  {
    question: 'What is auto dealership and car rental marketing?',
    answer:
      'It is Maps, booking, and follow-up for lots and rental counters in Santa Barbara, Goleta, Carpinteria, Montecito, Buellton, the Santa Ynez Valley, and the Central Coast. Shoppers and renters need hours, a reserve path, and a phone that answers.',
  },
  {
    question: 'Do dealerships and rental counters need the same pages?',
    answer:
      'No. A rental search wants pickup time, vehicle class, and a reserve button. A dealership search wants inventory, service hours, and a visit path. Mixing both on one homepage hides the next step.',
  },
  {
    question: 'Should we run Google Ads for car rentals?',
    answer:
      'Often yes around airport, hotel, and weekend demand, when the landing page can reserve a car. Management is $150/mo plus ad spend. We will say if the auction is too expensive for the fleet you have.',
  },
  {
    question: 'Do you publish units sold or fleet size?',
    answer:
      'No. We will not invent sales counts, rental volume, or ranking promises.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Tell us whether you sell, rent, or both, and which cities you serve. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Hours 24/7. Phone (805) 307-7600.',
  },
]

const cityCards = [
  {
    slug: 'santa-ynez-valley-digital-marketing',
    tagline: 'Santa Ynez Valley and Buellton lots',
  },
  {
    slug: 'santa-barbara-digital-marketing',
    tagline: 'Santa Barbara dealership and rental marketing',
  },
  {
    slug: 'goleta-digital-marketing',
    tagline: 'Goleta digital marketing',
  },
  {
    slug: 'carpinteria-digital-marketing',
    tagline: 'Carpinteria digital marketing',
  },
] as const

export default function AutoDealershipsCarRentalsIndustryPage() {
  const locations = cityCards.flatMap((card) => {
    const location = getLocation(card.slug)
    return location ? [{ location, tagline: card.tagline }] : []
  })

  return (
    <MoneyPage
      path={path}
      title="Auto Dealership and Car Rental Marketing"
      description="Auto dealership and car rental marketing for Santa Barbara County lots and rental counters."
      h1="Auto dealership and car rental marketing"
      accent="marketing"
      lede="A visitor reserving a compact SUV after landing in Santa Barbara and a shopper driving to a Buellton lot are both on Maps. Hours, a reserve path, and a live phone decide the booking."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Auto Dealerships and Car Rentals' },
      ]}
      image={heroes.industriesAutoDealershipsCarRentals}
      answer="Auto dealership and car rental marketing at Santa Barbara Marketing Co is Maps, inventory or reservation pages, and CRM follow-up for lots and rental counters in Santa Barbara, Montecito, Goleta, Carpinteria, Buellton, the Santa Ynez Valley, and the Central Coast. The Local Lead Plan is $297/mo or $2,970/yr. We will not invent units sold or fleet size. Get started or schedule a call."
      facts={[
        { label: 'Valley lots', value: 'Buellton and Santa Ynez Valley' },
        { label: 'Also', value: 'Santa Barbara, Goleta, Carpinteria' },
        { label: 'Plan', value: '$297/mo or $2,970/yr' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Auto dealership and car rental marketing"
      serviceType="Auto dealership and car rental marketing"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Auto dealership and car rental marketing</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Search here splits by job. Rental queries look like car rental near
            me, Santa Barbara airport rental, or weekend SUV. Dealership queries
            mix brand names, used cars plus a city, and service appointments.
            Montecito and Santa Barbara shoppers often start on a phone. Goleta
            and Carpinteria searches mix residents and visitors. Buellton and
            Santa Ynez Valley lots compete with a planned drive, not a walk-up.
            Central Coast shoppers will compare more than one town. Maps is
            first. Wrong hours are a lost reservation.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Map Pack and hours',
                body: 'Separate pins when sales, service, and rental counters are truly separate. Saturday hours and pickup rules have to match the door.',
              },
              {
                title: 'Reservation and inventory paths',
                body: 'A renter needs dates, vehicle class, and a reserve button. A shopper needs a visit path. Neither should hunt through a brand film.',
              },
              {
                title: 'City pages that match the drive',
                body: 'Buellton and the Santa Ynez Valley are not interchangeable with a downtown Santa Barbara pin. Thin city clones stay unpublished.',
              },
              {
                title: 'Lead alerts in the full CRM',
                body: 'A Saturday reservation form has to reach a person and land in our CRM. Instant SMS keeps the booking from sitting until Monday.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Cities where this work shows up</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Santa Ynez Valley and Buellton coverage matters for lots that pull
            shoppers off Highway 101. South Coast demand still shows up in
            Santa Barbara, Montecito, Goleta, and Carpinteria. Central Coast
            campaigns stay honest about drive time. Each pin keeps its own
            hours and photos.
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
          <Heading as="h2">Rental counters versus dealership lots</Heading>
          <div className="mt-10">
            <ComparisonTable
              caption="Two automotive search jobs"
              columns={['Job', 'Car rental', 'Dealership']}
              rows={[
                [
                  'Intent',
                  'Same-day or weekend pickup after a flight or hotel stay',
                  'Inventory research, a test drive, or a service visit',
                ],
                [
                  'Page facts',
                  'Hours, vehicle class, pickup rules, reserve path',
                  'Models, visit hours, service lane, directions',
                ],
                [
                  'SEO',
                  'Car rental near me and airport or hotel queries',
                  'Dealership plus Santa Barbara, Goleta, or Buellton',
                ],
              ]}
            />
          </div>
          <Heading as="h2" className="mt-12">
            Auto dealership and car rental marketing pricing
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            The Local Lead Plan is $297/mo or $2,970/yr. Google Ads management
            is $150/mo plus ad spend when Search is the right next dollar.
            Local SEO technical optimization is $500 one-time. There is no
            setup fee. Cancel anytime with 30-day written notice. Get started
            or schedule a call. We will not invent sales or rental volume.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Related trade pages:{' '}
            <Link
              href="/industries/auto-repair"
              className="text-ocean underline underline-offset-4"
            >
              auto repair marketing
            </Link>{' '}
            and{' '}
            <Link
              href="/santa-ynez-valley-digital-marketing"
              className="text-ocean underline underline-offset-4"
            >
              Santa Ynez Valley digital marketing
            </Link>
            .
          </p>
          <RelatedLinks
            links={[
              { href: '/industries/auto-repair', label: 'Auto repair' },
              { href: '/industries/auto-body', label: 'Auto body' },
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
