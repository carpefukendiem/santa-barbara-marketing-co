import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/industries/vacation-rentals'

export const metadata = buildMetadata({
  title: 'Vacation Rental Marketing for Central Coast Hosts',
  description:
    'Vacation rental marketing and short term rental marketing in Santa Barbara: direct booking websites, local SEO, Google Ads, and CRM guest follow-up.',
  path,
  image: heroes.industriesVacationRentals.src,
  imageWidth: heroes.industriesVacationRentals.width,
  imageHeight: heroes.industriesVacationRentals.height,
})

const faqs = [
  {
    question: 'What does vacation rental marketing cover?',
    answer:
      'A direct-booking website, local SEO, Google Ads, and CRM guest follow-up so Santa Barbara and Central Coast hosts can reduce dependence on OTA commissions.',
  },
  {
    question: 'Can a direct booking website replace every OTA stay?',
    answer:
      'No. OTAs still send demand. The job is a site that can take the guest who already wants the house, plus brand and neighborhood search you own.',
  },
  {
    question: 'How is this different from hotel marketing?',
    answer:
      'Boutique hotels and inns live on /industries/hotels-lodging. This page is for vacation rental and short-term rental hosts.',
  },
  {
    question: 'Do you invent occupancy numbers?',
    answer:
      'No. We will not publish a fake direct-booking percentage or a ranking promise.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the property URLs, the booking tool you use, and how guest inquiries are answered today. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function VacationRentalsIndustryPage() {
  return (
    <MoneyPage
      path={path}
      title="Vacation Rental Marketing for Central Coast Hosts"
      description="Vacation rental marketing for direct booking, local SEO, ads, and guest follow-up."
      h1="Vacation rental marketing for Central Coast hosts"
      accent="marketing"
      lede="A guest who already likes the house should not have to pay an OTA tax to book it. Direct booking starts with a site you own."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Industries', href: '/industries' },
        { label: 'Vacation Rentals' },
      ]}
      image={heroes.industriesVacationRentals}
      answer="Vacation rental marketing at Santa Barbara Marketing Co is a direct-booking website, local SEO, Google Ads, and CRM guest follow-up for Santa Barbara and Central Coast hosts who want to reduce OTA commission dependence. We do not invent occupancy rates. Hotel and inn marketing stays on /industries/hotels-lodging. This page is for short-term rental hosts."
      facts={[
        { label: 'Asset', value: 'Direct-booking website' },
        { label: 'Markets', value: 'SB and Central Coast' },
        { label: 'Follow-up', value: 'Full CRM' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Vacation rental marketing"
      serviceType="Short term rental marketing and direct booking websites"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Own the booking, not only the listing</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Short term rental marketing Santa Barbara fails when the only URL
            is an OTA page. Guests search the property name, the neighborhood,
            and whether they can book direct. Hotel operators should use{' '}
            <Link
              href="/industries/hotels-lodging"
              className="text-ocean underline underline-offset-4"
            >
              hotel and lodging marketing
            </Link>
            .
          </p>
          <ScopeCards
            items={[
              {
                title: 'Direct-booking websites',
                body: 'Dates, house rules, parking, and a book path that works on a phone. The site has to finish the stay, not dump the guest back to a platform.',
              },
              {
                title: 'Local SEO',
                body: 'Brand search, neighborhood pages, and a Google presence you control. Thin city clones stay unpublished.',
              },
              {
                title: 'Google Ads',
                body: 'Brand defense and shoulder-season demand when organic is too slow. Management is $150/mo plus ad spend.',
              },
              {
                title: 'CRM guest follow-up',
                body: 'Inquiries, repeats, and review asks in a full CRM. A personal inbox is how repeat guests disappear.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Direct booking versus OTA dependence</Heading>
          <div className="mt-12">
            <ComparisonTable
              caption="Vacation rental marketing scope"
              columns={['Job', 'What we build', 'What we will not claim']}
              rows={[
                [
                  'Direct booking website',
                  'A site that can take dates and the next step',
                  'That OTAs will disappear',
                ],
                [
                  'Local SEO and ads',
                  'Brand, neighborhood, and paid search',
                  'A promised occupancy rate',
                ],
                [
                  'Guest follow-up',
                  'Full CRM for inquiries and repeats',
                  'Invented commission savings',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/industries/hotels-lodging', label: 'Hotels and lodging' },
              { href: '/santa-barbara-web-design', label: 'Santa Barbara web design' },
              { href: '/services/web-design', label: 'Web design' },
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
