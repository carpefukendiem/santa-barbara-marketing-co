import Link from 'next/link'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { AnswerFirst } from '@/components/seo/AnswerFirst'
import { JsonLd } from '@/components/seo/JsonLd'
import { CtaBand } from '@/components/sections/CtaBand'
import { FAQAccordion } from '@/components/ui/Accordion'
import { Heading } from '@/components/ui/Heading'
import { overviewLocations, locations } from '@/data/locations'
import { site } from '@/data/site'
import {
  breadcrumbSchema,
  faqPageSchema,
  serviceSchema,
  webPageSchema,
} from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/utils'

export const metadata = buildMetadata({
  title: 'Service Areas Across Santa Barbara County and the 805',
  description:
    'Santa Barbara Marketing Co serves Santa Barbara County, including Goleta, Santa Maria, Lompoc, and the Santa Ynez Valley, plus Ventura and SLO County.',
  path: '/service-areas',
})

const faqs = [
  {
    question: 'Do you only work in downtown Santa Barbara?',
    answer:
      'No. We are a service-area business covering Santa Barbara County, including North County (Santa Maria, Lompoc, Orcutt, Guadalupe) and the Santa Ynez Valley (Solvang, Buellton, Santa Ynez, Los Olivos, Ballard, Los Alamos). We also write city pages for Ventura, Ojai, and Paso Robles along the 101.',
  },
  {
    question: 'Do you have a walk-in office?',
    answer:
      'No walk-ins. Meetings are remote or on-site at your business. Our office is at 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

const cityServicePages = locations.filter(
  (location) => location.pageType !== 'overview',
)

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: '/service-areas',
            name: 'Service Areas in Santa Barbara County',
            description:
              'Marketing for businesses across Santa Barbara County.',
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Service Areas', path: '/service-areas' },
          ]),
          serviceSchema({
            name: 'Digital marketing across Santa Barbara County',
            serviceType: 'Digital marketing',
            description:
              'Websites, local SEO, Google Business Profile, ads, and CRM follow-up for Santa Barbara County businesses.',
            url: absoluteUrl('/service-areas'),
          }),
          faqPageSchema(faqs),
        ]}
      />
      <PageHero
        variant="simple"
        eyebrow="Service areas"
        title="We serve all of Santa Barbara County"
        accent="Santa Barbara County"
        subhead="From Ventura and Ojai through the South Coast, the Santa Ynez Valley, Paso Robles, and San Luis Obispo. One agency, honest geography."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Service Areas' },
        ]}
      />
      <AnswerFirst
        answer="Santa Barbara Marketing Co is based at 10 E Yanonali St Ste 150, Santa Barbara, CA 93101, and serves businesses across Santa Barbara County. City hubs cover Santa Barbara, Goleta, Montecito, Carpinteria, Santa Maria, Lompoc, Solvang, and the Santa Ynez Valley. Ventura, Ojai, Paso Robles, and San Luis Obispo have their own 101 corridor pages. The Local Lead Plan is $297/mo."
        facts={[
          { label: 'Base', value: 'Santa Barbara, CA' },
          { label: 'Coverage', value: 'Santa Barbara County' },
          { label: 'Plan', value: '$297/mo or $2,970/yr' },
          { label: 'Contact', value: '(805) 307-7600' },
        ]}
      />
      <Section bg="white">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl text-navy">City hubs</h2>
              <p className="mt-3 max-w-prose text-ink/80">
                Live pages with local detail for markets we write about as
                separate places, not swapped city names.
              </p>
              <ul className="mt-6 space-y-3">
                {overviewLocations.map((location) => (
                  <li key={location.slug}>
                    <Link
                      href={`/${location.slug}`}
                      className="tap-link text-lg text-navy underline-offset-4 hover:underline"
                    >
                      {location.city}
                    </Link>
                  </li>
                ))}
              </ul>
              <h3 className="mt-10 font-display text-2xl text-navy">
                City service pages
              </h3>
              <ul className="mt-4 space-y-2">
                {cityServicePages.map((location) => (
                  <li key={location.slug}>
                    <Link
                      href={`/${location.slug}`}
                      className="tap-link text-navy underline-offset-4 hover:underline"
                    >
                      {location.h1}
                    </Link>
                  </li>
                ))}
              </ul>
              <h3 className="mt-10 font-display text-2xl text-navy">
                Regional and commercial pages
              </h3>
              <ul className="mt-4 space-y-2">
                {(
                  [
                    ['/santa-barbara-ecommerce-web-design', 'Santa Barbara ecommerce web design'],
                    ['/santa-barbara-google-maps-seo', 'Santa Barbara Google Maps SEO'],
                    ['/central-coast-google-ads', 'Central Coast Google Ads'],
                    ['/walk-in-websites', 'Walk-In Websites'],
                  ] as const
                ).map(([href, label]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="tap-link text-navy underline-offset-4 hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl text-navy">
                County coverage
              </h2>
              <p className="mt-3 max-w-prose text-ink/80">
                Places we serve as a service-area business. Hub pages link above
                for the markets we have written in full. Smaller places in the
                list are covered from those hubs and from the county offer.
              </p>
              <ul className="mt-6 columns-1 gap-8 sm:columns-2">
                {site.areaServed
                  .filter((place) => place.type !== 'AdministrativeArea')
                  .map((place) => {
                    const hub = overviewLocations.find((location) => {
                      const city = place.name.replace(', CA', '')
                      return (
                        location.city === city ||
                        (city === 'Solvang' &&
                          location.slug ===
                            'santa-ynez-valley-digital-marketing') ||
                        (city === 'Buellton' &&
                          location.slug ===
                            'santa-ynez-valley-digital-marketing') ||
                        (city === 'Santa Ynez' &&
                          location.slug ===
                            'santa-ynez-valley-digital-marketing') ||
                        (city === 'Los Olivos' &&
                          location.slug ===
                            'santa-ynez-valley-digital-marketing') ||
                        (city === 'Orcutt' &&
                          location.slug === 'santa-maria-digital-marketing') ||
                        (city === 'Guadalupe' &&
                          location.slug === 'santa-maria-digital-marketing')
                      )
                    })
                    const corridorHref =
                      place.name === 'San Luis Obispo, CA'
                        ? '/san-luis-obispo-digital-marketing'
                        : place.name === 'Ventura, CA'
                          ? '/ventura-digital-marketing'
                          : place.name === 'Ojai, CA'
                            ? '/ojai-digital-marketing'
                            : place.name === 'Paso Robles, CA'
                              ? '/paso-robles-digital-marketing'
                              : place.name === 'Solvang, CA'
                                ? '/solvang-digital-marketing'
                                : undefined
                    return (
                      <li
                        key={place.name}
                        className="mb-2 break-inside-avoid text-ink"
                      >
                        {hub || corridorHref ? (
                          <Link
                            href={corridorHref ?? `/${hub?.slug}`}
                            className="tap-link text-navy underline-offset-4 hover:underline"
                          >
                            {place.name.replace(', CA', '')}
                          </Link>
                        ) : (
                          place.name.replace(', CA', '')
                        )}
                      </li>
                    )
                  })}
              </ul>
            </div>
          </div>
        </Reveal>
      </Section>
      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Questions about where we work</Heading>
          <FAQAccordion className="mt-10" items={faqs} />
        </Reveal>
      </Section>
      <CtaBand
        heading="Tell us where you actually win work."
        subline="A 20-Minute Call starts with geography you can defend, not a wish list."
      />
    </>
  )
}
