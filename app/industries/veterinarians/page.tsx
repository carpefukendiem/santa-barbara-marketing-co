import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/industries/veterinarians'

export const metadata = buildMetadata({
  title: 'Veterinary Marketing',
  description:
    'Veterinary marketing and vet clinic SEO for Santa Barbara County: Map Pack, urgent same-day Google Ads, mobile-fast websites, and automated review collection.',
  path,
  image: heroes.industriesVeterinarians.src,
  imageWidth: heroes.industriesVeterinarians.width,
  imageHeight: heroes.industriesVeterinarians.height,
})

const faqs = [
  {
    question: 'What does veterinary marketing cover?',
    answer:
      'Local Map Pack work, urgent and same-day appointment Google Ads, a mobile-fast website, and automated review collection for veterinary clinics across Santa Barbara County.',
  },
  {
    question: 'Do you have a published veterinary case study?',
    answer:
      'Not on this page. We will not invent a clinic client, a patient count, or a ranking.',
  },
  {
    question: 'Should a vet clinic run Google Ads?',
    answer:
      'Often yes for urgent and same-day appointment searches, when the phone is answered and the landing page can book. Management is $150/mo plus ad spend.',
  },
  {
    question: 'How do reviews work for a clinic?',
    answer:
      'A request after a completed visit, sent from a system the front desk can keep. We do not write reviews or hide the difficult ones.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the clinic hours, whether you take urgent visits, and who answers the phone. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function VeterinariansIndustryPage() {
  return (
    <MoneyPage
      path={path}
      title="Veterinary Marketing"
      description="Veterinary marketing for Map Pack, urgent ads, mobile sites, and reviews."
      h1="Veterinary marketing"
      accent="marketing"
      lede="A pet owner with a same-day problem will not wait on a slow site. Vet clinic SEO is the listing, the phone, and a booking path that works in the car."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Veterinarians' },
      ]}
      image={heroes.industriesVeterinarians}
      answer="Veterinary marketing at Santa Barbara Marketing Co is local Map Pack visibility, urgent and same-day appointment Google Ads, mobile-fast websites, and automated review collection for veterinary clinics across Santa Barbara County. We do not invent clinic clients or patient counts. The work is a listing that looks open, a site that loads, and a review habit the front desk can keep."
      facts={[
        { label: 'Market', value: 'Santa Barbara County' },
        { label: 'Urgent path', value: 'Ads, call, book' },
        { label: 'Reviews', value: 'Automated ask, no buying' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Veterinary marketing"
      serviceType="Vet clinic SEO and veterinarian marketing"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Same-day searches do not wait for a redesign</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Veterinarian marketing fails when the Map Pack hours are wrong, the
            mobile site is heavy, or the review stream stopped last year. Maps
            work for a Santa Barbara pin is covered on{' '}
            <Link
              href="/santa-barbara-google-maps-seo"
              className="text-ocean underline underline-offset-4"
            >
              Santa Barbara Google Maps SEO
            </Link>
            . This page stays on the clinic.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Local Map Pack',
                body: 'Categories, hours, services, and photos of the real clinic. Urgent-care notes only when you actually take those visits.',
              },
              {
                title: 'Urgent and same-day Google Ads',
                body: 'Appointment-intent searches when organic is too slow. The landing page has to call or book.',
              },
              {
                title: 'Mobile-fast websites',
                body: 'Click-to-call, hours, and a short booking path. A gallery of stock pets does not take the visit.',
              },
              {
                title: 'Automated review collection',
                body: 'A request after the visit, stored in the full CRM. We do not buy reviews.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">What vet clinic SEO has to cover</Heading>
          <div className="mt-12">
            <ComparisonTable
              caption="Veterinary marketing scope"
              columns={['Job', 'What we build', 'What we will not claim']}
              rows={[
                [
                  'Map Pack',
                  'Profile, hours, categories, reviews',
                  'A guaranteed emergency ranking',
                ],
                [
                  'Google Ads',
                  '$150/mo management plus ad spend',
                  'A promised cost per visit',
                ],
                [
                  'Website and reviews',
                  'Mobile booking and automated asks',
                  'Invented clinic results',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/industries/medical-wellness', label: 'Medical and wellness' },
              { href: '/santa-barbara-seo', label: 'Santa Barbara SEO' },
              { href: '/services/review-management', label: 'Review management' },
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
