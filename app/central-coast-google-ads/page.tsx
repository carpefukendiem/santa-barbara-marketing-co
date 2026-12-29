import Link from 'next/link'
import { ConversionPathVisual } from '@/components/graphics/ConversionPathVisual'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { ppcManagement } from '@/data/ppc-management'
import { buildMetadata } from '@/lib/seo'

const path = '/central-coast-google-ads'

export const metadata = buildMetadata({
  title: 'Central Coast Google Ads Agency and PPC Management',
  description:
    'Central Coast Google Ads and AdWords management from Santa Barbara. $150/mo plus ad spend, with a $300/mo minimum ad budget. Get started with SBMC.',
  path,
  image: heroes.centralCoastGoogleAds.src,
  imageWidth: heroes.centralCoastGoogleAds.width,
  imageHeight: heroes.centralCoastGoogleAds.height,
})

const faqs = [
  {
    question: 'Do you manage Google AdWords on the Central Coast?',
    answer:
      'Yes. AdWords is the old name. The product is Google Ads. This page is the regional hub for Central Coast Google Ads. Santa Barbara city campaigns live on /santa-barbara-google-ads. Goleta stays on /goleta-google-ads.',
  },
  {
    question: 'What does management cost?',
    answer: `White-glove management is $${ppcManagement.monthlyAmount}/mo plus ad spend paid to Google on your card. The minimum ad budget is $${ppcManagement.minAdBudgetMonthly}/mo. $500+ is recommended for competitive trades. There is no setup fee.`,
  },
  {
    question: 'Is this the same as the Central Coast marketing page?',
    answer:
      'No. /central-coast-marketing is the regional marketing hub. This page is paid search only: Google Ads across Santa Barbara County and San Luis Obispo, run from the Santa Barbara office.',
  },
  {
    question: 'Do you have an office in San Luis Obispo?',
    answer:
      'No. The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Central Coast work is run from that office. We will not invent a second suite.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the cities you actually serve and a monthly media budget you can fund. We will say if $300 is too thin for your auction.',
  },
]

export default function CentralCoastGoogleAdsPage() {
  return (
    <MoneyPage
      path={path}
      title="Central Coast Google Ads Agency and PPC Management"
      description="Central Coast Google Ads management from Santa Barbara."
      h1="Central Coast Google Ads and AdWords management"
      accent="Ads"
      lede="Google AdWords Central Coast is a regional search. The campaigns still have to respect each city's auction, pin, and weekday."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Service Areas', href: '/service-areas' },
        { label: 'Central Coast Google Ads' },
      ]}
      image={heroes.centralCoastGoogleAds}
      answer={`Santa Barbara Marketing Co manages Google Ads for Central Coast businesses from 10 E Yanonali St Ste 150, Santa Barbara. Management is $${ppcManagement.monthlyAmount}/mo plus ad spend. The minimum ad budget is $${ppcManagement.minAdBudgetMonthly}/mo, with $500+ recommended for competitive trades. Santa Barbara AdWords searches belong on /santa-barbara-google-ads.`}
      facts={[
        { label: 'Management', value: `$${ppcManagement.monthlyAmount}/mo` },
        { label: 'Minimum ads', value: `$${ppcManagement.minAdBudgetMonthly}/mo` },
        { label: 'Competitive trades', value: '$500+ recommended' },
        { label: 'Office', value: 'Santa Barbara only' },
      ]}
      serviceName="Central Coast Google Ads"
      serviceType="Google Ads and PPC management"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">A regional hub, not a swapped city name</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Santa Barbara, Goleta, the Santa Ynez Valley, Santa Maria, Lompoc,
            and San Luis Obispo do not share a customer or a cost per click.
            This page answers the Central Coast AdWords search, then sends the
            reader to the city page that matches the pin. Pair it with{' '}
            <Link href="/central-coast-marketing" className="text-ocean underline underline-offset-4">
              Central Coast marketing
            </Link>{' '}
            when the job is wider than ads.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Search campaigns by city',
                body: 'Geo, keywords, and negatives follow the towns you will actually drive to. A Santa Maria plumber should not buy Santa Barbara vacation clicks.',
              },
              {
                title: 'Tracking before scale',
                body: 'Calls and forms have to be measurable. We do not raise budget on an account that cannot tell a lead from a bounce.',
              },
              {
                title: 'You own the account',
                body: 'You pay Google on your card. We manage the account. Media is never marked up inside our $150 fee.',
              },
              {
                title: 'Landing pages that match the ad',
                body: 'Paid traffic goes to a page that loads and asks for the call. A brochure homepage wastes the click.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <Heading as="h2">The click still has to become a call</Heading>
              <p className="mt-4 text-lg leading-relaxed text-stone">
                Central Coast ads fail when the landing page cannot take the
                inquiry, or when the lead sits in an inbox. We track the path
                from the search to the full CRM before anyone raises budget.
              </p>
            </div>
            <ConversionPathVisual caption="Paid search still has to finish: the ad, a page that loads, a call or form, and a record in the full CRM." />
          </div>
          <div className="mt-12">
            <Heading as="h2">What you pay</Heading>
          </div>
          <ComparisonTable
            caption="Google Ads money, in plain terms"
            columns={['Line', 'Amount', 'Who gets paid']}
            rows={[
              [
                'Management',
                `$${ppcManagement.monthlyAmount}/mo`,
                'Santa Barbara Marketing Co, white-glove, done for you',
              ],
              [
                'Minimum ad budget',
                `$${ppcManagement.minAdBudgetMonthly}/mo`,
                'Google, on your card',
              ],
              [
                'Competitive trades',
                '$500+/mo recommended',
                'Google, when the auction needs room to learn',
              ],
            ]}
          />
          <div className="mt-12">
            <ComparisonTable
              caption="Which URL owns which ads search"
              columns={['Search intent', 'Canonical page', 'Keep separate']}
              rows={[
                [
                  'Google AdWords Central Coast',
                  'This page',
                  '/central-coast-marketing stays the regional marketing hub',
                ],
                [
                  'Santa Barbara AdWords agency / Santa Barbara Google Ads',
                  '/santa-barbara-google-ads',
                  '/goleta-google-ads stays Goleta only',
                ],
                [
                  'Google Ads management service, $150/mo',
                  '/services/google-ads',
                  'The service offer, not the regional head term',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/santa-barbara-google-ads', label: 'Santa Barbara Google Ads' },
              { href: '/central-coast-marketing', label: 'Central Coast marketing' },
              { href: '/services/google-ads', label: 'Google Ads management' },
              { href: '/goleta-google-ads', label: 'Goleta Google Ads' },
              { href: '/santa-maria-google-ads', label: 'Santa Maria Google Ads' },
              { href: '/santa-barbara-advertising-agency', label: 'Santa Barbara advertising agency' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
