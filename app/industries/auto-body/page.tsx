import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/industries/auto-body'

export const metadata = buildMetadata({
  title: 'Auto Body Shop Marketing',
  description:
    'Auto body shop marketing and collision repair marketing: high-intent local search, Map Pack, mobile photo-estimate forms, and instant SMS lead alerts.',
  path,
  image: heroes.industriesAutoBody.src,
  imageWidth: heroes.industriesAutoBody.width,
  imageHeight: heroes.industriesAutoBody.height,
})

const faqs = [
  {
    question: 'What does auto body shop marketing cover?',
    answer:
      'High-intent local search, Map Pack visibility, fast mobile photo-estimate forms, and instant SMS lead alerts for collision repair and auto body shops.',
  },
  {
    question: 'Do you have collision repair clients?',
    answer:
      "Yes. Happy's Collision Center and Mastercraft Motors in Santa Barbara. See /work/happys-collision-center and /work/mastercraft-motors. We do not invent repair counts.",
  },
  {
    question: 'How is this different from the collision repair page?',
    answer:
      '/industries/collision-repair is the earlier industry page built from Happy\'s Collision Center. This page is the commercial auto body SEO and photo-estimate offer.',
  },
  {
    question: 'Do Google Ads work for body shops?',
    answer:
      'They can, when the landing page takes photos or a call. Management is $150/mo plus ad spend. We will say if the auction is too expensive for the bay you have.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the shop photos, whether you write insurance estimates, and who owns the estimator phone. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function AutoBodyIndustryPage() {
  return (
    <MoneyPage
      path={path}
      title="Auto Body Shop Marketing"
      description="Auto body shop marketing for Map Pack, photo estimates, and SMS lead alerts."
      h1="Auto body shop marketing"
      accent="marketing"
      lede="A driver with a crumpled bumper wants an estimate, a shop that will talk to the insurer, and a form that can take photos from the lot."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Auto Body' },
      ]}
      image={heroes.industriesAutoBody}
      answer="Auto body shop marketing at Santa Barbara Marketing Co is high-intent local search, Map Pack visibility, fast mobile photo-estimate forms, and instant SMS lead alerts for collision repair and auto body shops. Happy's Collision Center and Mastercraft Motors in Santa Barbara are live proof. We do not invent repair counts or ranking promises."
      facts={[
        { label: 'Proof', value: "Happy's and Mastercraft" },
        { label: 'Lead path', value: 'Photo estimate and SMS' },
        { label: 'Channels', value: 'Maps, SEO, ads' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Auto body shop marketing"
      serviceType="Collision repair marketing and auto body SEO"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">The estimate starts with a photo</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Collision repair marketing fails when the site reads like a general
            mechanic, the form cannot take photos, or the lead waits until
            Monday. See{' '}
            <Link
              href="/work/happys-collision-center"
              className="text-ocean underline underline-offset-4"
            >
              Happy&apos;s Collision Center
            </Link>{' '}
            and{' '}
            <Link
              href="/work/mastercraft-motors"
              className="text-ocean underline underline-offset-4"
            >
              Mastercraft Motors
            </Link>
            . The earlier collision page is{' '}
            <Link
              href="/industries/collision-repair"
              className="text-ocean underline underline-offset-4"
            >
              collision repair marketing
            </Link>
            .
          </p>
          <ScopeCards
            items={[
              {
                title: 'High-intent local search',
                body: 'Auto body, collision repair, and shop-name searches. Mechanical menus stay off a collision page unless that work is real.',
              },
              {
                title: 'Map Pack',
                body: 'Collision categories, bay photos, hours, and a review habit after completed repairs. We do not buy reviews.',
              },
              {
                title: 'Mobile photo-estimate forms',
                body: 'A short path to send damage photos, a callback number, and insurance notes from the lot.',
              },
              {
                title: 'Instant SMS lead alerts',
                body: 'The estimator sees the lead while the driver is still holding the phone. The contact also lands in the full CRM.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">What auto body SEO has to cover</Heading>
          <div className="mt-12">
            <ComparisonTable
              caption="Auto body shop marketing scope"
              columns={['Job', 'What we build', 'What we will not claim']}
              rows={[
                [
                  'Map Pack',
                  'Collision categories, photos, reviews',
                  'A guaranteed number-one pin',
                ],
                [
                  'Photo estimates',
                  'Mobile form and instant SMS alerts',
                  'Invented close rates',
                ],
                [
                  'Google Ads',
                  '$150/mo management plus ad spend',
                  'A promised cost per estimate',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/industries/collision-repair', label: 'Collision repair' },
              { href: '/work/happys-collision-center', label: "Happy's Collision Center" },
              { href: '/work/mastercraft-motors', label: 'Mastercraft Motors' },
              { href: '/industries/auto-repair', label: 'Auto repair' },
              { href: '/get-started', label: 'Get started' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
