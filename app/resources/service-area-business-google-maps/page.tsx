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

const path = '/resources/service-area-business-google-maps'

export const metadata = buildMetadata({
  title: 'Service Area Business Google Maps',
  description:
    'Service area business Google Maps playbook: hidden-address profiles, Map Pack, and honest geography. Real SAB examples from Mission Sanitation and Junk Dogs.',
  path,
  image: heroes.guideSabGoogleMaps.src,
  imageWidth: heroes.guideSabGoogleMaps.width,
  imageHeight: heroes.guideSabGoogleMaps.height,
})

const faqs = [
  {
    question: 'What is a service area business on Google Maps?',
    answer:
      'A service area business, or SAB, goes to the customer. The Google Business Profile can hide the street address and list the cities or ZIP codes you serve. A storefront listing is the opposite: customers visit the door.',
  },
  {
    question: 'Should a junk removal or portable restroom company hide the address?',
    answer:
      'Usually yes, if customers do not visit a public counter. Junk Dogs and Mission Sanitation are service-area operators. The profile should tell the truth about that.',
  },
  {
    question: 'Can a hidden-address listing still rank in the Map Pack?',
    answer:
      'Yes, inside the geography Google believes you serve, with relevance and prominence. Hiding the address does not let a Santa Maria yard win every Santa Barbara street.',
  },
  {
    question: 'Where is the commercial Maps page?',
    answer:
      'Santa Barbara Google Maps SEO lives on /santa-barbara-google-maps-seo. This guide is the SAB playbook that feeds that work.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the profile, the cities you serve, and whether customers ever visit a door. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function ServiceAreaBusinessGoogleMapsPage() {
  return (
    <MoneyPage
      path={path}
      title="Service Area Business Google Maps"
      description="Service area business Google Maps and Map Pack playbook."
      h1="Service area business Google Maps"
      accent="Maps"
      lede="If customers never visit your door, the Google Business Profile should not pretend they do. Service area business Google Maps work starts with that honesty."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'Service area business Google Maps' },
      ]}
      image={heroes.guideSabGoogleMaps}
      answer="A service area business on Google Maps hides the street address and lists the cities it serves. The Map Pack still uses proximity, relevance, and prominence. Mission Sanitation and Junk Dogs are real service-area examples. Commercial Santa Barbara Maps work lives on /santa-barbara-google-maps-seo."
      facts={[
        { label: 'SAB', value: 'Hide the address if no visits' },
        { label: 'Examples', value: 'Mission Sanitation, Junk Dogs' },
        { label: 'Commercial page', value: 'Google Maps SEO' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Service area business Google Maps"
      serviceType="Service area business Google Maps guidance"
      faqs={faqs}
      extraSchema={[
        articleSchema({
          headline: 'Service area business Google Maps',
          description:
            'Practical SAB Google Business Profile and Map Pack playbook.',
          url: absoluteUrl(path),
          datePublished: '2026-12-23',
          dateModified: '2026-12-23',
          image: absoluteUrl(heroes.guideSabGoogleMaps.src),
        }),
      ]}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Storefront or service area, decided honestly</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Google asks whether customers visit. If the answer is no, hide the
            address and list the service area. A virtual office pin in a city
            you do not staff is a suspension risk, not a ranking tactic.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Hide the address when nobody visits',
                body: 'Junk removal, portable restroom rental, and many trades go to the job. The profile should say that.',
              },
              {
                title: 'List the cities you actually serve',
                body: 'A county-wide blob is weaker than the towns you will drive to this week. Do not list California.',
              },
              {
                title: 'Keep NAP consistent',
                body: 'The public phone and name still have to match. Address hiding on Maps does not excuse a different phone on Yelp.',
              },
              {
                title: 'Measure with a rank grid',
                body: 'A SAB still ranks differently by neighborhood. One screenshot from the yard is not a report.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Two real service-area examples</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            <Link
              href="/work/mission-sanitation"
              className="text-ocean underline underline-offset-4"
            >
              Mission Sanitation
            </Link>{' '}
            rents portable restrooms in Solvang and the Santa Ynez Valley.
            Customers do not shop a showroom. Chat leads on the site reach the
            owner by text.{' '}
            <Link
              href="/work/junk-dogs"
              className="text-ocean underline underline-offset-4"
            >
              Junk Dogs
            </Link>{' '}
            hauls junk in the Santa Barbara area. The truck goes to the
            customer. Both businesses need Maps visibility without a fake
            storefront. We will not invent rank numbers for either company on
            this guide.
          </p>
          <div className="mt-12">
            <ComparisonTable
              caption="Storefront listing versus service-area listing"
              columns={['Setup', 'Use it when', 'Do not']}
              rows={[
                [
                  'Storefront',
                  'Customers visit the door during published hours',
                  'Hide a real shop just to chase a farther city',
                ],
                [
                  'Service area',
                  'You go to the customer and have no public counter',
                  'Show a home address customers should not visit',
                ],
                [
                  'Hybrid',
                  'A yard exists and you also travel',
                  'Claim both a fake suite and a huge radius',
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
              { href: '/work/mission-sanitation', label: 'Mission Sanitation' },
              { href: '/work/junk-dogs', label: 'Junk Dogs' },
              {
                href: '/industries/junk-removal',
                label: 'Junk removal marketing',
              },
              {
                href: '/industries/portable-restroom-rental',
                label: 'Portable restroom rental marketing',
              },
              { href: '/get-started', label: 'Get started' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
