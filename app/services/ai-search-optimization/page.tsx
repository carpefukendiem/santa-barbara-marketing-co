import Link from 'next/link'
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
  title: 'AI Search Optimization for Local Businesses in SB',
  description:
    'AI website optimization and AI search work for Santa Barbara and Central Coast businesses: schema, NAP, and pages ChatGPT and Google AI Overviews can cite.',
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
    question: 'What is AI website optimization?',
    answer:
      'AI website optimization is the on-site half of this service: pages that name the business, the city, the service, and the next step in language a person and an answer engine can quote. Schema has to match that visible page.',
  },
  {
    question: 'Can you guarantee a ChatGPT citation?',
    answer:
      'No. We will not invent citations or ranking claims. We make the source easy to quote: official NAP, service pages, FAQs, and schema that match the visible page.',
  },
  {
    question: 'How is this different from traditional SEO?',
    answer:
      'Traditional SEO still matters: crawl, speed, titles, and local relevance. AI search optimization adds entity clarity, direct-answer summaries, and markup so an overview can cite the page. One does not replace the other.',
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
    question: 'Does this cover Santa Barbara and the Central Coast?',
    answer:
      'Yes. The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. City pages stay the local detail. This page is the AI search and AI website optimization service.',
  },
  {
    question: 'How do we start?',
    answer:
      'Schedule a call. Bring the website, the Google Business Profile, and the cities you serve. Phone (805) 307-7600. Email info@sbmc.io.',
  },
]

export default function AiSearchOptimizationPage() {
  return (
    <MoneyPage
      path={path}
      title="AI Search Optimization for Local Businesses in SB"
      description="AI search optimization and AI website optimization for Santa Barbara and Central Coast businesses."
      h1="AI search optimization"
      accent="AI"
      lede="Answer engines cite businesses they can identify. Schema, NAP, and a page that answers the question do more than a paragraph of generated FAQs."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'AI Search Optimization' },
      ]}
      image={heroes.aiSearchOptimization}
      answer="Santa Barbara Marketing Co offers AI search optimization and AI website optimization for Santa Barbara and Central Coast businesses: structured JSON-LD schema, entity clarity, NAP citations, and pages ChatGPT, Perplexity, and Google AI Overviews can cite. Schedule a call to scope the work."
      facts={[
        { label: 'Also called', value: 'Answer engine optimization' },
        { label: 'Core work', value: 'Schema, NAP, entities, pages' },
        { label: 'Scope', value: 'Custom, scoped on a call' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="AI search optimization"
      serviceType="AI search optimization and answer engine optimization"
      faqs={faqs}
      primaryCta={{ href: '/book-a-call', label: 'Schedule a call' }}
      secondaryCta={null}
      ctaSubline="Schedule a call and we will scope AI search optimization for your pages."
      ctaLabel="Schedule a call"
    >
      <Section bg="white">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <Heading as="h2">AI website optimization</Heading>
              <p className="mt-4 text-lg leading-relaxed text-stone">
                AI Overviews and chat tools still need sources. They prefer a
                clear name, a consistent address, hours, services, and a page
                that answers the question in the first screen. AI website
                optimization is that source work on the URLs you already own.
                We do not sell a bolt-on paragraph of generated FAQs. When an
                AI summary appeared, people clicked a regular search result on
                8% of visits, compared with 15% when no summary appeared. The{' '}
                <Link
                  href="/local-ai-search-statistics"
                  className="text-ocean underline underline-offset-4"
                >
                  local AI search statistics
                </Link>{' '}
                page lists that click study and the other sources.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-stone">
                In Santa Barbara the citation has to survive a tourist overlay
                and a resident who already knows the neighborhood. On the
                Central Coast it has to name the city, not a vague regional
                slogan. The{' '}
                <Link
                  href="/central-coast-marketing"
                  className="text-ocean underline underline-offset-4"
                >
                  Central Coast marketing
                </Link>{' '}
                page is the regional hub. City SEO pages keep the local packs.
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
                body: 'Name, address, and phone that agree. For this agency that is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101, (805) 307-7600, info@sbmc.io. Hours are 24/7.',
              },
              {
                title: 'Authoritative local content',
                body: 'Pages that name the city, the service, and the next step. Direct-answer summaries and FAQs an owner would actually say out loud.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="white">
        <Reveal>
          <Heading as="h2">How the work runs</Heading>
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                step: '01',
                title: 'Read the live sources',
                body: 'Website, Google Business Profile, and the cities you serve. We note where the name, address, hours, or services disagree.',
              },
              {
                step: '02',
                title: 'Write the answer a person would finish',
                body: 'Direct-answer summaries, FAQs, and service pages that name Santa Barbara or the city that matches the pin. No doorway clones.',
              },
              {
                step: '03',
                title: 'Mark up what the page actually says',
                body: 'JSON-LD for the business, the service, the FAQ, and one breadcrumb path. Schema that invents ratings stays off the page.',
              },
              {
                step: '04',
                title: 'Keep the sources aligned',
                body: 'When hours, offers, or cities change, the page, the listing, and the markup change together. We do not promise a citation count.',
              },
            ].map((item) => (
              <li key={item.step} className="border border-rule bg-cream p-6">
                <p className="font-mono text-sm tracking-[0.12em] text-ocean">{item.step}</p>
                <h3 className="mt-3 font-display text-2xl text-navy">{item.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-stone">{item.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Traditional SEO versus AI search optimization</Heading>
          <div className="mt-10">
            <ComparisonTable
              caption="SEO and GEO work together"
              columns={['Layer', 'Traditional SEO', 'AI search / GEO optimization']}
              rows={[
                [
                  'Goal',
                  'Rank in Maps and organic results',
                  'Be cited in AI Overviews and chat answers',
                ],
                [
                  'On-page',
                  'Titles, speed, internal links, local relevance',
                  'Direct answers, entity clarity, quotable FAQs',
                ],
                [
                  'Markup',
                  'Helpful, matching the visible page',
                  'The same markup, written so a model can identify the business',
                ],
                [
                  'Proof',
                  'Search Console and calls',
                  'No invented citation counts. We show the source we shipped.',
                ],
              ]}
            />
          </div>
          <Heading as="h2" className="mt-12">
            How AI search optimization is scoped
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Every business is different, so we scope AI search optimization on
            a call and send a written plan. Standalone AI website optimization
            is scoped after we see the live pages and the listing. Cancel
            anytime with 30-day written notice.
          </p>
          <RelatedLinks
            links={[
              { href: '/resources/ai-search-visibility-local-business', label: 'AI search visibility guide' },
              { href: '/services/seo', label: 'Organic SEO services' },
              { href: '/services/local-seo', label: 'Local SEO services' },
              { href: '/santa-barbara-seo', label: 'Santa Barbara SEO' },
              { href: '/goleta-seo', label: 'Goleta SEO company' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
