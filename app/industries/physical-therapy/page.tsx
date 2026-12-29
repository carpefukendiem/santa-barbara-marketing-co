import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/industries/physical-therapy'

export const metadata = buildMetadata({
  title: 'Physical Therapy Marketing and PT Clinic SEO in SB',
  description:
    'Physical therapy marketing and physical therapist SEO for PT clinics: local SEO, Map Pack, patient booking websites, reviews, and Google Ads in the 805.',
  path,
  image: heroes.industriesPhysicalTherapy.src,
  imageWidth: heroes.industriesPhysicalTherapy.width,
  imageHeight: heroes.industriesPhysicalTherapy.height,
})

const faqs = [
  {
    question: 'What does physical therapy marketing cover?',
    answer:
      'Local SEO, Map Pack visibility, a patient-friendly booking website, a review system, and Google Ads when organic is too slow. The job is a booked first visit, not a vanity traffic chart.',
  },
  {
    question: 'Do you have a published PT clinic case study?',
    answer:
      'Not on this page. We will not invent a physical therapy client, a patient count, or a ranking.',
  },
  {
    question: 'Which cities do you plan for?',
    answer:
      'Santa Barbara, Goleta, and San Luis Obispo are the markets this page is written for. We will say when a pin cannot win a city it does not sit in.',
  },
  {
    question: 'Do Google Ads work for PT clinics?',
    answer:
      'They can, when the landing page books the evaluation and the phone is answered. Management is $150/mo plus ad spend. We will say if the auction is too expensive for the schedule you have.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the clinic locations, insurance notes you can publish, and who owns new-patient calls. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function PhysicalTherapyIndustryPage() {
  return (
    <MoneyPage
      path={path}
      title="Physical Therapy Marketing and PT Clinic SEO in SB"
      description="Physical therapy marketing for Map Pack, booking websites, reviews, and Google Ads."
      h1="Physical therapy marketing for Santa Barbara PT clinics"
      accent="marketing"
      lede="A patient comparing physical therapists wants a clinic that shows up, looks current, and can book the first visit without a scavenger hunt."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Physical Therapy' },
      ]}
      image={heroes.industriesPhysicalTherapy}
      answer="Physical therapy marketing at Santa Barbara Marketing Co is local SEO, Map Pack visibility, patient-friendly booking websites, review systems, and Google Ads for PT clinics across Santa Barbara, Goleta, and San Luis Obispo. We do not invent patient stories, clinical outcomes, or ranking promises. Broader clinic marketing stays on /industries/medical-wellness."
      facts={[
        { label: 'Markets', value: 'SB, Goleta, and SLO' },
        { label: 'Channels', value: 'Maps, SEO, site, ads' },
        { label: 'Goal', value: 'Booked first visit' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Physical therapy marketing"
      serviceType="Physical therapist SEO and PT clinic marketing"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">The first visit is booked on a phone</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Physical therapist SEO starts with the Map Pack, then a site that
            answers insurance, parking, and how to book. Broader medical and
            wellness search lives on{' '}
            <Link
              href="/industries/medical-wellness"
              className="text-ocean underline underline-offset-4"
            >
              medical and wellness marketing
            </Link>
            . This page stays on PT clinic marketing.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Local SEO and Map Pack',
                body: 'Primary category, hours, services, and photos of the real clinic. We do not stuff the business name.',
              },
              {
                title: 'Patient-friendly booking websites',
                body: 'A short path to call or request the evaluation. Insurance and first-visit notes belong on the page, not in a PDF.',
              },
              {
                title: 'Review systems',
                body: 'A calm ask after completed care. We do not write, buy, or bury reviews.',
              },
              {
                title: 'Google Ads',
                body: 'Hire-intent searches when the pack is crowded. Landing pages that book, not a homepage carousel.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">What PT clinic marketing has to cover</Heading>
          <div className="mt-12">
            <ComparisonTable
              caption="Physical therapy marketing scope"
              columns={['Job', 'What we build', 'What we will not claim']}
              rows={[
                [
                  'Map Pack',
                  'Profile, categories, reviews, hours',
                  'A guaranteed number-one pin',
                ],
                [
                  'Website',
                  'Booking path, insurance notes, click-to-call',
                  'Invented patient outcomes',
                ],
                [
                  'Google Ads',
                  '$150/mo management plus ad spend',
                  'A promised cost per evaluation',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/industries/medical-wellness', label: 'Medical and wellness' },
              { href: '/santa-barbara-google-maps-seo', label: 'Santa Barbara Google Maps SEO' },
              { href: '/san-luis-obispo-seo', label: 'San Luis Obispo SEO' },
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
