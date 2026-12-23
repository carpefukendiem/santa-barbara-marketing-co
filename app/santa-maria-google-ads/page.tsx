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

const path = '/santa-maria-google-ads'

export const metadata = buildMetadata({
  title: 'Santa Maria Google Ads',
  description:
    'Santa Maria Google Ads and PPC management. $150/mo plus ad spend, with full CRM call and lead tracking. Broadway, Orcutt, and Betteravia campaigns.',
  path,
  image: heroes.santaMariaGoogleAds.src,
  imageWidth: heroes.santaMariaGoogleAds.width,
  imageHeight: heroes.santaMariaGoogleAds.height,
})

const faqs = [
  {
    question: 'Do you manage Santa Maria Google Ads?',
    answer:
      'Yes. This page is Santa Maria PPC: Google Ads for businesses that sell in Santa Maria, Orcutt, and the nearby valley. Management is $150/mo plus ad spend paid to Google. Calls and leads land in the full CRM.',
  },
  {
    question: 'Is this the same as Santa Maria SEO?',
    answer:
      'No. /santa-maria-seo is organic and Map Pack work. This page is paid search. /santa-maria-digital-marketing is the city hub. /santa-maria-web-design is the website page.',
  },
  {
    question: 'What does management cost?',
    answer: `White-glove management is $${ppcManagement.monthlyAmount}/mo plus ad spend on your card. The minimum ad budget is $${ppcManagement.minAdBudgetMonthly}/mo. $500+ is recommended for competitive trades. There is no setup fee.`,
  },
  {
    question: 'Do you have an office in Santa Maria?',
    answer:
      'No. The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Santa Maria campaigns are run from that office. We will not invent a second suite.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the ZIP codes you actually serve and a monthly media budget you can fund. Regional campaigns also live on /central-coast-google-ads.',
  },
]

export default function SantaMariaGoogleAdsPage() {
  return (
    <MoneyPage
      path={path}
      title="Santa Maria Google Ads"
      description="Santa Maria Google Ads and PPC management from Santa Barbara."
      h1="Santa Maria Google Ads and PPC"
      accent="Ads"
      lede="Santa Maria PPC is a north county auction. Broadway, Orcutt, and Betteravia do not share a click cost with downtown Santa Barbara, and the campaign should not pretend they do."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Service Areas', href: '/service-areas' },
        { label: 'Santa Maria Google Ads' },
      ]}
      image={heroes.santaMariaGoogleAds}
      answer={`Santa Barbara Marketing Co manages Santa Maria Google Ads for local businesses from 10 E Yanonali St Ste 150, Santa Barbara. Management is $${ppcManagement.monthlyAmount}/mo plus ad spend. Call and lead tracking land in the full CRM. Santa Maria SEO stays on /santa-maria-seo. Regional AdWords searches belong on /central-coast-google-ads.`}
      facts={[
        { label: 'Management', value: `$${ppcManagement.monthlyAmount}/mo` },
        { label: 'Minimum ads', value: `$${ppcManagement.minAdBudgetMonthly}/mo` },
        { label: 'Tracking', value: 'Full CRM calls and leads' },
        { label: 'Office', value: 'Santa Barbara only' },
      ]}
      serviceName="Santa Maria Google Ads"
      serviceType="Google Ads and PPC management"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">A Santa Maria campaign, not a swapped city name</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Someone searching plumber Santa Maria or dentist Orcutt wants a
            north county result. A campaign that buys Santa Barbara vacation
            clicks wastes the budget. We set geo, keywords, and negatives
            around the streets you will actually drive. Pair this page with{' '}
            <Link
              href="/santa-maria-digital-marketing"
              className="text-ocean underline underline-offset-4"
            >
              Santa Maria digital marketing
            </Link>{' '}
            when the job is wider than ads.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Geo that matches the drive',
                body: 'Santa Maria, Orcutt, and the towns you serve. We exclude clicks you cannot fulfill.',
              },
              {
                title: 'Full CRM call and lead tracking',
                body: 'Calls and forms have to be measurable. We do not raise budget on an account that cannot tell a lead from a bounce.',
              },
              {
                title: 'You own the account',
                body: 'You pay Google on your card. We manage the account. Media is never marked up inside the $150 fee.',
              },
              {
                title: 'Landing pages that name Santa Maria',
                body: 'Paid traffic goes to a page that loads, says Santa Maria or Orcutt, and asks for the call.',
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
                Santa Maria ads fail when the landing page cannot take the
                inquiry, or when the lead sits in an inbox. We track the path
                from the search to the full CRM before anyone raises budget.
              </p>
            </div>
            <ConversionPathVisual caption="Paid search still has to finish: the ad, a page that loads, a call or form, and a record in the full CRM." />
          </div>
          <div className="mt-12">
            <ComparisonTable
              caption="Which URL owns which Santa Maria search"
              columns={['Search intent', 'Canonical page', 'Keep separate']}
              rows={[
                [
                  'Santa Maria Google Ads / Santa Maria PPC',
                  'This page',
                  '/central-coast-google-ads stays the regional ads hub',
                ],
                [
                  'Santa Maria SEO',
                  '/santa-maria-seo',
                  'Organic and Map Pack, not paid search',
                ],
                [
                  'Santa Maria web design',
                  '/santa-maria-web-design',
                  'The website page that ads should land on',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              {
                href: '/santa-maria-digital-marketing',
                label: 'Santa Maria digital marketing',
              },
              { href: '/santa-maria-seo', label: 'Santa Maria SEO' },
              { href: '/santa-maria-web-design', label: 'Santa Maria web design' },
              { href: '/central-coast-google-ads', label: 'Central Coast Google Ads' },
              { href: '/services/google-ads', label: 'Google Ads management' },
              { href: '/get-started', label: 'Get started' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
