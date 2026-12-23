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

const path = '/resources/website-speed-core-web-vitals'

export const metadata = buildMetadata({
  title: 'Core Web Vitals for Small Business',
  description:
    'Core Web Vitals for small business in plain English: LCP, INP, and CLS, and why fast Next.js builds beat bloated templates. Hosting and web design links.',
  path,
  image: heroes.guideCoreWebVitals.src,
  imageWidth: heroes.guideCoreWebVitals.width,
  imageHeight: heroes.guideCoreWebVitals.height,
})

const faqs = [
  {
    question: 'What are Core Web Vitals for a small business?',
    answer:
      'They are Google measurements of loading, interaction, and visual stability: LCP, INP, and CLS. A slow or jumpy page loses the phone visitor who already tapped your listing.',
  },
  {
    question: 'What is LCP?',
    answer:
      'Largest Contentful Paint. How long until the main image or headline is visible. A heavy hero photo or a late font swap makes LCP worse.',
  },
  {
    question: 'What is INP?',
    answer:
      'Interaction to Next Paint. How long the page takes to respond after a tap. Extra scripts, chat widgets, and bloated templates make INP worse.',
  },
  {
    question: 'What is CLS?',
    answer:
      'Cumulative Layout Shift. How much the page jumps while it loads. Unsized images, late banners, and font swaps cause CLS.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the live URL. Hosting lives on /services/website-hosting. Santa Barbara web design lives on /santa-barbara-web-design. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function CoreWebVitalsGuidePage() {
  return (
    <MoneyPage
      path={path}
      title="Core Web Vitals for Small Business"
      description="Plain-English Core Web Vitals for small business: LCP, INP, and CLS."
      h1="Core Web Vitals for small business"
      accent="Vitals"
      lede="A Map Pack click that lands on a slow page is a wasted ranking. Core Web Vitals are the speed checks a phone visitor actually feels."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'Core Web Vitals for small business' },
      ]}
      image={heroes.guideCoreWebVitals}
      answer="Core Web Vitals for small business are LCP, INP, and CLS: how fast the main content appears, how quickly the page answers a tap, and whether the layout jumps. Fast Next.js builds beat bloated templates because they ship less unused script. Hosting and Santa Barbara web design are the commercial pages that do this work."
      facts={[
        { label: 'LCP', value: 'Main content visible' },
        { label: 'INP', value: 'Tap response' },
        { label: 'CLS', value: 'Layout stability' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Core Web Vitals for small business"
      serviceType="Website speed and Core Web Vitals guidance"
      faqs={faqs}
      extraSchema={[
        techArticleSchema({
          headline: 'Core Web Vitals for small business',
          description:
            'Plain-English guide to LCP, INP, and CLS for small business websites.',
          url: absoluteUrl(path),
          datePublished: '2026-12-23',
          dateModified: '2026-12-23',
          image: absoluteUrl(heroes.guideCoreWebVitals.src),
        }),
      ]}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Three numbers a phone visitor can feel</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            You do not need a lab coat to use these. Open the site on a phone
            on cellular. If the headline arrives late, taps lag, or the button
            jumps, the vitals are already telling you the same story.
          </p>
          <ScopeCards
            items={[
              {
                title: 'LCP: show the main thing',
                body: 'Compress the hero, size the image, and do not hide the headline behind a late script. The first screen is the ranking you already paid for.',
              },
              {
                title: 'INP: answer the tap',
                body: 'Menus, forms, and click-to-call have to respond. Third-party widgets are the usual cause of a sticky phone page.',
              },
              {
                title: 'CLS: stop the jump',
                body: 'Reserve space for images, embeds, and banners. A call button that moves under a thumb is a lost lead.',
              },
              {
                title: 'Templates versus a modern build',
                body: 'Bloated page builders load a plugin for every wish. A Next.js marketing site can ship the page, the image, and little else.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Why fast Next.js builds beat bloated templates</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            A template that needs a slider, a popup, a review carousel, and
            four tracking pixels will fail Core Web Vitals even if the design
            looks expensive. We build marketing sites on Next.js so the first
            load stays small, images stay sized, and unused script stays off
            the page. Hosting that keeps that build fast lives on{' '}
            <Link
              href="/services/website-hosting"
              className="text-ocean underline underline-offset-4"
            >
              website hosting
            </Link>
            . New builds live on{' '}
            <Link
              href="/santa-barbara-web-design"
              className="text-ocean underline underline-offset-4"
            >
              Santa Barbara web design
            </Link>
            .
          </p>
          <div className="mt-12">
            <ComparisonTable
              caption="Core Web Vitals in owner language"
              columns={['Vital', 'What the visitor feels', 'Common cause']}
              rows={[
                [
                  'LCP',
                  'The page looks empty, then the hero appears',
                  'Heavy image, late CSS, slow host',
                ],
                [
                  'INP',
                  'The tap does nothing for a beat',
                  'Too much JavaScript on the phone',
                ],
                [
                  'CLS',
                  'The button jumps as the page loads',
                  'Unsized images, late banners, font swaps',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/services/website-hosting', label: 'Website hosting' },
              { href: '/santa-barbara-web-design', label: 'Santa Barbara web design' },
              {
                href: '/resources/website-redesign-without-losing-seo',
                label: 'Redesign without losing SEO',
              },
              { href: '/services/web-design', label: 'Web design services' },
              { href: '/get-started', label: 'Get started' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
