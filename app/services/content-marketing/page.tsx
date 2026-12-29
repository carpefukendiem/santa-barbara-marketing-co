import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/services/content-marketing'

export const metadata = buildMetadata({
  title: 'Content Marketing Santa Barbara: SEO Content Writing',
  description:
    'Content marketing in Santa Barbara: SEO content writing, website copywriting, service and city topic clusters, and AI search ready pages. Done for you.',
  path,
  image: heroes.contentMarketing.src,
  imageWidth: heroes.contentMarketing.width,
  imageHeight: heroes.contentMarketing.height,
})

const faqs = [
  {
    question: 'What does content marketing in Santa Barbara include?',
    answer:
      'SEO content writing, website copywriting, service and city topic clusters, and conversion-focused landing pages. We write pages a person would finish, then mark them up so search and AI tools can cite them.',
  },
  {
    question: 'Is this SEO content writing or blog filler?',
    answer:
      'It is SEO content writing tied to the searches you can win. Thin city clones and generated doorway posts stay unpublished. Each page has a job: rank, answer, or convert.',
  },
  {
    question: 'Do you write the website copy too?',
    answer:
      'Yes. Website copywriting is part of the work when the current pages do not say what you do, where you work, or what the visitor should do next.',
  },
  {
    question: 'How does this relate to AI search optimization?',
    answer:
      'Content marketing writes the pages. /services/ai-search-optimization covers schema, entity clarity, and citation work so those pages can be quoted. Most local businesses need both.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the current site, the services you want more of, and the cities you serve. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Phone (805) 307-7600.',
  },
]

export default function ContentMarketingPage() {
  return (
    <MoneyPage
      path={path}
      title="Content Marketing Santa Barbara: SEO Content Writing"
      description="White-glove SEO content writing and website copywriting for Santa Barbara businesses."
      h1="Content marketing in Santa Barbara for local search"
      accent="marketing"
      lede="Local search still rewards pages that answer the job. Content marketing here is SEO content writing, website copywriting, and topic clusters a Santa Barbara buyer can actually use."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'Content Marketing' },
      ]}
      image={heroes.contentMarketing}
      answer="Santa Barbara Marketing Co offers content marketing in Santa Barbara as white-glove SEO content writing, website copywriting, service and city topic clusters, and conversion-focused landing pages. The work is done for you. Pages are written for people first, then structured so Google and AI search tools can cite them. We do not publish thin doorway copy or invent client results."
      facts={[
        { label: 'Work', value: 'SEO copy and topic clusters' },
        { label: 'Delivery', value: 'White-glove, done for you' },
        { label: 'Plan', value: 'Scoped with SEO and the site' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Content marketing"
      serviceType="SEO content writing and website copywriting"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Pages that can rank, answer, and convert</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Content marketing Santa Barbara fails when the site is a brochure
            with no service pages, or a blog that never names the city. We
            write the pages that match how people search, then connect them to{' '}
            <Link
              href="/santa-barbara-seo"
              className="text-ocean underline underline-offset-4"
            >
              Santa Barbara SEO
            </Link>{' '}
            and{' '}
            <Link
              href="/services/ai-search-optimization"
              className="text-ocean underline underline-offset-4"
            >
              AI search optimization
            </Link>
            .
          </p>
          <ScopeCards
            items={[
              {
                title: 'SEO content writing',
                body: 'Service pages, supporting guides, and FAQs that use the words customers type, without stuffing a city name into every sentence.',
              },
              {
                title: 'Website copywriting',
                body: 'Headlines, proof, and next steps a visitor can finish on a phone. The copy has to match the listing and the offer.',
              },
              {
                title: 'Service and city topic clusters',
                body: 'A hub page, the services under it, and the cities you actually serve. Thin clones with a swapped place name stay unpublished.',
              },
              {
                title: 'AI-search-ready copy',
                body: 'Direct answers, clear entities, and FAQs a model can quote. Schema lives with the AI search service. The writing starts here.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">What we write, and what we will not publish</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Conversion-focused landing pages sit next to the organic work. A
            page that ranks and then hides the phone is unfinished. See{' '}
            <Link href="/services" className="text-ocean underline underline-offset-4">
              all services
            </Link>{' '}
            for the rest of the system.
          </p>
          <div className="mt-12">
            <ComparisonTable
              caption="Content marketing versus nearby URLs"
              columns={['Need', 'Canonical page', 'Keep separate']}
              rows={[
                [
                  'Content marketing Santa Barbara / SEO content writing',
                  'This page',
                  'The commercial writing service',
                ],
                [
                  'Santa Barbara SEO agency',
                  '/santa-barbara-seo',
                  'City SEO pillar, not a copywriting page',
                ],
                [
                  'AI search optimization',
                  '/services/ai-search-optimization',
                  'Schema, entities, and citation work',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/services', label: 'All services' },
              { href: '/santa-barbara-seo', label: 'Santa Barbara SEO' },
              {
                href: '/services/ai-search-optimization',
                label: 'AI search optimization',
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
