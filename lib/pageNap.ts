import { site } from '@/data/site'
import type { JsonLd } from '@/lib/schema'
import { businessId, hours24x7, organizationId } from '@/lib/schema'

export { hours24x7 }

/** Official NAP used on money-page copy and llms files. Sitewide schema stays city-level. */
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

/**
 * Canonical ProfessionalService node. Reuses the sitewide @id so pages never
 * emit a second LocalBusiness with a conflicting address.
 */
export function pageBusinessSchema(input: {
  url: string
  description: string
  inLanguage?: string
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': businessId(),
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
    ...(input.inLanguage ? { inLanguage: input.inLanguage } : {}),
  }
}
