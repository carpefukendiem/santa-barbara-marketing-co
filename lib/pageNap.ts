import { site } from '@/data/site'
import type { JsonLd } from '@/lib/schema'
import { businessId, organizationId } from '@/lib/schema'

/** Official NAP used on new money pages. Sitewide schema stays city-level. */
export const officialNap = {
  streetAddress: '10 E Yanonali St Ste 150',
  addressLocality: 'Santa Barbara',
  addressRegion: 'CA',
  postalCode: '93101',
  addressCountry: 'US',
  telephone: '(805) 307-7600',
  email: 'info@sbmc.io',
  hours: '24/7',
  founded: '2026',
} as const

export function officialPostalAddress(): JsonLd {
  return {
    '@type': 'PostalAddress',
    streetAddress: officialNap.streetAddress,
    addressLocality: officialNap.addressLocality,
    addressRegion: officialNap.addressRegion,
    postalCode: officialNap.postalCode,
    addressCountry: officialNap.addressCountry,
  }
}

export function hours24x7(): JsonLd {
  return {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '00:00',
    closes: '23:59',
  }
}

/** Page-level ProfessionalService node with the official street NAP. */
export function pageBusinessSchema(input: {
  url: string
  description: string
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': `${input.url}#localbusiness`,
    name: site.name,
    description: input.description,
    url: input.url,
    telephone: officialNap.telephone,
    email: officialNap.email,
    foundingDate: officialNap.founded,
    address: officialPostalAddress(),
    openingHoursSpecification: hours24x7(),
    parentOrganization: { '@id': organizationId() },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Santa Barbara County, CA',
    },
    provider: { '@id': businessId() },
  }
}
