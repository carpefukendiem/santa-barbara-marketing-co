import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/industries/junk-removal'

export const metadata = buildMetadata({
  title: 'Junk Removal Marketing',
  description:
    'Junk removal marketing for Map Pack, Google Ads, local SEO, fast mobile booking, and instant SMS lead alerts. Real proof from Junk Dogs in Santa Barbara.',
  path,
  image: heroes.industriesJunkRemoval.src,
  imageWidth: heroes.industriesJunkRemoval.width,
  imageHeight: heroes.industriesJunkRemoval.height,
})

const faqs = [
  {
    question: 'What does junk removal marketing actually cover?',
    answer:
      'Map Pack visibility, Google Ads when organic is too slow, local SEO pages that match the haul, a fast mobile booking path, and instant SMS lead alerts so a Saturday couch does not sit in voicemail.',
  },
  {
    question: 'Do you have a junk removal client?',
    answer:
      'Yes. Junk Dogs is a Santa Barbara junk removal company. We built the site and run monthly local SEO with follow-up on a full CRM. See /work/junk-dogs. We do not invent lead counts.',
  },
  {
    question: 'Should a junk removal company hide the street address?',
    answer:
      'If customers do not visit a storefront, the Google Business Profile is often a service-area listing. The playbook for that setup is on /resources/service-area-business-google-maps.',
  },
  {
    question: 'Do Google Ads work for junk removal?',
    answer:
      'They can, when the landing page books the haul and the phone is answered. Management is $150/mo plus ad spend. We will say if the auction is too thin or too expensive for the truck you have.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the cities you haul in, the jobs you want more of, and who answers the phone. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function JunkRemovalIndustryPage() {
  return (
    <MoneyPage
      path={path}
      title="Junk Removal Marketing"
      description="Junk removal marketing for Map Pack, ads, local SEO, and fast booking."
      h1="Junk removal marketing"
      accent="marketing"
      lede="A junk removal search is a truck, a time window, and a phone that answers. Marketing that only looks busy on a desktop homepage misses the job."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Junk Removal' },
      ]}
      image={heroes.industriesJunkRemoval}
      answer="Junk removal marketing at Santa Barbara Marketing Co is Map Pack work, Google Ads, local SEO, fast mobile booking, and instant SMS lead alerts. Junk Dogs in Santa Barbara is the live proof: we built the site and run monthly local SEO with follow-up on a full CRM. We do not invent haul counts or ranking promises."
      facts={[
        { label: 'Proof', value: 'Junk Dogs' },
        { label: 'Channels', value: 'Maps, ads, SEO, booking' },
        { label: 'Lead alert', value: 'Instant SMS' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Junk removal marketing"
      serviceType="Junk removal marketing"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">The haul is booked on a phone</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Junk removal customers compare the Map Pack, glance at recent
            reviews, and call. If the site is slow, the form is long, or the
            lead waits until Monday, the next truck gets the job. See the{' '}
            <Link
              href="/work/junk-dogs"
              className="text-ocean underline underline-offset-4"
            >
              Junk Dogs work page
            </Link>{' '}
            for the live site and the local SEO scope.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Map Pack',
                body: 'Primary category, service area, photos of real hauls, and a review habit after completed jobs. We do not buy reviews.',
              },
              {
                title: 'Google Ads',
                body: 'Hire-intent searches when the pack is crowded. Landing pages that book, not a gallery of stock couches.',
              },
              {
                title: 'Local SEO',
                body: 'Pages that name the cities you haul and the jobs you want. Thin city clones stay unpublished.',
              },
              {
                title: 'Mobile booking and SMS alerts',
                body: 'A short path to call or book, then an instant SMS so the owner sees the lead while the customer is still holding the phone.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Junk Dogs: site, local SEO, and CRM follow-up</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Junk Dogs handles junk removal in the Santa Barbara area. We built
            the site and run monthly local SEO with follow-up on a full CRM.
            That is the scope we will publish. We will not invent a before and
            after ranking chart.
          </p>
          <div className="mt-12">
            <ComparisonTable
              caption="What junk removal marketing has to cover"
              columns={['Job', 'What we build', 'What we will not claim']}
              rows={[
                [
                  'Map Pack',
                  'Profile, categories, reviews, service area',
                  'A guaranteed number-one pin',
                ],
                [
                  'Google Ads',
                  '$150/mo management plus ad spend',
                  'A promised cost per haul',
                ],
                [
                  'Lead response',
                  'Mobile booking and instant SMS alerts',
                  'Invented close rates',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/work/junk-dogs', label: 'Junk Dogs' },
              {
                href: '/resources/service-area-business-google-maps',
                label: 'Service area business Google Maps',
              },
              { href: '/santa-barbara-google-maps-seo', label: 'Santa Barbara Google Maps SEO' },
              { href: '/services/google-ads', label: 'Google Ads' },
              { href: '/get-started', label: 'Get started' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
