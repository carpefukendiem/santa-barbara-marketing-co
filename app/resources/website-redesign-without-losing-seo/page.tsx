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

const path = '/resources/website-redesign-without-losing-seo'

export const metadata = buildMetadata({
  title: 'Redesign Website Without Losing SEO',
  description:
    'How to redesign a website without losing SEO: a migration checklist, 301 redirects, and URL mapping, with notes from the GizzMoVest Next.js migration.',
  path,
  image: heroes.guideWebsiteRedesignSeo.src,
  imageWidth: heroes.guideWebsiteRedesignSeo.width,
  imageHeight: heroes.guideWebsiteRedesignSeo.height,
})

const faqs = [
  {
    question: 'Can you redesign a website without losing SEO?',
    answer:
      'Yes, if you keep the URLs that already earn traffic, 301 anything that must move, and ship a faster page that still matches the search. A redesign that throws away URLs throws away rankings.',
  },
  {
    question: 'What is a 301 redirect?',
    answer:
      'A permanent move from an old URL to the best live URL. Google and bookmarks follow it. A 404 on a page that used to rank is how redesigns lose traffic.',
  },
  {
    question: 'Do you have a migration example?',
    answer:
      'Yes. GizzMoVest in Goleta moved to a custom Next.js site, including migration, ecommerce and B2B inquiry flow, technical and local SEO, schema, and speed work. See /work/gizzmovest. We do not invent traffic results.',
  },
  {
    question: 'Should every old URL stay exactly the same?',
    answer:
      'Keep the URLs that already rank when you can. If a path must change, 301 it to the closest live page. Do not send every old URL to the homepage.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the current sitemap, Search Console pages, and any URLs you already know are changing. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function WebsiteRedesignSeoPage() {
  return (
    <MoneyPage
      path={path}
      title="Redesign Website Without Losing SEO"
      description="Step-by-step website redesign and 301 redirect checklist."
      h1="Redesign a website without losing SEO"
      accent="SEO"
      lede="A prettier site that 404s the pages Google already ranked is not a redesign. It is a reset. Keep the URLs, map the moves, and ship the speed."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'Redesign a website without losing SEO' },
      ]}
      image={heroes.guideWebsiteRedesignSeo}
      answer="To redesign a website without losing SEO, inventory the URLs that already earn clicks, keep those paths when you can, 301 every URL that must change, and launch a faster page with the same titles, NAP, and internal links. GizzMoVest is a Next.js migration example. We do not invent traffic results."
      facts={[
        { label: 'Keep', value: 'URLs that already rank' },
        { label: 'Move', value: '301 to the best live page' },
        { label: 'Example', value: 'GizzMoVest Next.js migration' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Website redesign without losing SEO"
      serviceType="Website redesign and SEO migration guidance"
      faqs={faqs}
      extraSchema={[
        techArticleSchema({
          headline: 'Redesign a website without losing SEO',
          description:
            'Migration and 301 redirect checklist for a website redesign.',
          url: absoluteUrl(path),
          datePublished: '2026-12-23',
          dateModified: '2026-12-23',
          image: absoluteUrl(heroes.guideWebsiteRedesignSeo.src),
        }),
      ]}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">The migration checklist</Heading>
          <ol className="mt-6 max-w-3xl list-decimal space-y-3 pl-6 text-lg leading-relaxed text-stone">
            <li>Export the current sitemap and the Search Console page list.</li>
            <li>Mark URLs that already earn clicks, calls, or links.</li>
            <li>Keep those paths on the new site when the content still exists.</li>
            <li>Write a 301 map for every URL that must change.</li>
            <li>Point each old URL at the closest live page, not the homepage by default.</li>
            <li>Keep titles, H1s, NAP, and internal links aligned with the offer.</li>
            <li>Launch, crawl the old URLs, and fix any leftover 404s.</li>
            <li>Watch Search Console for coverage drops in the first weeks.</li>
          </ol>
          <ScopeCards
            items={[
              {
                title: 'Inventory before design',
                body: 'If you design first and map URLs later, the pretty sitemap will not match the URLs Google already knows.',
              },
              {
                title: '301s are part of launch',
                body: 'Redirects are not a week-two cleanup. They ship with the new site.',
              },
              {
                title: 'Speed is an SEO input',
                body: 'A Next.js rebuild should improve Core Web Vitals, not add a heavier template. See /resources/website-speed-core-web-vitals.',
              },
              {
                title: 'Schema and NAP survive the move',
                body: 'LocalBusiness JSON-LD and the public phone have to match the new pages. See /resources/schema-markup-local-business.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">GizzMoVest: a Next.js migration with the SEO work included</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            GizzMoVest LLC in Goleta designs and manufactures molded protective
            cases. Santa Barbara Marketing Co built a custom Next.js site,
            including migration, ecommerce and B2B inquiry flow, technical and
            local SEO, schema markup, speed optimization, and full CRM
            integration. See{' '}
            <Link
              href="/work/gizzmovest"
              className="text-ocean underline underline-offset-4"
            >
              the GizzMoVest case study
            </Link>
            . That page lists scope only. We do not publish invented traffic
            or revenue figures.
          </p>
          <div className="mt-12">
            <ComparisonTable
              caption="Redesign moves that keep SEO versus moves that lose it"
              columns={['Move', 'Do this', 'Avoid this']}
              rows={[
                [
                  'URLs',
                  'Keep ranking paths or 301 them',
                  'Launch new slugs and leave old URLs as 404s',
                ],
                [
                  'Redirect target',
                  'Closest matching live page',
                  'Send every old URL to the homepage',
                ],
                [
                  'Content',
                  'Keep the offer, city, and proof on the new page',
                  'Replace a ranking service page with a slogan',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/work/gizzmovest', label: 'GizzMoVest' },
              { href: '/services/website-redesign', label: 'Website redesign' },
              {
                href: '/resources/website-speed-core-web-vitals',
                label: 'Core Web Vitals',
              },
              { href: '/santa-barbara-web-design', label: 'Santa Barbara web design' },
              { href: '/get-started', label: 'Get started' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
