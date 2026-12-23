import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { techArticleSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/utils'

const path = '/resources/local-citations-nap-consistency'

export const metadata = buildMetadata({
  title: 'NAP Consistency and Local Citations',
  description:
    'NAP consistency and local citations for local businesses: one master name, address, and phone, then listings you own. Feeds the $300 citation campaign.',
  path,
  image: heroes.guideLocalCitationsNap.src,
  imageWidth: heroes.guideLocalCitationsNap.width,
  imageHeight: heroes.guideLocalCitationsNap.height,
})

const faqs = [
  {
    question: 'What is NAP consistency?',
    answer:
      'NAP is name, address, and phone. Consistency means those three facts agree on the website, the Google Business Profile, and the directories customers actually use. A suite number that appears on one listing and vanishes on another is a NAP problem.',
  },
  {
    question: 'Do local citations still matter?',
    answer:
      'Yes, as consistency, not as a bulk directory blast. Google already knows the big data sources. The job is to stop conflicting records from confusing the listing and the customer.',
  },
  {
    question: 'What does Santa Barbara Marketing Co charge for citation work?',
    answer:
      'The Local Citation Campaign is $300 for a 3-month build, then $49/mo maintenance. You own the logins. Details live on /services/local-citation-campaign.',
  },
  {
    question: 'Should a service-area business publish a street address?',
    answer:
      'Only if customers visit that door. If they do not, hide the address on the Google Business Profile and keep the public NAP honest. See /resources/service-area-business-google-maps.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the legal name, the public phone, and any old listings you already know about. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Phone (805) 307-7600.',
  },
]

export default function LocalCitationsNapPage() {
  return (
    <MoneyPage
      path={path}
      title="NAP Consistency and Local Citations"
      description="A practical guide to NAP consistency and local citations."
      h1="NAP consistency and local citations"
      accent="NAP"
      lede="If the name, address, and phone disagree, Google and the customer both hesitate. Citations are the cleanup, not a thousand junk directories."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'NAP consistency and local citations' },
      ]}
      image={heroes.guideLocalCitationsNap}
      answer="NAP consistency means the business name, address, and phone match everywhere a customer or Google can check. Local citations are those listings. Santa Barbara Marketing Co locks one master record, then builds citations you own. The done-for-you campaign is $300 for 3 months, then $49/mo maintenance."
      facts={[
        { label: 'NAP', value: 'Name, address, phone' },
        { label: 'Build', value: '$300 for 3 months' },
        { label: 'Maintenance', value: '$49/mo' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Local citations and NAP consistency"
      serviceType="Local citation and NAP consistency guidance"
      faqs={faqs}
      extraSchema={[
        techArticleSchema({
          headline: 'NAP consistency and local citations',
          description:
            'Practical guide to NAP consistency and local citations for local businesses.',
          url: absoluteUrl(path),
          datePublished: '2026-12-23',
          dateModified: '2026-12-23',
          image: absoluteUrl(heroes.guideLocalCitationsNap.src),
        }),
      ]}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Lock one master record first</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Write the public name, the door or the service-area rule, the
            tracking phone if you use one, and the hours. That master record
            is what every citation should copy. Our agency NAP is Santa
            Barbara Marketing Co, 10 E Yanonali St Ste 150, Santa Barbara, CA
            93101, (805) 307-7600, info@sbmc.io. Client citations use the
            client door, not ours.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Name',
                body: 'Use the name on the door and the Google Business Profile. Do not stuff keywords into the legal name.',
              },
              {
                title: 'Address',
                body: 'Suite, spelling, and ZIP have to match. A service-area business should not invent a storefront.',
              },
              {
                title: 'Phone',
                body: 'One primary number. Call tracking is fine if the profile and the site agree on what the customer should dial.',
              },
              {
                title: 'Hours and website',
                body: 'Hours that disagree with the door create the same distrust as a wrong phone. The website URL should open a page that matches the listing.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">A practical citation cleanup</Heading>
          <ol className="mt-6 max-w-3xl list-decimal space-y-3 pl-6 text-lg leading-relaxed text-stone">
            <li>Export or list every profile you already have.</li>
            <li>Mark duplicates, old phones, and moved suites.</li>
            <li>Correct the Google Business Profile first.</li>
            <li>Fix Apple, Bing, Yelp, and the niche sites your customers use.</li>
            <li>Skip directories that exist only to sell a bulk package.</li>
            <li>Keep the logins in the business owner name.</li>
          </ol>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone">
            The done-for-you version of this work is the{' '}
            <Link
              href="/services/local-citation-campaign"
              className="text-ocean underline underline-offset-4"
            >
              Local Citation Campaign
            </Link>
            : $300 for the 3-month build, then $49/mo maintenance.
          </p>
          <div className="mt-12">
            <ComparisonTable
              caption="Citation work that helps versus noise"
              columns={['Action', 'Do this', 'Skip this']}
              rows={[
                [
                  'Master NAP',
                  'One written record the whole team uses',
                  'A different phone on every vendor form',
                ],
                [
                  'Directories',
                  'Profiles customers and Google already trust',
                  'A thousand auto-submitted junk sites',
                ],
                [
                  'Ownership',
                  'Logins in the business name',
                  'A vendor who holds the listings hostage',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              {
                href: '/services/local-citation-campaign',
                label: 'Local Citation Campaign',
              },
              {
                href: '/resources/service-area-business-google-maps',
                label: 'Service area Google Maps',
              },
              {
                href: '/resources/schema-markup-local-business',
                label: 'Schema markup for local business',
              },
              { href: '/santa-barbara-google-maps-seo', label: 'Google Maps SEO' },
              { href: '/get-started', label: 'Get started' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
