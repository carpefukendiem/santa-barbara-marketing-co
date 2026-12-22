import Image from 'next/image'
import Link from 'next/link'
import { MapPackVisual } from '@/components/graphics/MapPackVisual'
import { RankGridVisual } from '@/components/graphics/RankGridVisual'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/santa-barbara-google-maps-seo'

export const metadata = buildMetadata({
  title: 'Santa Barbara Google Maps SEO',
  description:
    'Santa Barbara Google Maps SEO for Map Pack ranking: Google Business Profile, citations, reviews, and local landing pages. See how rank grids work.',
  path,
  image: heroes.googleMapsSeo.src,
  imageWidth: heroes.googleMapsSeo.width,
  imageHeight: heroes.googleMapsSeo.height,
})

const faqs = [
  {
    question: 'How do you rank a business on Google Maps in Santa Barbara?',
    answer:
      'Maps ranking is proximity, relevance, and prominence. We clean the Google Business Profile, keep NAP citations consistent, earn reviews after real jobs, and publish local landing pages that match the listing. We measure with rank grids. We do not promise a number-one slot.',
  },
  {
    question: 'Is this the same as Santa Barbara SEO?',
    answer:
      'No. /santa-barbara-seo is the city SEO agency page for local search and Map Pack growth as a whole. This page is the commercial Map Pack offer: how we rank a pin in Google Maps. /services/local-seo stays the methodology and deliverables page.',
  },
  {
    question: 'What is a local rank grid?',
    answer:
      'A rank grid checks the same Maps query from many points around the shop. Each circle is a position. Green is the top three. A single screenshot from the office parking lot is not a ranking report.',
  },
  {
    question: 'Do citations still matter?',
    answer:
      'Yes, as consistency, not as a bulk directory blast. Name, address, and phone should agree across the profiles customers actually use. We use 10 E Yanonali St Ste 150, Santa Barbara, CA 93101 and (805) 307-7600 for this agency. Client citations use the client door.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. We look at the pin, the category, and a rank grid before we promise geography. Local SEO methodology lives on /services/local-seo.',
  },
]

export default function SantaBarbaraGoogleMapsSeoPage() {
  return (
    <MoneyPage
      path={path}
      title="Santa Barbara Google Maps SEO"
      description="Santa Barbara Google Maps SEO for Map Pack ranking."
      h1="Santa Barbara Google Maps SEO"
      accent="Maps"
      lede="People searching how to rank on Google Maps, Google Places, or the Map Pack need a commercial page that shows the work, not only a how-to article."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Santa Barbara Google Maps SEO' },
      ]}
      image={heroes.googleMapsSeo}
      answer="Santa Barbara Google Maps SEO at Santa Barbara Marketing Co is the work of ranking a local pin in the Map Pack. We handle Google Business Profile, local citations, reviews, and local landing pages, then read results on a rank grid. Citywide SEO stays on /santa-barbara-seo. The how-to guide stays on /resources/how-to-rank-in-google-maps."
      facts={[
        { label: 'Offer', value: 'Map Pack SEO' },
        { label: 'Levers', value: 'GBP, citations, reviews, pages' },
        { label: 'Office', value: 'Santa Barbara, CA 93101' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Santa Barbara Google Maps SEO"
      serviceType="Google Maps and Map Pack SEO"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Read the map, not a single screenshot</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            A Maps rank changes by the block. Downtown Santa Barbara, the Mesa,
            and Goleta do not share one position. The grid below is a teaching
            diagram of how we read that geography. The Fred&apos;s Upholstery
            grid beside it is a real measurement from a Santa Barbara shop.
          </p>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <RankGridVisual
              queryLabel="Example query: service + Santa Barbara"
              caption="Illustration of a 7 by 7 local rank grid. Green is top three near the pin. Rank falls off as the searcher moves away. This is a teaching graphic, not a client result."
            />
            <figure>
              <Image
                src="/images/case-studies/freds-upholstery/grid-upholstery.png"
                alt="Local rank grid for the Google Maps search upholstery around Fred's Upholstery at 132 Garden Street, Santa Barbara."
                width={2000}
                height={920}
                className="h-auto w-full border border-rule"
              />
              <figcaption className="mt-3 text-base leading-relaxed text-stone">
                Verified rank grid for Fred&apos;s Upholstery, measured Dec 1,
                2026. Full notes sit on the{' '}
                <Link
                  href="/case-studies/freds-upholstery"
                  className="text-ocean underline underline-offset-4"
                >
                  Fred&apos;s case study
                </Link>
                .
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <Heading as="h2">What the Map Pack actually shows</Heading>
              <p className="mt-4 text-lg leading-relaxed text-stone">
                Most phone users never scroll past the three listings. Winning
                that pack is a profile, a citation trail, a review habit, and a
                page that agrees with the door. Ads can sit above it. They do
                not replace it.
              </p>
            </div>
            <MapPackVisual caption="The three-pack is a short list. Completeness, reviews, and distance decide who stays on it for a given searcher." />
          </div>
        </Reveal>
      </Section>

      <Section bg="white">
        <Reveal>
          <Heading as="h2">The four jobs behind Maps ranking</Heading>
          <ScopeCards
            items={[
              {
                title: 'Google Business Profile',
                body: 'Primary category, services, hours, photos, and a pin that matches the door. A stuffed business name is a suspension risk, not a ranking tactic.',
              },
              {
                title: 'Local citations',
                body: 'Name, address, and phone that agree on the profiles customers use. We do not sell a thousand junk directories.',
              },
              {
                title: 'Reviews',
                body: 'A steady ask after real jobs. Recency beats a frozen average. We do not write, buy, or bury reviews.',
              },
              {
                title: 'Local landing pages',
                body: 'Pages that say the city, the service, and the next step. City clones with a swapped name stay unpublished.',
              },
            ]}
          />
          <div className="mt-12">
            <ComparisonTable
              caption="Which URL owns which Maps search"
              columns={['Search intent', 'Canonical page', 'Supporting page']}
              rows={[
                [
                  'Google Maps ranking, rank on Google Maps, Google Places ranking',
                  'This page',
                  '/resources/how-to-rank-in-google-maps explains the system.',
                ],
                [
                  'Local SEO Santa Barbara / Santa Barbara SEO agency',
                  '/santa-barbara-seo',
                  'City SEO pillar, including Map Pack growth as part of SEO.',
                ],
                [
                  'Local SEO services and deliverables',
                  '/services/local-seo',
                  'Methodology page that links to the city SEO pillar.',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/services/local-seo', label: 'Local SEO services' },
              { href: '/santa-barbara-seo', label: 'Santa Barbara SEO' },
              { href: '/resources/how-to-rank-in-google-maps', label: 'How to rank in Google Maps' },
              { href: '/services/google-business-profile', label: 'Google Business Profile' },
              { href: '/get-started', label: 'Get started' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
