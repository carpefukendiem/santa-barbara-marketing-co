import Image from 'next/image'
import Link from 'next/link'
import { BrowserMock } from '@/components/case-studies/BrowserMock'
import { ConversionPathVisual } from '@/components/graphics/ConversionPathVisual'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/santa-barbara-ecommerce-web-design'

export const metadata = buildMetadata({
  title: 'Santa Barbara Ecommerce Web Design',
  description:
    'Santa Barbara ecommerce web design and development for Shopify and custom Next.js stores. Real client work, phone checkout, and full CRM follow-up.',
  path,
  image: heroes.ecommerceWebDesign.src,
  imageWidth: heroes.ecommerceWebDesign.width,
  imageHeight: heroes.ecommerceWebDesign.height,
})

const faqs = [
  {
    question: 'What does Santa Barbara ecommerce web design include?',
    answer:
      'A storefront that can take money on a phone: catalog structure, product pages, checkout, shipping or pickup rules, speed work, schema, and a full CRM so orders and wholesale inquiries do not sit in an inbox. Shopify is common. Custom Next.js is used when the catalog or the configurator needs it.',
  },
  {
    question: 'Do you only build Shopify stores?',
    answer:
      'No. Shopify is a frequent fit. Cushion Foamz is a custom-cut foam store with a size configurator. GizzMoVest is a Next.js storefront on Cloudflare for molded cases and a custom-logo wine carrier. We pick the stack after we see inventory, fulfillment, and who updates the catalog.',
  },
  {
    question: 'Is this the same as the ecommerce industry page?',
    answer:
      'No. /industries/ecommerce is marketing for store owners. /services/ecommerce-websites is the store-build service. This page is the Santa Barbara ecommerce web design and development offer those searches should land on.',
  },
  {
    question: 'Will you publish revenue or traffic numbers?',
    answer:
      'Only when we have verified figures and the client has approved them. This page shows live storefronts and the real scope of the work. It does not invent sales lifts.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started on /get-started, or schedule a call. Bring the catalog, shipping rules, and the current store URL. The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Phone (805) 307-7600. Email info@sbmc.io.',
  },
]

