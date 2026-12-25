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

const path = '/industries/pool-service'

export const metadata = buildMetadata({
  title: 'Pool Service Marketing in Santa Barbara',
  description:
    'Pool service marketing in Santa Barbara and Montecito: weekly-route quotes, Map Pack, and CRM follow-up for pool and spa companies. Get started today.',
  path,
  image: heroes.industriesPoolService.src,
  imageWidth: heroes.industriesPoolService.width,
  imageHeight: heroes.industriesPoolService.height,
})

const faqs = [
  {
    question: 'What is pool service marketing in Santa Barbara?',
    answer:
      'It is Maps, weekly-route quote pages, and CRM follow-up for pool and spa companies covering Santa Barbara, Montecito, Goleta, Carpinteria, the Santa Ynez Valley, and the Central Coast.',
  },
  {
    question: 'Do weekly routes need different pages than repair calls?',
    answer:
      'Yes. A weekly service search wants coverage, a start date, and a quote. A repair search wants a same-week visit. Mixing both on one thin page hides the next step.',
  },
  {
    question: 'Should pool companies run Google Ads?',
    answer:
      'They can for repair and green-pool searches, when the landing page takes the address. Management is $150/mo plus ad spend. Recurring routes often start on Maps first.',
  },
  {
    question: 'Do you publish weekly account counts?',
    answer:
      'No. We will not invent route size, rankings, or a named pool client we have not published.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the cities on your route, whether you service spas, and who confirms start dates. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Hours 24/7.',
  },
]

const cityCards = [
  {
    slug: 'montecito-digital-marketing',
    tagline: 'Montecito pool service marketing',
  },
  {
    slug: 'santa-barbara-digital-marketing',
    tagline: 'Santa Barbara pool service marketing',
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

export default function PoolServiceIndustryPage() {
  const locations = cityCards.flatMap((card) => {
    const location = getLocation(card.slug)
    return location ? [{ location, tagline: card.tagline }] : []
  })

  return (
    <MoneyPage
      path={path}
      title="Pool Service Marketing in Santa Barbara"
      description="Pool service marketing for Santa Barbara and Montecito weekly routes."
      h1="Pool service marketing in Santa Barbara"
      accent="Santa Barbara"
      lede="A Montecito homeowner comparing weekly pool routes wants a quote, a start date, and a company that already covers the street."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Pool Service' },
      ]}
      image={heroes.industriesPoolService}
      answer="Pool service marketing in Santa Barbara at Santa Barbara Marketing Co is Maps, weekly-route quote pages, and CRM follow-up for pool and spa companies in Santa Barbara, Montecito, Goleta, Carpinteria, the Santa Ynez Valley, and the Central Coast. The Local Lead Plan is $297/mo or $2,970/yr. We will not invent route counts. Get started or schedule a call."
      facts={[
        { label: 'Core cities', value: 'Montecito and Santa Barbara' },
        { label: 'Also', value: 'Goleta, Carpinteria, valley' },
        { label: 'Plan', value: '$297/mo or $2,970/yr' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Pool service marketing"
      serviceType="Pool service marketing"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Pool service marketing in Santa Barbara</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Pool search here is often a recurring hire, not a one-time repair.
            Queries look like pool service Montecito, pool cleaning Santa
            Barbara, or spa service near me. Goleta and Carpinteria routes
            still use Maps. Santa Ynez Valley and Central Coast jobs are a
            longer drive and need honest coverage. Homeowners compare reviews,
            photos of real equipment, and whether the quote form can name a
            start date.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Map Pack for weekly service',
                body: 'Pool service categories, route cities, hours, and recent reviews. We do not buy reviews.',
              },
              {
                title: 'Quote pages for weekly routes',
                body: 'Address, pool or spa, and a callback. A 14-field form loses the homeowner who is comparing two companies.',
              },
              {
                title: 'Repair versus route intent',
                body: 'Green-pool and equipment repair searches need a faster visit path than a weekly cleaning quote.',
              },
              {
                title: 'Follow-up in the full CRM',
                body: 'The quote request lands in our CRM the same day. A start-date text should not wait until the route sheet is rebuilt.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Cities where this work shows up</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Montecito and Santa Barbara are the core pool-service markets on
            this page. Goleta and Carpinteria still show up on weekly routes.
            Santa Ynez Valley and Central Coast coverage stays honest about
            drive time.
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
          <Heading as="h2">Weekly routes versus repair calls</Heading>
          <div className="mt-10">
            <ComparisonTable
              caption="Two pool service search jobs"
              columns={['Job', 'Weekly service', 'Repair or green pool']}
              rows={[
                [
                  'Intent',
                  'A recurring route with a start date',
                  'A same-week visit for equipment or water',
                ],
                [
                  'Page facts',
                  'Coverage cities, quote form, what weekly includes',
                  'Call path, hours, and the repair types you take',
                ],
                [
                  'SEO',
                  'Pool service Montecito or Santa Barbara',
                  'Pool repair or green pool plus the city typed',
                ],
              ]}
            />
          </div>
          <Heading as="h2" className="mt-12">
            Pool service marketing pricing
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            The Local Lead Plan is $297/mo or $2,970/yr. Google Ads management
            is $150/mo plus ad spend when repair searches justify Search.
            Local SEO technical optimization is $500 one-time. There is no
            setup fee. Cancel anytime with 30-day written notice. Get started
            or schedule a call. We will not invent weekly account totals.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Related trade pages:{' '}
            <Link
              href="/industries/home-services"
              className="text-ocean underline underline-offset-4"
            >
              home services marketing
            </Link>{' '}
            and{' '}
            <Link
              href="/montecito-digital-marketing"
              className="text-ocean underline underline-offset-4"
            >
              Montecito digital marketing
            </Link>
            .
          </p>
          <RelatedLinks
            links={[
              { href: '/industries/home-services', label: 'Home services' },
              { href: '/montecito-seo', label: 'Montecito SEO' },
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
