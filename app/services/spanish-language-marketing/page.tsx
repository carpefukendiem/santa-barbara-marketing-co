import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata, languageAlternates } from '@/lib/seo'

const path = '/services/spanish-language-marketing'

export const metadata = buildMetadata({
  title: 'Spanish Marketing in Santa Barbara County',
  description:
    'Spanish-language marketing in Santa Barbara: bilingual pages, Google listing copy, and campaigns done with care. Get started or schedule a call today.',
  path,
  image: heroes.spanishLanguageMarketing.src,
  imageWidth: heroes.spanishLanguageMarketing.width,
  imageHeight: heroes.spanishLanguageMarketing.height,
  languages: languageAlternates(path, '/es'),
})

const faqs = [
  {
    question: 'Do you use automatic website translation?',
    answer:
      'Not as the finished product. Machine tools can assist a draft. A public page that sells licensed work, medical visits, or food still needs human review. We would rather ship fewer accurate Spanish pages than a full site of broken disclaimers.',
  },
  {
    question: 'How long does a bilingual site take?',
    answer:
      'Live in 30 days once we have your logins, photos, and content for the pages in the sitemap we agreed on. Heavy legal review or a large catalog adds time. We date that in writing.',
  },
  {
    question: 'Will Spanish pages help Local SEO in Santa Maria and Lompoc?',
    answer:
      'They can when people search in Spanish and your listing and pages match those queries with real service content. They will not override proximity or a neglected Google Business Profile.',
  },
  {
    question: 'What if we do not have Spanish-speaking staff?',
    answer:
      'Then we should not advertise bilingual service. Marketing ahead of staffing creates angry leads. We would rather wait.',
  },
  {
    question: 'Can you quote the size of the Spanish-speaking market here?',
    answer:
      'Not with a made-up percentage on this page. Your demand depends on category, city, and who already calls you. We will look at your inquiries and Search Console.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Get started or schedule a call, email info@sbmc.io, or call (805) 307-7600. Bring examples of Spanish inquiries you already get and who can return those calls.',
  },
]

export default function SpanishLanguageMarketingPage() {
  return (
    <MoneyPage
      path={path}
      title="Spanish Marketing in Santa Barbara County"
      description="Spanish-language marketing in Santa Barbara for businesses that need to be understood."
      h1="Spanish-language marketing for Santa Barbara businesses"
      accent="marketing"
      lede="If your website, Google Business Profile, and ads only speak English, you are asking Spanish-preferring neighbors to do extra work before they hire you."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'Spanish-Language Marketing' },
      ]}
      image={heroes.spanishLanguageMarketing}
      answer="Spanish-language marketing in Santa Barbara at Santa Barbara Marketing Co is bilingual websites, listing copy, review replies, and campaigns written for real local use. We will not invent census percentages. The Local Lead Plan is $297/mo or $2,970/yr. Bilingual expansion beyond that bundle is scoped separately. Get started or schedule a call."
      facts={[
        { label: 'Work', value: 'Pages, listing, phone path' },
        { label: 'Copy', value: 'Human-written, not a widget dump' },
        { label: 'Plan', value: '$297/mo or $2,970/yr' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Spanish-language marketing"
      serviceType="Spanish-language marketing"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Spanish-language marketing in Santa Barbara</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            The usual failure in this county is a homepage banner that says Se
            habla español next to an English-only menu, English-only forms, and
            a voicemail that never offers a Spanish option. Santa Maria,
            Lompoc, and South Coast customers notice the gap. A plug-in
            translation that turns licenses and disclaimers into nonsense is
            not bilingual marketing.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Language audit',
                body: 'Website, Google Business Profile, forms, missed-call handling, and ads reviewed for where Spanish is promised and where it actually exists.',
              },
              {
                title: 'Bilingual pages worth reading',
                body: 'Spanish service pages or a coherent bilingual structure with human-written copy. URLs, titles, and internal links planned so Google can understand both languages.',
              },
              {
                title: 'Listing copy in Spanish where it helps',
                body: 'Description, services, posts, and review reply habits that can meet Spanish-preferring searchers on Maps. Categories stay accurate.',
              },
              {
                title: 'Staff scripts for the first hello',
                body: 'Phone and SMS language for greeting, collecting the job, and handing off to a Spanish-speaking teammate when you have one.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Bilingual path versus a translation widget</Heading>
          <div className="mt-10">
            <ComparisonTable
              caption="What Spanish-language marketing has to cover"
              columns={['Need', 'Done-for-you bilingual work', 'A widget or a banner']}
              rows={[
                [
                  'Website',
                  'Human-written Spanish pages with matching CTAs',
                  'A dropdown that mangles licenses and warranties',
                ],
                [
                  'Google listing',
                  'Services and replies a person reviewed',
                  'English-only fields under a Se habla español claim',
                ],
                [
                  'Phone path',
                  'Routing to someone who can take the call',
                  'A Spanish ad that lands on an English-only form',
                ],
              ]}
            />
          </div>
          <Heading as="h2" className="mt-12">
            Spanish-language marketing pricing
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            The Local Lead Plan is $297/mo or $2,970/yr for its standard
            bundle. Bilingual expansion beyond that bundle is scoped after we
            look at the site, the Google Business Profile, and who answers the
            phone. There is no setup fee on the plan. Cancel anytime with
            30-day written notice. Get started or schedule a call.
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Spanish-language overview:{' '}
            <Link
              href="/es"
              className="text-ocean underline underline-offset-4"
              hrefLang="es-US"
            >
              marketing en español en Santa Barbara
            </Link>
            . Related reading:{' '}
            <Link
              href="/resources/bilingual-marketing-guide-central-coast"
              className="text-ocean underline underline-offset-4"
            >
              bilingual marketing on the Central Coast
            </Link>
            ,{' '}
            <Link
              href="/santa-maria-digital-marketing"
              className="text-ocean underline underline-offset-4"
            >
              Santa Maria digital marketing
            </Link>
            , and{' '}
            <Link
              href="/central-coast-marketing"
              className="text-ocean underline underline-offset-4"
            >
              Central Coast marketing
            </Link>
            .
          </p>
          <RelatedLinks
            links={[
              { href: '/services/web-design', label: 'Web design' },
              { href: '/lompoc-digital-marketing', label: 'Lompoc digital marketing' },
              { href: '/get-started', label: 'Get started' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
