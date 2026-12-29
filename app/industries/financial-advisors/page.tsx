import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/industries/financial-advisors'

export const metadata = buildMetadata({
  title: 'Financial Advisor Marketing and RIA Marketing in SB',
  description:
    'Financial advisor marketing and RIA marketing in Santa Barbara: authority-first web design, structured schema, AI search visibility, and compliant local SEO.',
  path,
  image: heroes.industriesFinancialAdvisors.src,
  imageWidth: heroes.industriesFinancialAdvisors.width,
  imageHeight: heroes.industriesFinancialAdvisors.height,
})

const faqs = [
  {
    question: 'What does financial advisor marketing cover?',
    answer:
      'Authority-first web design, structured schema, AI-search visibility, and compliant local SEO for RIAs and wealth advisors in Santa Barbara and Montecito.',
  },
  {
    question: 'Do you write investment advice or performance claims?',
    answer:
      'No. We write marketing pages the firm can approve. We do not invent AUM, returns, testimonials, or client stories. Compliance review stays with the advisor.',
  },
  {
    question: 'How is this different from professional services marketing?',
    answer:
      '/industries/professional-services is the broader firm page. This page is financial advisor SEO and RIA marketing.',
  },
  {
    question: 'Does local SEO still matter for an RIA?',
    answer:
      'Yes. Santa Barbara and Montecito searches still use Maps, reviews, bios, and a real office story. We will not stuff a business name or invent a downtown pin.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the current site, ADV or disclosure pages you already publish, and who approves copy. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function FinancialAdvisorsIndustryPage() {
  return (
    <MoneyPage
      path={path}
      title="Financial Advisor Marketing and RIA Marketing in SB"
      description="Financial advisor marketing for authority sites, schema, and compliant local SEO."
      h1="Financial advisor marketing for Santa Barbara firms"
      accent="marketing"
      lede="A prospect comparing wealth advisors reads the firm before they book. The site has to look like the practice, not a lead mill."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Financial Advisors' },
      ]}
      image={heroes.industriesFinancialAdvisors}
      answer="Financial advisor marketing at Santa Barbara Marketing Co is authority-first web design, structured schema, AI-search visibility, and compliant local SEO for RIAs and wealth advisors in Santa Barbara and Montecito. We do not invent performance, AUM, or testimonials. Broader firm marketing stays on /industries/professional-services. This page is the RIA and advisor offer."
      facts={[
        { label: 'Markets', value: 'Santa Barbara and Montecito' },
        { label: 'Site', value: 'Authority-first design' },
        { label: 'Search', value: 'Schema and local SEO' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Financial advisor marketing"
      serviceType="Financial advisor SEO and RIA marketing"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Trust is the conversion</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Financial advisor SEO fails when the site hides the advisors, the
            schema disagrees with the page, or the copy overclaims. Broader
            firm work lives on{' '}
            <Link
              href="/industries/professional-services"
              className="text-ocean underline underline-offset-4"
            >
              professional services marketing
            </Link>
            . Montecito search is covered on{' '}
            <Link
              href="/montecito-seo"
              className="text-ocean underline underline-offset-4"
            >
              Montecito SEO
            </Link>
            .
          </p>
          <ScopeCards
            items={[
              {
                title: 'Authority-first web design',
                body: 'Bios, process, disclosures, and a consult path a serious prospect can finish. No stock handshake theater.',
              },
              {
                title: 'Structured schema',
                body: 'Organization, people, and FAQ markup that matches the visible page. See /resources/schema-markup-local-business.',
              },
              {
                title: 'AI-search visibility',
                body: 'Clear entities and pages a model can cite. The commercial service is /services/ai-search-optimization.',
              },
              {
                title: 'Compliant local SEO',
                body: 'Santa Barbara and Montecito signals, NAP consistency, and copy the firm can approve. We do not invent reviews.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">What RIA marketing should and should not do</Heading>
          <div className="mt-12">
            <ComparisonTable
              caption="Financial advisor marketing scope"
              columns={['Job', 'What we build', 'What we will not claim']}
              rows={[
                [
                  'Website',
                  'Authority pages, bios, consult path',
                  'Invented AUM or returns',
                ],
                [
                  'Schema and AI search',
                  'Markup and pages that match the firm',
                  'A guaranteed ChatGPT citation',
                ],
                [
                  'Local SEO',
                  'NAP, Maps, and city relevance',
                  'A stuffed business name',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              {
                href: '/industries/professional-services',
                label: 'Professional services',
              },
              { href: '/montecito-digital-marketing', label: 'Montecito marketing' },
              {
                href: '/services/ai-search-optimization',
                label: 'AI search optimization',
              },
              {
                href: '/resources/schema-markup-local-business',
                label: 'Schema markup guide',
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
