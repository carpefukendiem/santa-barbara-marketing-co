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

const path = '/industries/tree-service'

export const metadata = buildMetadata({
  title: 'Tree Service SEO and Marketing',
  description:
    'Tree service SEO and marketing for Goleta, Santa Barbara, and Carpinteria crews. Map Pack, storm-call pages, and estimate follow-up. Get started today.',
  path,
  image: heroes.industriesTreeService.src,
  imageWidth: heroes.industriesTreeService.width,
  imageHeight: heroes.industriesTreeService.height,
})

const faqs = [
  {
    question: 'What is tree service SEO and marketing?',
    answer:
      'It is Map Pack work, storm-call pages, and estimate follow-up for tree crews covering Goleta, Santa Barbara, Carpinteria, Montecito, the Santa Ynez Valley, and the Central Coast. Emergency removal searches need a phone that answers.',
  },
  {
    question: 'Should a tree crew hide the street address?',
    answer:
      'If customers do not visit a yard, the Google Business Profile is often a service-area listing. Coverage still has to name the cities you actually work.',
  },
  {
    question: 'Do Google Ads work after a wind event?',
    answer:
      'They can, when the landing page takes the address and the phone is answered. Management is $150/mo plus ad spend. We will pause spend when you cannot take more emergency jobs.',
  },
  {
    question: 'Do you publish tree job counts?',
    answer:
      'No. We will not invent haul counts, rankings, or a named crew we have not published.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the cities you cover, whether you take emergency removals, and who answers after hours. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Hours 24/7.',
  },
]

const cityCards = [
  {
    slug: 'goleta-digital-marketing',
    tagline: 'Goleta tree service marketing',
  },
  {
    slug: 'santa-barbara-digital-marketing',
    tagline: 'Santa Barbara tree service SEO',
  },
  {
    slug: 'carpinteria-digital-marketing',
    tagline: 'Carpinteria tree service marketing',
  },
  {
    slug: 'montecito-digital-marketing',
    tagline: 'Montecito digital marketing',
  },
] as const

export default function TreeServiceIndustryPage() {
  const locations = cityCards.flatMap((card) => {
    const location = getLocation(card.slug)
    return location ? [{ location, tagline: card.tagline }] : []
  })

  return (
    <MoneyPage
      path={path}
      title="Tree Service SEO and Marketing"
      description="Tree service SEO and marketing for Goleta, Santa Barbara, and Carpinteria crews."
      h1="Tree service SEO and marketing"
      accent="marketing"
      lede="A tree on a Goleta roof after wind is a same-day call. The crew that shows on Maps, names the city, and answers the estimate form gets the job."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Tree Service' },
      ]}
      image={heroes.industriesTreeService}
      answer="Tree service SEO and marketing at Santa Barbara Marketing Co is Map Pack work, storm-call pages, and estimate follow-up for crews in Goleta, Santa Barbara, Carpinteria, Montecito, the Santa Ynez Valley, and the Central Coast. The Local Lead Plan is $297/mo or $2,970/yr. We will not invent job counts. Get started or schedule a call."
      facts={[
        { label: 'Core cities', value: 'Goleta, Santa Barbara, Carpinteria' },
        { label: 'Also', value: 'Montecito and Santa Ynez Valley' },
        { label: 'Plan', value: '$297/mo or $2,970/yr' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Tree service SEO and marketing"
      serviceType="Tree service SEO and marketing"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Tree service SEO and marketing</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Tree search in this county is often urgent. Queries look like tree
            removal Santa Barbara, arborist Goleta, or emergency tree service
            Carpinteria. Montecito jobs often care about access, oak rules, and
            a crew that will walk the property. Santa Ynez Valley and Central
            Coast work is a longer drive and a different competitor set. Maps
            is first. A listing that still says closed after a storm loses the
            call.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Map Pack for removal and trimming',
                body: 'Arborist categories, real job photos, honest service area, and a review habit after completed work. We do not buy reviews.',
              },
              {
                title: 'Storm and emergency pages',
                body: 'A phone path and a short form for a downed tree. The page has to load on a driveway, not a desktop gallery.',
              },
              {
                title: 'City coverage that is true',
                body: 'Goleta, Santa Barbara, and Carpinteria are the core. Montecito and valley jobs get named only when you actually take them.',
              },
              {
                title: 'Estimate follow-up in the full CRM',
                body: 'The address and the tree issue land in our CRM. Missed-call text-back keeps a Saturday storm from sitting in voicemail.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Cities where this work shows up</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Goleta, Santa Barbara, and Carpinteria are the searches we write
            first. Montecito, the Santa Ynez Valley, and the Central Coast
            still appear when the crew covers those drives. Each city keeps
            honest coverage, not a cloned paragraph.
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
          <Heading as="h2">Emergency removal versus planned trimming</Heading>
          <div className="mt-10">
            <ComparisonTable
              caption="Two tree service search jobs"
              columns={['Job', 'Emergency removal', 'Planned trimming']}
              rows={[
                [
                  'Intent',
                  'A tree on a roof, driveway, or line after wind',
                  'Seasonal trim, oak work, or a scheduled removal',
                ],
                [
                  'Page facts',
                  'Call now, service area, after-hours path',
                  'Estimate form, photos, insurance notes',
                ],
                [
                  'SEO',
                  'Emergency tree service plus the city typed',
                  'Arborist or tree trimming in Goleta or Carpinteria',
                ],
              ]}
            />
          </div>
          <Heading as="h2" className="mt-12">
            Tree service marketing pricing
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            The Local Lead Plan is $297/mo or $2,970/yr. Google Ads management
            is $150/mo plus ad spend when storm demand justifies Search. Local
            SEO technical optimization is $500 one-time. There is no setup fee.
            Cancel anytime with 30-day written notice. Get started or schedule
            a call. We will not invent job totals.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Related trade pages:{' '}
            <Link
              href="/industries/landscaping"
              className="text-ocean underline underline-offset-4"
            >
              landscaping marketing
            </Link>{' '}
            and{' '}
            <Link
              href="/resources/service-area-business-google-maps"
              className="text-ocean underline underline-offset-4"
            >
              service area business Google Maps
            </Link>
            .
          </p>
          <RelatedLinks
            links={[
              { href: '/industries/landscaping', label: 'Landscaping' },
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
