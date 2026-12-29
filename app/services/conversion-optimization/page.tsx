import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { ClientProof } from '@/components/work/ClientProof'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/services/conversion-optimization'

export const metadata = buildMetadata({
  title: 'Conversion Optimization for Local Business',
  description:
    'Conversion optimization for local businesses. Landing pages, mobile calls to action, and tests based on real visitor behavior. Get started today.',
  path,
  image: heroes.conversionOptimization.src,
  imageWidth: heroes.conversionOptimization.width,
  imageHeight: heroes.conversionOptimization.height,
})

const faqs = [
  {
    question: 'What is conversion optimization for a local business?',
    answer:
      'It is the work of turning visits you already paid for, or already earned, into calls, forms, and booked jobs. First screen, phone path, form length, speed, and copy that names the service and the city. It is not a redesign for its own sake.',
  },
  {
    question: 'Is conversion optimization a new website?',
    answer:
      'Usually not. We work on the templates you have. If the theme cannot support a usable mobile header, we will recommend a rebuild and we will not pretend another heatmap will save it.',
  },
  {
    question: 'Can you double my conversion rate?',
    answer:
      'We will not promise a multiplier. Some pages have obvious leaks. Some pages are already decent and need traffic quality. We set a baseline from analytics and calls, then report what changed.',
  },
  {
    question: 'Do I have enough traffic to test?',
    answer:
      'Many 805 sites do not. We still fix the obvious. Statistical A/B tests need volume that often comes from ads or a busy hospitality site. We will tell you which mode you are in before we sell a testing program that cannot conclude.',
  },
  {
    question: 'Should ads pause while you work on conversion?',
    answer:
      'Not by default. If the landing page is broken, we may pause a campaign for a few days rather than keep buying clicks into a dead end. If the page is usable, we often keep spend on while we fix.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the landing URLs ads and Maps actually hit, and who answers the phone. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Phone (805) 307-7600.',
  },
]

export default function ConversionOptimizationPage() {
  return (
    <MoneyPage
      path={path}
      title="Conversion Optimization for Local Business"
      description="Conversion optimization for local businesses that get visits and miss the call."
      h1="Conversion optimization for local business websites"
      accent="optimization"
      lede="If Google Ads, Maps, and SEO send people to a page that hides the phone number, you do not have a traffic problem. You have a conversion problem."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'Conversion Optimization' },
      ]}
      image={heroes.conversionOptimization}
      answer="Conversion optimization for local businesses at Santa Barbara Marketing Co is landing-page, mobile CTA, form, and speed work so visits become calls and forms. The Local Lead Plan is $297/mo or $2,970/yr. Standalone conversion work is scoped after we see the live pages. Get started or schedule a call."
      facts={[
        { label: 'Focus', value: 'Calls, forms, booked jobs' },
        { label: 'Plan', value: '$297/mo or $2,970/yr' },
        { label: 'Office', value: 'Santa Barbara, 24/7' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Conversion optimization"
      serviceType="Conversion rate optimization"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Conversion optimization for local businesses</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Local businesses in Santa Barbara often argue about traffic while
            the landing page would lose a call even if Google handed them every
            click on State Street. The number sits in a tiny header. The form
            wants a budget and a timeline. A visitor from a hotel has two
            minutes and a thumb. They leave.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Conversion audit',
                body: 'We walk the real landing pages from ads, Maps, and organic, on a phone and a laptop. You get a prioritized list, not a 40-page heatmap souvenir.',
              },
              {
                title: 'First-screen call path',
                body: 'The offer, the city, and the next step belong in the first viewport on mobile. Sticky call buttons, readable hours, and click-to-call that actually dials.',
              },
              {
                title: 'Form and thank-you surgery',
                body: 'Fields cut to what you will actually use. Thank-you pages that fire conversions for ads. If our CRM is in play, the form has to land in a pipeline someone watches.',
              },
              {
                title: 'Speed on the URLs that get traffic',
                body: 'A conversion rate cannot be interpreted on a page that never finished painting. We chase scripts, oversized images, and layout shift on the URLs ads and Maps hit.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Shipped sites, not invented conversion rates</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            These are live client sites we built. We do not publish invented
            conversion percentages. See the{' '}
            <Link
              href="/work/donahue-inspection"
              className="text-ocean underline underline-offset-4"
            >
              Donahue Inspection project
            </Link>{' '}
            and the{' '}
            <Link
              href="/work/gizzmovest"
              className="text-ocean underline underline-offset-4"
            >
              GizzMoVest project
            </Link>
            .
          </p>
          <div className="mt-10">
            <ClientProof slugs={['donahue-inspection', 'gizzmovest']} />
          </div>
        </Reveal>
      </Section>

      <Section bg="white">
        <Reveal>
          <Heading as="h2">Conversion work versus a full redesign</Heading>
          <div className="mt-10">
            <ComparisonTable
              caption="When conversion optimization is the job"
              columns={['Need', 'Conversion optimization', 'A new website']}
              rows={[
                [
                  'Phone hidden on mobile',
                  'Fix the header, tap targets, and first screen',
                  'Only if the theme cannot hold a usable header',
                ],
                [
                  'Long form, slow page',
                  'Cut fields, compress images, track thank-you pages',
                  'Rebuild when Core Web Vitals cannot be saved',
                ],
                [
                  'No traffic yet',
                  'Still fix obvious leaks',
                  'Pair with SEO or Google Ads so there is something to convert',
                ],
              ]}
            />
          </div>
          <Heading as="h2" className="mt-12">
            Conversion optimization pricing
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            The Local Lead Plan is $297/mo or $2,970/yr and includes a marketing
            site built to take the call when that plan is the fit. Standalone
            conversion work is scoped after we look at the live pages, device
            split, and the campaigns feeding them. There is no setup fee on the
            plan. Cancel anytime with 30-day written notice. Get started or
            schedule a call.
          </p>
          <RelatedLinks
            links={[
              { href: '/services/web-design', label: 'Web design' },
              { href: '/santa-barbara-google-ads', label: 'Santa Barbara Google Ads management' },
              { href: '/services/google-ads', label: 'Google Ads management' },
              { href: '/get-started', label: 'Get started' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
