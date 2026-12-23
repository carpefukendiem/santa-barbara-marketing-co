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

const path = '/resources/ada-website-accessibility-california'

export const metadata = buildMetadata({
  title: 'ADA Website Compliance California',
  description:
    'ADA website compliance California and website accessibility lawsuit California context: WCAG 2.1 AA fundamentals, why overlays are not enough, and semantic Next.js builds. Educational, not legal advice.',
  path,
  image: heroes.guideAdaAccessibilityCa.src,
  imageWidth: heroes.guideAdaAccessibilityCa.width,
  imageHeight: heroes.guideAdaAccessibilityCa.height,
})

const faqs = [
  {
    question: 'Is this legal advice about ADA website compliance in California?',
    answer:
      'No. This is educational web guidance. California businesses facing a demand letter or a lawsuit should talk to a lawyer. We build accessible pages. We do not represent you in a claim.',
  },
  {
    question: 'What is the Unruh Act context for websites?',
    answer:
      'California plaintiffs often cite the Unruh Civil Rights Act alongside ADA theories when a site is hard to use. That is context, not a legal opinion. Ask counsel how it applies to your business.',
  },
  {
    question: 'What does WCAG 2.1 AA mean for a small business website?',
    answer:
      'Readable type, sufficient contrast, keyboard access, visible focus, text alternatives for meaningful images, labeled forms, and pages that work with assistive technology. It is a build standard, not a widget.',
  },
  {
    question: 'Are accessibility overlays enough?',
    answer:
      'No. An overlay can change colors or type size. It does not fix unlabeled buttons, missing headings, keyboard traps, or forms that never announce errors.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the current site and any demand letter you have already received. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. This remains educational guidance, not legal advice.',
  },
]

export default function AdaWebsiteAccessibilityCaliforniaPage() {
  return (
    <MoneyPage
      path={path}
      title="ADA Website Compliance California"
      description="Educational California guide to website accessibility and WCAG 2.1 AA."
      h1="ADA website compliance California"
      accent="California"
      lede="A California business website has to work for people who use a keyboard, a screen reader, or a phone in bright sun. This is educational web guidance, not legal advice."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'ADA website accessibility California' },
      ]}
      image={heroes.guideAdaAccessibilityCa}
      answer="ADA website compliance in California is a practical accessibility problem: WCAG 2.1 AA fundamentals, semantic HTML, keyboard access, and forms that announce errors. Overlay widgets are not a compliance plan. Clean Next.js builds help because the markup can be semantic from the start. This page is educational web guidance, not legal advice. Talk to a lawyer if you received a demand letter."
      facts={[
        { label: 'Standard', value: 'WCAG 2.1 AA' },
        { label: 'Overlays', value: 'Not a compliance plan' },
        { label: 'This page', value: 'Not legal advice' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="ADA website accessibility California"
      serviceType="WCAG small business website guidance"
      faqs={faqs}
      extraSchema={[
        techArticleSchema({
          headline: 'ADA website compliance California',
          description:
            'Educational California guide to WCAG 2.1 AA, Unruh Act context, and semantic website builds.',
          url: absoluteUrl(path),
          datePublished: '2026-12-23',
          dateModified: '2026-12-23',
          image: absoluteUrl(heroes.guideAdaAccessibilityCa.src),
        }),
      ]}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Build the page so it can be used</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Website accessibility lawsuit California searches usually start
            after a demand letter. The durable fix is a site people can
            operate, not a toolbar pasted on at the end. Our own statement is
            on{' '}
            <Link
              href="/accessibility"
              className="text-ocean underline underline-offset-4"
            >
              accessibility
            </Link>
            . This guide stays educational.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Unruh Act context',
                body: 'California claims often mention Unruh alongside ADA theories. That is background for owners. It is not a legal conclusion about your site.',
              },
              {
                title: 'WCAG 2.1 AA fundamentals',
                body: 'Contrast, keyboard access, visible focus, alt text, labeled fields, and headings that match the page. Body text on this site stays 17 to 18px.',
              },
              {
                title: 'Why overlays are not enough',
                body: 'A widget cannot repair missing labels, broken tab order, or a form that fails silently. Fix the markup.',
              },
              {
                title: 'Semantic Next.js builds',
                body: 'Real headings, buttons, links, and landmarks. A clean build is easier to keep accessible than a plugin carnival.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Overlay versus a semantic build</Heading>
          <div className="mt-12">
            <ComparisonTable
              caption="WCAG small business website choices"
              columns={['Approach', 'What it does', 'Limit']}
              rows={[
                [
                  'Accessibility overlay',
                  'Adds a toolbar for type size or contrast',
                  'Does not fix the underlying page',
                ],
                [
                  'Semantic Next.js build',
                  'Headings, labels, keyboard access, and focus',
                  'Still needs content upkeep after launch',
                ],
                [
                  'Legal review',
                  'Counsel reads the demand and the risk',
                  'A web vendor is not your lawyer',
                ],
              ]}
            />
          </div>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-stone">
            Educational web guidance only. Not legal advice. If you need a
            rebuild, start with{' '}
            <Link
              href="/services/web-design"
              className="text-ocean underline underline-offset-4"
            >
              web design
            </Link>{' '}
            and keep the site maintained after launch.
          </p>
          <RelatedLinks
            links={[
              { href: '/accessibility', label: 'Accessibility statement' },
              { href: '/services/web-design', label: 'Web design' },
              {
                href: '/resources/website-speed-core-web-vitals',
                label: 'Core Web Vitals',
              },
              { href: '/services/website-maintenance', label: 'Website maintenance' },
              { href: '/get-started', label: 'Get started' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
