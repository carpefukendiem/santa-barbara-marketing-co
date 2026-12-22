import Link from 'next/link'
import { BrowserMock } from '@/components/case-studies/BrowserMock'
import { PhoneMock } from '@/components/case-studies/PhoneMock'
import { DualCta } from '@/components/pages/DualCta'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { CtaBand } from '@/components/sections/CtaBand'
import { AnswerFirst } from '@/components/seo/AnswerFirst'
import { JsonLd } from '@/components/seo/JsonLd'
import { FAQAccordion } from '@/components/ui/Accordion'
import { Heading } from '@/components/ui/Heading'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema'
import { pageBusinessSchema } from '@/lib/pageNap'
import { buildMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/utils'

const path = '/work/gizzmovest'

export const metadata = buildMetadata({
  title: 'GizzMoVest Case Study',
  description:
    'GizzMoVest LLC in Goleta: custom Next.js and Cloudflare site, ecommerce and B2B inquiry flow, local SEO, schema, speed, and full CRM. Scope only, no invented metrics.',
  path,
  image: heroes.workGizzmovest.src,
  imageWidth: heroes.workGizzmovest.width,
  imageHeight: heroes.workGizzmovest.height,
})

const faqs = [
  {
    question: 'What does GizzMoVest make?',
    answer:
      'GizzMoVest LLC in Goleta designs and manufactures molded protective cases, covers, and holsters in the USA. The site also presents a handmade burlap wine carrier that holds three bottles, with a logo heat branded on the outside, for wineries and hospitality gifting.',
  },
  {
    question: 'What did Santa Barbara Marketing Co build?',
    answer:
      'A custom Next.js site on Cloudflare, including migration, ecommerce and B2B inquiry flow, technical and local SEO, schema markup, speed optimization, and full CRM integration. This page lists that scope only.',
  },
  {
    question: 'Where is the shop?',
    answer:
      'GizzMoVest LLC, 6483 Calle Real, Suite E, Goleta, CA 93117. Phone (805) 617-3616. Hours published on the client site are Monday to Friday, 9:00 AM to 5:00 PM.',
  },
  {
    question: 'Do you publish traffic or revenue results?',
    answer:
      'Not on this page. We do not have approved, verified figures to show, so we do not invent them.',
  },
]

export default function GizzMoVestCaseStudyPage() {
  const url = absoluteUrl(path)
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path,
            name: 'GizzMoVest Case Study',
            description:
              'Flagship case study for the GizzMoVest website and local search work.',
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/work' },
            { name: 'GizzMoVest', path },
          ]),
          pageBusinessSchema({
            url,
            description:
              'Santa Barbara Marketing Co case study for GizzMoVest LLC.',
          }),
          faqPageSchema(faqs),
          {
            '@context': 'https://schema.org',
            '@type': ['Organization', 'LocalBusiness'],
            name: 'GizzMoVest LLC',
            url: 'https://gizzmovest.com',
            telephone: '(805) 617-3616',
            address: {
              '@type': 'PostalAddress',
              streetAddress: '6483 Calle Real, Suite E',
              addressLocality: 'Goleta',
              addressRegion: 'CA',
              postalCode: '93117',
              addressCountry: 'US',
            },
            image: absoluteUrl('/images/work/gizzmovest/desktop.webp'),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: 'GizzMoVest website and local search',
            about:
              'Custom Next.js and Cloudflare site, ecommerce and B2B inquiry flow, SEO, schema, speed, and CRM.',
            url,
            creator: { '@id': absoluteUrl('/#organization') },
          },
        ]}
      />
      <PageHero
        variant="photo"
        title="GizzMoVest case study"
        accent="GizzMoVest"
        subhead="Custom Next.js on Cloudflare, ecommerce and B2B inquiry, local SEO, schema, speed, and a full CRM. Scope only."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Work', href: '/work' },
          { label: 'GizzMoVest' },
        ]}
        image={heroes.workGizzmovest}
        proof
        primaryCta={{ href: '/get-started', label: 'Get started' }}
        secondaryCta={{ href: '/book-a-call', label: 'Schedule a call' }}
      />
      <AnswerFirst
        answer="GizzMoVest LLC is a Goleta manufacturer of molded cases, covers, and holsters, and it also offers a custom-logo wine carrier for wineries and hospitality gifting. Santa Barbara Marketing Co built and migrated the site to Next.js on Cloudflare, with ecommerce, B2B inquiry, technical and local SEO, schema, speed work, and full CRM integration. No traffic or revenue figures are claimed here."
        facts={[
          { label: 'Client', value: 'GizzMoVest LLC' },
          { label: 'City', value: 'Goleta, CA' },
          { label: 'Live site', value: 'gizzmovest.com' },
          { label: 'Stack', value: 'Next.js on Cloudflare' },
        ]}
      />

      <Section bg="white">
        <Reveal>
          <Heading as="h2">The live site</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Screenshots from gizzmovest.com. The homepage leads with made-in-USA
            molded cases and a path to shop or build a custom case. The same
            site carries the wine-carrier offer for logo gifts.
          </p>
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.6fr)]">
            <BrowserMock
              src="/images/work/gizzmovest/desktop.webp"
              alt="Homepage of gizzmovest.com on a desktop browser, above the fold."
              width={1440}
              height={900}
              url="gizzmovest.com"
              caption="Homepage of gizzmovest.com, above the fold."
              sizes="(min-width: 1024px) 720px, 100vw"
            />
            <PhoneMock
              src="/images/work/gizzmovest/mobile.webp"
              alt="Homepage of gizzmovest.com on a phone, above the fold."
              width={780}
              height={1688}
              caption="Homepage of gizzmovest.com on a phone."
            />
          </div>
          <p className="mt-6">
            <a
              href="https://gizzmovest.com"
              target="_blank"
              rel="noopener"
              className="text-lg font-medium text-ocean underline underline-offset-4"
            >
              Visit gizzmovest.com
            </a>
          </p>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">A to Z scope</Heading>
          <ComparisonTable
            caption="What was in the engagement"
            columns={['Workstream', 'What we did', 'What we do not claim']}
            rows={[
              [
                'Site build and migration',
                'Custom Next.js storefront on Cloudflare, replacing the prior site.',
                'No invented launch-week traffic.',
              ],
              [
                'Ecommerce and B2B inquiry',
                'Retail paths for cases plus inquiry flow for custom and logo work.',
                'No invented order volume.',
              ],
              [
                'Technical and local SEO',
                'Indexable pages, local entity facts, and Goleta context.',
                'No ranking guarantee.',
              ],
              [
                'Schema, speed, CRM',
                'Structured data, performance work, and full CRM follow-up.',
                'No ROI percentage.',
              ],
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="white">
        <Reveal>
          <Heading as="h2">Client facts we can stand behind</Heading>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            <li className="border border-rule p-5 text-lg text-ink">
              GizzMoVest LLC, 6483 Calle Real, Suite E, Goleta, CA 93117
            </li>
            <li className="border border-rule p-5 text-lg text-ink">
              Phone (805) 617-3616
            </li>
            <li className="border border-rule p-5 text-lg text-ink">
              Products: molded cases, covers, holsters, custom work, logo wine carrier
            </li>
            <li className="border border-rule p-5 text-lg text-ink">
              Agency office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101
            </li>
          </ul>
          <p className="mt-8 text-lg leading-relaxed text-stone">
            Related:{' '}
            <Link href="/santa-barbara-ecommerce-web-design" className="text-ocean underline underline-offset-4">
              Santa Barbara ecommerce web design
            </Link>
            {', '}
            <Link href="/walk-in-websites" className="text-ocean underline underline-offset-4">
              Walk-In Websites
            </Link>
            {', '}
            <Link href="/work" className="text-ocean underline underline-offset-4">
              all work
            </Link>
            .
          </p>
          <div className="mt-8">
            <DualCta />
          </div>
        </Reveal>
      </Section>

      <Section bg="cream">
        <Reveal>
          <Heading as="h2">Questions</Heading>
          <FAQAccordion className="mt-8" items={faqs} />
        </Reveal>
      </Section>

      <CtaBand
        heading="Need a maker site that can sell and quote?"
        subline="Get started, or schedule a call. We will scope the catalog, the inquiry path, and the CRM before anyone talks colors."
        ctaLabel="Get started"
        ctaHref="/get-started"
      />
    </>
  )
}