export default function SantaBarbaraEcommerceWebDesignPage() {
  return (
    <MoneyPage
      path={path}
      title="Santa Barbara Ecommerce Web Design"
      description="Santa Barbara ecommerce web design and development for Shopify and custom Next.js stores."
      h1="Santa Barbara ecommerce web design"
      accent="ecommerce"
      lede="A store on the South Coast has to sell on a phone, state shipping or pickup before payment, and hand the order to someone who will actually fulfill it."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Santa Barbara ecommerce web design' },
      ]}
      image={heroes.ecommerceWebDesign}
      answer="Santa Barbara Marketing Co designs and builds ecommerce websites for Santa Barbara stores and makers. Work includes Shopify and custom Next.js storefronts, phone checkout, speed and conversion fixes, schema, and full CRM integration. Real examples are GizzMoVest in Goleta and Cushion Foamz in Santa Barbara. We do not invent revenue or traffic figures."
      facts={[
        { label: 'Offer', value: 'Ecommerce web design' },
        { label: 'Stacks', value: 'Shopify and Next.js' },
        { label: 'Office', value: '10 E Yanonali St Ste 150' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Santa Barbara ecommerce web design"
      serviceType="Ecommerce website design and development"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Stores we have already shipped</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            These are live client sites. The screenshots are the current
            homepages. Scope is what we built. Results we cannot verify stay off
            the page.
          </p>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <div>
              <BrowserMock
                src="/images/work/gizzmovest/desktop.webp"
                alt="Homepage of gizzmovest.com on a desktop browser, above the fold."
                width={1440}
                height={900}
                url="gizzmovest.com"
                caption="GizzMoVest in Goleta: molded cases, custom work, and a logo wine carrier."
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <p className="mt-4 text-lg leading-relaxed text-ink">
                Custom Next.js and Cloudflare build, ecommerce and B2B inquiry
                flow, technical and local SEO, schema, speed work, and full CRM
                integration.{' '}
                <Link href="/work/gizzmovest" className="text-ocean underline underline-offset-4">
                  Read the GizzMoVest case study
                </Link>
                .
              </p>
            </div>
            <div>
              <BrowserMock
                src="/images/work/cushion-foamz/desktop.webp"
                alt="Homepage of cushionfoamz.com on a desktop browser, above the fold."
                width={1440}
                height={900}
                url="cushionfoamz.com"
                caption="Cushion Foamz: custom-cut foam cushions ordered by size."
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <p className="mt-4 text-lg leading-relaxed text-ink">
                A Santa Barbara ecommerce storefront for indoor HR foam and
                outdoor Dry Fast foam, with a size-and-price path a buyer can
                finish on a phone. Same rule: real catalog, real checkout, no
                invented sales chart.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">What the build actually covers</Heading>
          <ScopeCards
            items={[
              {
                title: 'Shopify or custom Next.js',
                body: 'Shopify when inventory, payments, and a maintainable theme fit. Next.js on Cloudflare when the catalog, configurator, or migration needs a custom storefront.',
              },
              {
                title: 'Speed and conversion',
                body: 'Product images that do not wreck load time, variant pickers a thumb can hit, and a cart that states shipping, tax, and pickup before the card form.',
              },
              {
                title: 'Full CRM integration',
                body: 'Orders, wholesale inquiries, and abandoned questions land in our CRM with follow-up, instead of a personal inbox nobody checks after 5.',
              },
              {
                title: 'Schema and local proof',
                body: 'Product, Organization, and FAQ markup that matches the page. Pickup counters keep a local listing. National shipping catalogs do not fake a storefront pin.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="white">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <Heading as="h2">From tap to paid order</Heading>
              <p className="mt-4 text-lg leading-relaxed text-stone">
                Santa Barbara ecommerce development fails in the same places
                every time: a Shop button that opens a cart nobody maintains,
                product pages with missing sizes, and a checkout that stalls on
                State Street cellular. We fix that path before anyone buys more
                traffic.
              </p>
            </div>
            <ConversionPathVisual caption="The path we design for: find the store, trust the product page, finish the cart, and record the order in the full CRM." />
          </div>
          <div className="mt-12">
            <ComparisonTable
              caption="Which URL owns which ecommerce search"
              columns={['Search intent', 'Canonical page', 'What the other pages do']}
              rows={[
                [
                  'Santa Barbara ecommerce web design / development',
                  'This page',
                  'Service and industry pages link here with that phrase.',
                ],
                [
                  'Ecommerce website service, any city',
                  '/services/ecommerce-websites',
                  'Store-build methodology, not the Santa Barbara head term.',
                ],
                [
                  'Marketing for ecommerce stores',
                  '/industries/ecommerce',
                  'B2B marketing for store owners, not the website build.',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/services/ecommerce-websites', label: 'Ecommerce website service' },
              { href: '/industries/ecommerce', label: 'Ecommerce store marketing' },
              { href: '/services/web-design', label: 'Website design services' },
              { href: '/work/gizzmovest', label: 'GizzMoVest case study' },
              { href: '/santa-barbara-web-design', label: 'Santa Barbara web design' },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="cream">
        <Reveal>
          <Heading as="h2">Phone views of the same stores</Heading>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <figure>
              <Image
                src="/images/work/gizzmovest/mobile.webp"
                alt="Homepage of gizzmovest.com on a phone, above the fold."
                width={780}
                height={1688}
                className="h-auto w-full border border-rule"
              />
              <figcaption className="mt-3 text-base text-stone">
                GizzMoVest on a phone.
              </figcaption>
            </figure>
            <figure>
              <Image
                src="/images/work/cushion-foamz/mobile.webp"
                alt="Homepage of cushionfoamz.com on a phone, above the fold."
                width={780}
                height={1688}
                className="h-auto w-full border border-rule"
              />
              <figcaption className="mt-3 text-base text-stone">
                Cushion Foamz on a phone.
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
