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

const path = '/industries/painters'

export const metadata = buildMetadata({
  title: 'Painting Contractor Marketing and SEO',
  description:
    'Painting contractor marketing and SEO for Santa Barbara, Goleta, and Carpinteria. Map Pack estimates, project pages, and CRM follow-up. Get started.',
  path,
  image: heroes.industriesPainters.src,
  imageWidth: heroes.industriesPainters.width,
  imageHeight: heroes.industriesPainters.height,
})

const faqs = [
  {
    question: 'What is painting contractor marketing and SEO?',
    answer:
      'It is Map Pack work, estimate pages, and CRM follow-up for painting crews in Santa Barbara, Goleta, Carpinteria, Montecito, the Santa Ynez Valley, and the Central Coast.',
  },
  {
    question: 'Do interior and exterior jobs need different pages?',
    answer:
      'Often yes. Interior shoppers want rooms, timing, and furniture notes. Exterior shoppers want weather windows, prep, and photos of similar houses. One thin gallery helps neither.',
  },
  {
    question: 'Should painters run Google Ads?',
    answer:
      'They can for estimate-intent searches, when the landing page takes the address and project type. Management is $150/mo plus ad spend.',
  },
  {
    question: 'Do you publish painting job totals?',
    answer:
      'No. We will not invent square footage, close rates, or a named painting client we have not published.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the cities you paint, interior versus exterior mix, and who walks estimates. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Hours 24/7.',
  },
]

const cityCards = [
  {
    slug: 'santa-barbara-digital-marketing',
    tagline: 'Santa Barbara painting contractor marketing',
  },
  {
    slug: 'goleta-digital-marketing',
    tagline: 'Goleta painting contractor SEO',
  },
  {
    slug: 'carpinteria-digital-marketing',
    tagline: 'Carpinteria painting contractor marketing',
  },
  {
    slug: 'montecito-digital-marketing',
    tagline: 'Montecito digital marketing',
  },
] as const

export default function PaintersIndustryPage() {
  const locations = cityCards.flatMap((card) => {
    const location = getLocation(card.slug)
    return location ? [{ location, tagline: card.tagline }] : []
  })

  return (
    <MoneyPage
      path={path}
      title="Painting Contractor Marketing and SEO"
      description="Painting contractor marketing and SEO for Santa Barbara, Goleta, and Carpinteria."
      h1="Painting contractor marketing and SEO"
      accent="SEO"
      lede="A homeowner searching house painters Santa Barbara wants interior or exterior estimates, recent job photos, and a crew that will actually walk the house."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Painters' },
      ]}
      image={heroes.industriesPainters}
      answer="Painting contractor marketing and SEO at Santa Barbara Marketing Co is Map Pack work, estimate pages, and CRM follow-up for crews in Santa Barbara, Goleta, Carpinteria, Montecito, the Santa Ynez Valley, and the Central Coast. The Local Lead Plan is $297/mo or $2,970/yr. We will not invent job totals. Get started or schedule a call."
      facts={[
        { label: 'Core cities', value: 'Santa Barbara, Goleta, Carpinteria' },
        { label: 'Also', value: 'Montecito and Santa Ynez Valley' },
        { label: 'Plan', value: '$297/mo or $2,970/yr' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Painting contractor marketing and SEO"
      serviceType="Painting contractor marketing and SEO"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Painting contractor marketing and SEO</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Painting search here is estimate-first. Queries look like house
            painters Santa Barbara, interior painting Goleta, or exterior
            painters Carpinteria. Montecito jobs often care about finish
            quality and access. Santa Ynez Valley and Central Coast work is a
            longer drive. Maps is first. Recent job photos and a short
            estimate form beat a slogan on the truck.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Map Pack for painters',
                body: 'Painter categories, real project photos, honest service area, and a review habit after completed jobs. We do not buy reviews.',
              },
              {
                title: 'Estimate forms that work on a phone',
                body: 'Interior or exterior, project address, and a callback. The homeowner should not download a PDF to ask for a walk-through.',
              },
              {
                title: 'City pages that match the crew',
                body: 'Santa Barbara, Goleta, and Carpinteria are the core. Montecito and valley jobs get named only when you actually take them.',
              },
              {
                title: 'Quote follow-up in the full CRM',
                body: 'The estimate request lands in our CRM. A site visit that never gets a written quote is how the next crew wins the house.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Cities where this work shows up</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Santa Barbara, Goleta, and Carpinteria are the searches we write
            first. Montecito, the Santa Ynez Valley, and the Central Coast
            still appear when the crew covers those houses. Each city keeps
            honest coverage.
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
          <Heading as="h2">Interior estimates versus exterior jobs</Heading>
          <div className="mt-10">
            <ComparisonTable
              caption="Two painting contractor search jobs"
              columns={['Job', 'Interior painting', 'Exterior painting']}
              rows={[
                [
                  'Intent',
                  'Rooms, cabinets, or a whole-house interior refresh',
                  'Weather, prep, and a crew that can stage the outside',
                ],
                [
                  'Page facts',
                  'Timing, furniture notes, estimate form',
                  'Season, photos of similar houses, walk-through path',
                ],
                [
                  'SEO',
                  'Interior painting plus Santa Barbara or Goleta',
                  'House painters or exterior painting plus the city typed',
                ],
              ]}
            />
          </div>
          <Heading as="h2" className="mt-12">
            Painting contractor marketing pricing
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            The Local Lead Plan is $297/mo or $2,970/yr. Google Ads management
            is $150/mo plus ad spend when estimate searches justify Search.
            Local SEO technical optimization is $500 one-time. There is no
            setup fee. Cancel anytime with 30-day written notice. Get started
            or schedule a call. We will not invent job totals.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Related trade pages:{' '}
            <Link
              href="/industries/contractors"
              className="text-ocean underline underline-offset-4"
            >
              contractor marketing
            </Link>{' '}
            and{' '}
            <Link
              href="/carpinteria-seo"
              className="text-ocean underline underline-offset-4"
            >
              Carpinteria SEO
            </Link>
            .
          </p>
          <RelatedLinks
            links={[
              { href: '/industries/contractors', label: 'Contractors' },
              { href: '/industries/home-services', label: 'Home services' },
              { href: '/goleta-seo', label: 'Goleta SEO' },
              { href: '/get-started', label: 'Get started' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
