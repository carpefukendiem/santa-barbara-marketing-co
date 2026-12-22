import { WalkInScroll } from '@/components/pages/WalkInScroll'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/walk-in-websites'

export const metadata = buildMetadata({
  title: 'Walk-In Websites for Santa Barbara Businesses',
  description:
    'Walk-In Websites: interactive scroll-driven sites for Santa Barbara salons, barbershops, gyms, restaurants, showrooms, and auto shops. Done for you.',
  path,
  image: heroes.walkInWebsites.src,
  imageWidth: heroes.walkInWebsites.width,
  imageHeight: heroes.walkInWebsites.height,
})

const faqs = [
  {
    question: 'What is a Walk-In Website?',
    answer:
      'A Walk-In Website is a scroll-driven site that feels like walking the shop: the room, the offer, the hours, and the next step appear as the visitor moves down the page. It is built for local businesses that sell a visit, not a catalog of blog posts.',
  },
  {
    question: 'Who is this for?',
    answer:
      'Salons, barbershops, gyms, restaurants, showrooms, and auto shops in Santa Barbara and nearby cities. If the sale happens when someone walks in or books a chair, the site should behave like that visit.',
  },
  {
    question: 'Does motion run if I prefer reduced motion?',
    answer:
      'No. The page honors prefers-reduced-motion. Visitors can still tap each room. Nothing autoplays.',
  },
  {
    question: 'Is this the Local Lead Plan website?',
    answer:
      'The Local Lead Plan includes a custom website. A Walk-In Website is the premium, scroll-driven treatment for shops that need the visit itself on the page. We scope it after we see the rooms, photos, and booking path.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring photos you own and the offer you want a walk-in to see first. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function WalkInWebsitesPage() {
  return (
    <MoneyPage
      path={path}
      title="Walk-In Websites for Santa Barbara Businesses"
      description="Interactive scroll-driven Walk-In Websites for Santa Barbara local businesses."
      h1="Walk-In Websites in Santa Barbara"
      accent="Walk-In"
      lede="Salons, barbershops, gyms, restaurants, showrooms, and auto shops sell a visit. The website should feel like walking in the door."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Walk-In Websites' },
      ]}
      image={heroes.walkInWebsites}
      answer="Walk-In Websites from Santa Barbara Marketing Co are interactive, scroll-driven sites for Santa Barbara local businesses: salons, barbershops, gyms, restaurants, showrooms, and auto shops. The homepage of sbmc.io is unchanged. This page is the standalone offer. Motion respects prefers-reduced-motion. Work is white-glove and done for you."
      facts={[
        { label: 'Format', value: 'Scroll-driven visit' },
        { label: 'Best for', value: 'Shops that sell a walk-in' },
        { label: 'Motion', value: 'Honors reduced motion' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Walk-In Websites"
      serviceType="Interactive scroll-driven website design"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Walk the rooms</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Real client sites, not abstract graphics. Scroll on a large screen,
            or tap a room. Each frame is a live homepage we already shipped.
          </p>
          <div className="mt-10">
            <WalkInScroll />
          </div>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">What a walk-in site has to do</Heading>
          <ScopeCards
            items={[
              {
                title: 'Show the room first',
                body: 'A salon chair, a gym floor, a dining room, a bay. Stock sunsets do not prove the shop exists.',
              },
              {
                title: 'Put hours and the next step on the first screens',
                body: 'Book, call, or walk in. A visitor on State Street will not hunt for the phone number.',
              },
              {
                title: 'Keep motion optional',
                body: 'Scroll can reveal the next room. Reduced-motion visitors get the same rooms as still frames and buttons.',
              },
              {
                title: 'Connect the visit to follow-up',
                body: 'Forms and missed calls land in the full CRM. A beautiful scroll that drops the lead is still a leak.',
              },
            ]}
          />
          <div className="mt-12">
            <ComparisonTable
              caption="Walk-In Website versus a standard marketing site"
              columns={['Need', 'Walk-In Website', 'Standard marketing site']}
              rows={[
                [
                  'Sell the visit',
                  'Scroll-driven rooms and offers',
                  'Clear pages, still the right fit for many trades',
                ],
                [
                  'Trades and clinics',
                  'Usually not the first choice',
                  'Service pages and a tap-to-call path',
                ],
                [
                  'Ecommerce catalog',
                  'Not the job',
                  'See Santa Barbara ecommerce web design',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/santa-barbara-web-design', label: 'Santa Barbara web design' },
              { href: '/services/web-design', label: 'Website design services' },
              { href: '/work/gizzmovest', label: 'GizzMoVest case study' },
              { href: '/work', label: 'Client work' },
              { href: '/industries/salons', label: 'Salon marketing' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
