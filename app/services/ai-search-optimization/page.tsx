import { SchemaStackVisual } from '@/components/graphics/SchemaStackVisual'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/services/ai-search-optimization'

export const metadata = buildMetadata({
  title: 'AI Search Optimization for Local Business',
  description:
    'AI search optimization and answer engine work for local businesses: JSON-LD schema, entity clarity, NAP citations, and pages ChatGPT and Google AI Overviews can cite.',
  path,
  image: heroes.aiSearchOptimization.src,
  imageWidth: heroes.aiSearchOptimization.width,
  imageHeight: heroes.aiSearchOptimization.height,
})

const faqs = [
  {
    question: 'What is AI search optimization for a local business?',
    answer:
      'It is the work of making the business unmistakable to ChatGPT, Perplexity, and Google AI Overviews: consistent NAP, clear entities, JSON-LD schema, and pages that answer the question without filler. It sits on top of SEO. It is not a separate spam channel.',
  },
  {
    question: 'Can you guarantee a ChatGPT citation?',
    answer:
      'No. We will not invent citations or ranking claims. We make the source easy to quote: official NAP, service pages, FAQs, and schema that match the visible page.',
  },
  {
    question: 'How is this different from the AI visibility article?',
    answer:
      '/resources/ai-search-visibility-local-business is the guide. This page is the commercial service: we do the schema, entity, citation, and content work for you.',
  },
  {
    question: 'Do you use a separate AI content mill?',
    answer:
      'No. We write pages a person would finish, then mark them up. Generated doorway pages are how local SERPs filled with sludge. We will not add to that pile.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the website, the Google Business Profile, and the cities you serve. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function AiSearchOptimizationPage() {
  return (
    <MoneyPage
      path={path}
      title="AI Search Optimization for Local Business"
      description="AI search optimization for local businesses that need to be cited, not just ranked."
      h1="AI search optimization for local businesses"
      accent="AI"
      lede="Answer engines cite businesses they can identify. Schema, NAP, and a page that answers the question do more than a paragraph of generated FAQs."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'AI Search Optimization' },
      ]}
      image={heroes.aiSearchOptimization}
      answer="Santa Barbara Marketing Co offers AI search optimization for local businesses: structured JSON-LD schema, entity clarity, NAP citations, and authoritative local content so ChatGPT, Perplexity, and Google AI Overviews can cite the business. The how-to guide stays on /resources/ai-search-visibility-local-business. This page is the done-for-you service."
      facts={[
        { label: 'Also called', value: 'Answer engine optimization' },
        { label: 'Core work', value: 'Schema, NAP, entities, pages' },
        { label: 'Plan', value: 'Scoped with SEO and the site' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="AI search optimization"
      serviceType="AI search optimization and answer engine optimization"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <Heading as="h2">Make the business easy to cite</Heading>
              <p className="mt-4 text-lg leading-relaxed text-stone">
                AI Overviews and chat tools still need sources. They prefer a
                clear name, a consistent address, hours, services, and a page
                that answers the question in the first screen. We build that
                source. We do not sell a bolt-on paragraph of generated FAQs.
              </p>
            </div>
            <SchemaStackVisual caption="The markup stack we ship on money pages: business identity, service, FAQ, and a single breadcrumb path." />
          </div>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">What the service includes</Heading>
          <ScopeCards
            items={[
              {
                title: 'JSON-LD schema',
                body: 'LocalBusiness or ProfessionalService, Service, FAQPage, and BreadcrumbList that match the visible page. No fake ratings.',
              },
              {
                title: 'Entity clarity',
                body: 'One official name, one founder, one service list. Alternate names only when they are real.',
              },
              {
                title: 'NAP citations',
                body: 'Name, address, and phone that agree. For this agency that is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101, (805) 307-7600, info@sbmc.io.',
              },
              {
                title: 'Authoritative local content',
                body: 'Pages that name the city, the service, and the next step. Direct-answer summaries and FAQs an owner would actually say out loud.',
              },
            ]}
          />
          <div className="mt-12">
            <ComparisonTable
              caption="Guide versus service"
              columns={['Need', 'Go here', 'Why']}
              rows={[
                [
                  'Understand AI visibility',
                  '/resources/ai-search-visibility-local-business',
                  'Informational guide for owners',
                ],
                [
                  'Hire the work done',
                  'This page',
                  'Commercial AI search optimization service',
                ],
                [
                  'Broader organic SEO',
                  '/services/seo',
                  'Technical and content SEO, linked from this offer',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/resources/ai-search-visibility-local-business', label: 'AI search visibility guide' },
              { href: '/services', label: 'All services' },
              { href: '/services/seo', label: 'Organic SEO services' },
              { href: '/services/local-seo', label: 'Local SEO services' },
              { href: '/santa-barbara-seo', label: 'Santa Barbara SEO' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
