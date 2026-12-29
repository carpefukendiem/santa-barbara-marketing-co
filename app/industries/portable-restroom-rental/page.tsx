import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/industries/portable-restroom-rental'

export const metadata = buildMetadata({
  title: 'Portable Restroom Rental Marketing, Santa Ynez Valley',
  description:
    'Portable restroom rental marketing for Santa Ynez Valley operators, with proof from the Mission Sanitation website, chat-to-SMS alerts, and citations.',
  path,
  image: heroes.industriesPortableRestroomRental.src,
  imageWidth: heroes.industriesPortableRestroomRental.width,
  imageHeight: heroes.industriesPortableRestroomRental.height,
})

const faqs = [
  {
    question: 'What is portable restroom rental marketing?',
    answer:
      'It is the website, local search, citations, and lead routing a rental operator needs when a contractor, event planner, or ranch manager is ready to book units. Portable toilet rental marketing is the same job under a different search phrase.',
  },
  {
    question: 'Do you have a portable restroom client?',
    answer:
      'Yes. Mission Sanitation in Solvang rents portable restrooms in the Santa Ynez Valley. We built the website, chat-to-SMS lead routing, and local citation and Voice AI systems. See /work/mission-sanitation.',
  },
  {
    question: 'How do chat leads reach the owner?',
    answer:
      'On the Mission Sanitation site, chat leads reach the owner by text the moment they come in. Chat AI is the $29/mo add-on described on /services/ai-chat.',
  },
  {
    question: 'Does Santa Ynez Valley SEO matter for this trade?',
    answer:
      'Yes. Valley searches are local. The city SEO page is /santa-ynez-valley-seo. This industry page stays on the rental business, not the whole valley.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the yards you serve, the unit types you rent, and the phone that should get the SMS. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function PortableRestroomRentalIndustryPage() {
  return (
    <MoneyPage
      path={path}
      title="Portable Restroom Rental Marketing, Santa Ynez Valley"
      description="Portable toilet and restroom rental marketing with website, chat-to-SMS, and citations."
      h1="Portable restroom rental marketing"
      accent="marketing"
      lede="A portable toilet rental search is a date, a site, and a unit count. The operator who answers first usually gets the drop."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Portable Restroom Rental' },
      ]}
      image={heroes.industriesPortableRestroomRental}
      answer="Portable restroom rental marketing and portable toilet rental marketing at Santa Barbara Marketing Co cover the website, local citations, chat-to-SMS lead routing, and Voice AI. Mission Sanitation in Solvang is the live proof in the Santa Ynez Valley. We do not invent rental counts or ranking claims."
      facts={[
        { label: 'Proof', value: 'Mission Sanitation' },
        { label: 'Market', value: 'Solvang / Santa Ynez Valley' },
        { label: 'Chat', value: 'SMS to the owner' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Portable restroom rental marketing"
      serviceType="Portable restroom rental marketing"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Mission Sanitation in Solvang</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Mission Sanitation rents portable restrooms in the Santa Ynez
            Valley. Chat leads on the site reach the owner by text the moment
            they come in. The work also includes the website, local citation
            consistency, and Voice AI so a missed call still becomes a record.
            See{' '}
            <Link
              href="/work/mission-sanitation"
              className="text-ocean underline underline-offset-4"
            >
              Mission Sanitation
            </Link>
            . We will not invent a booking total.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Website that can take the booking',
                body: 'Unit types, service area, and a path to call or request a drop. A brochure with no next step loses the contractor who is already on site.',
              },
              {
                title: 'Chat-to-SMS',
                body: 'Website chat that texts the owner when a lead lands. Details live on /services/ai-chat.',
              },
              {
                title: 'Local citations and NAP',
                body: 'Name, phone, and service area that agree. The practical guide is /resources/local-citations-nap-consistency.',
              },
              {
                title: 'Voice AI',
                body: 'When the yard phone rings during a delivery, Voice AI can take intake and create a follow-up. That add-on is $99/mo.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Valley search is local, not a South Coast clone</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Solvang, Buellton, Santa Ynez, and Los Olivos are not one tourist
            paragraph. A rental operator needs pages and a profile that match
            the yards they actually serve. Valley SEO lives on{' '}
            <Link
              href="/santa-ynez-valley-seo"
              className="text-ocean underline underline-offset-4"
            >
              Santa Ynez Valley SEO
            </Link>
            .
          </p>
          <div className="mt-12">
            <ComparisonTable
              caption="Which URL owns which rental search"
              columns={['Search intent', 'Canonical page', 'Keep separate']}
              rows={[
                [
                  'Portable toilet rental marketing / portable restroom rental marketing',
                  'This page',
                  '/santa-ynez-valley-seo stays valley SEO',
                ],
                [
                  'Website chat for small business',
                  '/services/ai-chat',
                  'The Chat AI offer, not the industry page',
                ],
                [
                  'Service area business Google Maps',
                  '/resources/service-area-business-google-maps',
                  'The SAB Maps playbook',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/work/mission-sanitation', label: 'Mission Sanitation' },
              { href: '/santa-ynez-valley-seo', label: 'Santa Ynez Valley SEO' },
              { href: '/services/ai-chat', label: 'Website chat' },
              {
                href: '/resources/local-citations-nap-consistency',
                label: 'NAP consistency',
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
