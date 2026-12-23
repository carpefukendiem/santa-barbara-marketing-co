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

const path = '/resources/schema-markup-local-business'

export const metadata = buildMetadata({
  title: 'Schema Markup for Local Business',
  description:
    'Schema markup for local business: practical JSON-LD examples for LocalBusiness, Service, and FAQPage. Feeds technical SEO and AI search optimization.',
  path,
  image: heroes.guideSchemaMarkup.src,
  imageWidth: heroes.guideSchemaMarkup.width,
  imageHeight: heroes.guideSchemaMarkup.height,
})

const faqs = [
  {
    question: 'What is schema markup for a local business?',
    answer:
      'It is JSON-LD on the page that names the business, the service, and the FAQs in a format search engines and answer engines can parse. It has to match the visible page.',
  },
  {
    question: 'Which types matter first?',
    answer:
      'LocalBusiness, Service, FAQPage, and BreadcrumbList. Organization can sit sitewide. Do not add aggregateRating or Review markup without permissioned data.',
  },
  {
    question: 'Can schema replace a good page?',
    answer:
      'No. Schema labels what is already on the page. A thin page with perfect JSON-LD is still a thin page.',
  },
  {
    question: 'Who implements this for a Santa Barbara business?',
    answer:
      'The $500 Local SEO technical optimization includes local schema and a written report. AI search optimization is the broader citation and entity work. See /services/local-seo-technical-optimization and /services/ai-search-optimization.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the live URL and the Google Business Profile. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

const localBusinessExample = `{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Santa Barbara Marketing Co",
  "url": "https://www.sbmc.io",
  "telephone": "(805) 307-7600",
  "email": "info@sbmc.io",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "10 E Yanonali St Ste 150",
    "addressLocality": "Santa Barbara",
    "addressRegion": "CA",
    "postalCode": "93101",
    "addressCountry": "US"
  }
}`

const serviceExample = `{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Local SEO technical optimization",
  "serviceType": "Technical SEO and schema markup",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Santa Barbara Marketing Co"
  },
  "areaServed": "Santa Barbara County, CA"
}`

const faqExample = `{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is schema markup for a local business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "JSON-LD that matches the visible page."
      }
    }
  ]
}`

export default function SchemaMarkupLocalBusinessPage() {
  return (
    <MoneyPage
      path={path}
      title="Schema Markup for Local Business"
      description="Practical schema markup for local business with JSON-LD examples."
      h1="Schema markup for local business"
      accent="schema"
      lede="Answer engines cite pages they can parse. Schema markup for a local business is the label. The page still has to tell the truth."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'Schema markup for local business' },
      ]}
      image={heroes.guideSchemaMarkup}
      answer="Schema markup for local business is JSON-LD that names the business, the service, and the FAQs in a format Google and AI search can parse. Start with LocalBusiness, Service, and FAQPage, and keep every field aligned with the visible page. Done-for-you schema sits in the $500 technical SEO optimization and in AI search optimization."
      facts={[
        { label: 'Core types', value: 'LocalBusiness, Service, FAQPage' },
        { label: 'Technical SEO', value: '$500 one-time' },
        { label: 'Rule', value: 'Match the visible page' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Schema markup for local business"
      serviceType="Schema markup and JSON-LD guidance"
      faqs={faqs}
      extraSchema={[
        techArticleSchema({
          headline: 'Schema markup for local business',
          description:
            'Practical JSON-LD examples for LocalBusiness, Service, and FAQPage.',
          url: absoluteUrl(path),
          datePublished: '2026-12-23',
          dateModified: '2026-12-23',
          image: absoluteUrl(heroes.guideSchemaMarkup.src),
        }),
      ]}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Three JSON-LD blocks that earn their keep</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            These examples use the official Santa Barbara Marketing Co NAP.
            A client site should use the client name, phone, and door. Schema
            that copies another business is worse than no schema.
          </p>
          <ScopeCards
            items={[
              {
                title: 'LocalBusiness',
                body: 'Name, URL, telephone, email, and address. Hours if you publish them. Do not invent a second suite.',
              },
              {
                title: 'Service',
                body: 'The offer on that URL, the service type, and the provider. One service page, one Service node.',
              },
              {
                title: 'FAQPage',
                body: 'Only questions that appear on the page. Hidden FAQ markup is a spam pattern.',
              },
              {
                title: 'BreadcrumbList',
                body: 'One normal path, such as Home, Resources, then this guide. Do not add a second category trail.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">LocalBusiness example</Heading>
          <pre className="mt-6 overflow-x-auto border border-rule bg-white p-5 text-base leading-relaxed text-ink">
            {localBusinessExample}
          </pre>
          <Heading as="h2" className="mt-12">
            Service example
          </Heading>
          <pre className="mt-6 overflow-x-auto border border-rule bg-white p-5 text-base leading-relaxed text-ink">
            {serviceExample}
          </pre>
          <Heading as="h2" className="mt-12">
            FAQPage example
          </Heading>
          <pre className="mt-6 overflow-x-auto border border-rule bg-white p-5 text-base leading-relaxed text-ink">
            {faqExample}
          </pre>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-stone">
            Done-for-you implementation lives on{' '}
            <Link
              href="/services/local-seo-technical-optimization"
              className="text-ocean underline underline-offset-4"
            >
              Local SEO technical optimization
            </Link>{' '}
            at $500, and on{' '}
            <Link
              href="/services/ai-search-optimization"
              className="text-ocean underline underline-offset-4"
            >
              AI search optimization
            </Link>
            .
          </p>
          <div className="mt-12">
            <ComparisonTable
              caption="Schema that helps versus schema that hurts"
              columns={['Markup', 'Use it when', 'Do not']}
              rows={[
                [
                  'LocalBusiness',
                  'The page shows the real NAP',
                  'Publish a fake storefront address',
                ],
                [
                  'FAQPage',
                  'The questions are visible',
                  'Mark up hidden keyword FAQs',
                ],
                [
                  'Review / aggregateRating',
                  'You have permissioned reviews',
                  'Invent stars for rich results',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              {
                href: '/services/local-seo-technical-optimization',
                label: 'Technical SEO optimization',
              },
              {
                href: '/services/ai-search-optimization',
                label: 'AI search optimization',
              },
              {
                href: '/resources/ai-search-visibility-local-business',
                label: 'AI search visibility guide',
              },
              {
                href: '/resources/local-citations-nap-consistency',
                label: 'NAP consistency',
              },
              { href: '/get-started', label: 'Get started' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
