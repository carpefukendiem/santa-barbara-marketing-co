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

const path = '/industries/catering'

export const metadata = buildMetadata({
  title: 'Catering Marketing and Event Lead Generation',
  description:
    'Catering marketing and event lead generation for Santa Barbara and Montecito. Maps, event inquiry forms, and CRM booking alerts. Get started or call.',
  path,
  image: heroes.industriesCatering.src,
  imageWidth: heroes.industriesCatering.width,
  imageHeight: heroes.industriesCatering.height,
})

const faqs = [
  {
    question: 'What is catering marketing and event lead generation?',
    answer:
      'It is Maps, event inquiry forms, and CRM booking alerts for caterers covering Santa Barbara, Montecito, Goleta, Carpinteria, the Santa Ynez Valley, and the Central Coast.',
  },
  {
    question: 'Do restaurant catering and event catering need the same page?',
    answer:
      'Not always. A restaurant drop-off lunch is a different job from a Montecito wedding weekend. The inquiry form still needs the date, guest count, and location.',
  },
  {
    question: 'Should caterers run Google Ads?',
    answer:
      'They can for event and wedding catering searches, when the landing page can take the date. Management is $150/mo plus ad spend. Peak wedding weekends and quiet January weeks are different calendars.',
  },
  {
    question: 'Do you publish catering booking counts?',
    answer:
      'No. We will not invent event totals, rankings, or a named catering client we have not published.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the event types you want, the cities you serve, and who answers inquiries. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Hours 24/7.',
  },
]

const cityCards = [
  {
    slug: 'santa-barbara-digital-marketing',
    tagline: 'Santa Barbara catering marketing',
  },
  {
    slug: 'montecito-digital-marketing',
    tagline: 'Montecito event catering marketing',
  },
  {
    slug: 'goleta-digital-marketing',
    tagline: 'Goleta digital marketing',
  },
  {
    slug: 'santa-ynez-valley-digital-marketing',
    tagline: 'Santa Ynez Valley event catering',
  },
] as const

export default function CateringIndustryPage() {
  const locations = cityCards.flatMap((card) => {
    const location = getLocation(card.slug)
    return location ? [{ location, tagline: card.tagline }] : []
  })

  return (
    <MoneyPage
      path={path}
      title="Catering Marketing and Event Lead Generation"
      description="Catering marketing and event lead generation for Santa Barbara and Montecito."
      h1="Catering marketing and event lead generation"
      accent="generation"
      lede="A planner booking a Montecito dinner and an office manager ordering a Santa Barbara lunch both need a date, a guest count, and a caterer who answers."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Catering' },
      ]}
      image={heroes.industriesCatering}
      answer="Catering marketing and event lead generation at Santa Barbara Marketing Co is Maps, event inquiry forms, and CRM booking alerts for caterers in Santa Barbara, Montecito, Goleta, Carpinteria, the Santa Ynez Valley, and the Central Coast. The Local Lead Plan is $297/mo or $2,970/yr. We will not invent event counts. Get started or schedule a call."
      facts={[
        { label: 'Core cities', value: 'Santa Barbara and Montecito' },
        { label: 'Also', value: 'Goleta, Carpinteria, valley' },
        { label: 'Plan', value: '$297/mo or $2,970/yr' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Catering marketing and event lead generation"
      serviceType="Catering marketing and event lead generation"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Catering marketing and event lead generation</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Catering search here is date-first. Queries look like event
            catering Santa Barbara, caterers near me, or wedding catering
            Montecito. Goleta office lunches and Carpinteria weekend events
            still start on a phone. Santa Ynez Valley weddings and Central
            Coast corporate events need drive notes and a kitchen that can
            say yes to the guest count. Maps and a fast inquiry path beat a
            menu PDF with no date field.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Map Pack for caterers',
                body: 'Catering categories, event photos, inquiry hours, and a review habit after completed events. We do not buy reviews.',
              },
              {
                title: 'Event inquiry forms',
                body: 'Date, guest count, and location. A planner should not write a novel before someone confirms the kitchen is free.',
              },
              {
                title: 'Wedding versus office jobs',
                body: 'A Montecito wedding weekend and a Santa Barbara office lunch need different proof. One homepage paragraph hides both.',
              },
              {
                title: 'Booking alerts in the full CRM',
                body: 'The inquiry lands in our CRM. Instant SMS keeps a Friday form from sitting until Monday while another caterer replies.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Cities where this work shows up</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Santa Barbara and Montecito are the core catering markets on this
            page. Goleta, Carpinteria, the Santa Ynez Valley, and the Central
            Coast still appear when the kitchen covers those events. Each
            city keeps honest coverage.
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
          <Heading as="h2">Wedding weekends versus weekday office catering</Heading>
          <div className="mt-10">
            <ComparisonTable
              caption="Two catering search jobs"
              columns={['Job', 'Wedding or private event', 'Office or drop-off']}
              rows={[
                [
                  'Intent',
                  'A date, guest count, and a tasting or menu consult',
                  'A reliable lunch or boxed meal with a short lead time',
                ],
                [
                  'Page facts',
                  'Event photos, service style, inquiry form',
                  'Order minimums, delivery area, and a call path',
                ],
                [
                  'SEO',
                  'Wedding catering Montecito or event catering Santa Barbara',
                  'Catering near me plus the office city typed',
                ],
              ]}
            />
          </div>
          <Heading as="h2" className="mt-12">
            Catering marketing pricing
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            The Local Lead Plan is $297/mo or $2,970/yr. Google Ads management
            is $150/mo plus ad spend when event searches justify Search.
            Local SEO technical optimization is $500 one-time. There is no
            setup fee. Cancel anytime with 30-day written notice. Get started
            or schedule a call. We will not invent event totals.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Related hospitality pages:{' '}
            <Link
              href="/industries/restaurants-hospitality"
              className="text-ocean underline underline-offset-4"
            >
              restaurant marketing
            </Link>{' '}
            and{' '}
            <Link
              href="/industries/wedding-event-venues"
              className="text-ocean underline underline-offset-4"
            >
              wedding and event venue marketing
            </Link>
            .
          </p>
          <RelatedLinks
            links={[
              { href: '/industries/restaurants-hospitality', label: 'Restaurants' },
              { href: '/industries/wedding-event-venues', label: 'Wedding venues' },
              { href: '/montecito-digital-marketing', label: 'Montecito marketing' },
              { href: '/get-started', label: 'Get started' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
