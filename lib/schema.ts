import { ADDONS } from '@/lib/addons';
import {
  checkoutUrlFor,
  localCitationCampaign,
  type ALaCarteService,
} from '@/data/a-la-carte-services';
import { pricingPlan } from '@/data/pricing';
import { ppcManagement } from '@/data/ppc-management';
import {
  founderSameAsLinks,
  organizationSameAsLinks,
  site,
} from '@/data/site';
import { absoluteUrl } from './utils';

export type JsonLd = Record<string, unknown>;

export function organizationId(): string {
  return `${site.url}/#organization`;
}

export function businessId(): string {
  return `${site.url}/#business`;
}

export function websiteId(): string {
  return `${site.url}/#website`;
}

export function personId(): string {
  return `${site.url}/about#ruben-ruiz`;
}

export function localLeadPlanId(): string {
  return `${site.url}/pricing#local-lead-plan`;
}

export function offerCatalogId(): string {
  return `${site.url}/pricing#catalog`;
}

function postalAddress(): JsonLd {
  return {
    '@type': 'PostalAddress',
    addressLocality: site.address.addressLocality,
    addressRegion: site.address.addressRegion,
    postalCode: site.address.postalCode,
    addressCountry: site.address.addressCountry,
  };
}

function areaServedNodes(
  places: ReadonlyArray<{ type: string; name: string }> = site.areaServed,
): JsonLd[] {
  return places.map((place) => ({
    '@type': place.type,
    name: place.name,
  }));
}

function reserveAction(): JsonLd {
  return {
    '@type': 'ReserveAction',
    name: 'Schedule a call',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${site.url}/book-a-call`,
      actionPlatform: [
        'http://schema.org/DesktopWebPlatform',
        'http://schema.org/MobileWebPlatform',
      ],
    },
  };
}

/** Official 24/7 hours for LocalBusiness / ProfessionalService JSON-LD. */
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
  };
}

/**
 * Industry Service.name helper. Labels that already end with "Marketing"
 * (case-insensitive) stay unchanged so JSON-LD never emits "marketing marketing".
 */
export function industryServiceName(industryName: string): string {
  const trimmed = industryName.trim();
  if (/marketing$/i.test(trimmed)) return trimmed;
  return `${trimmed} marketing`;
}

/** Collapse repeated "marketing marketing" while keeping the first token's casing. */
export function dedupeMarketingServiceName(name: string): string {
  return name.replace(/(\bmarketing\b)(?:\s+marketing\b)+/gi, '$1');
}

/** Organization node. Stable @id referenced site-wide. */
export function organizationSchema(): JsonLd {
  return {
    '@type': 'Organization',
    '@id': organizationId(),
    name: site.name,
    alternateName: [...site.alternateNames],
    url: site.url,
    logo: absoluteUrl('/images/brand/sbmc-logo.png'),
    email: site.email,
    telephone: site.phone,
    foundingDate: site.founded,
    founder: { '@id': personId() },
    sameAs: organizationSameAsLinks(),
    potentialAction: reserveAction(),
  };
}

/**
 * Single ProfessionalService / LocalBusiness entity for the agency.
 * Service-area business: city-level address only, full county areaServed.
 */
export function businessSchema(): JsonLd {
  return {
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': businessId(),
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    image: absoluteUrl('/images/brand/og-default.png'),
    logo: absoluteUrl('/images/brand/sbmc-logo.png'),
    priceRange: `$${pricingPlan.monthlyAmount}/mo`,
    knowsLanguage: ['en', 'es'],
    parentOrganization: { '@id': organizationId() },
    address: postalAddress(),
    areaServed: areaServedNodes(),
    knowsAbout: [
      'Local SEO',
      'Google Business Profile',
      'Website design',
      'Google Ads',
      'Meta ads',
      'CRM and marketing automation',
      'E-commerce websites',
    ],
    sameAs: organizationSameAsLinks(),
    hasOfferCatalog: { '@id': offerCatalogId() },
    openingHoursSpecification: hours24x7(),
    potentialAction: reserveAction(),
  };
}

export function websiteSchema(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': websiteId(),
    url: site.url,
    name: site.name,
    inLanguage: 'en-US',
    publisher: { '@id': organizationId() },
    description: site.description,
  };
}

/** Sitewide graph for layout / SiteChrome (every public page). */
export function sitewideGraph(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@graph': [organizationSchema(), businessSchema(), websiteSchema()],
  };
}

export function personSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId(),
    name: site.founder.name,
    jobTitle: site.founder.jobTitle,
    worksFor: { '@id': organizationId() },
    knowsLanguage: ['en', 'es'],
    description: site.founder.description,
    url: absoluteUrl('/about/ruben-ruiz'),
    sameAs: founderSameAsLinks(),
  };
}

function money(amount: number): string {
  return amount.toFixed(2);
}

/** The Local Lead Plan Service + Offers (monthly / yearly) and AI add-on Offers. */
export function ppcManagementOfferId(): string {
  return `${site.url}${ppcManagement.href}#offer`;
}

/** Google Ads / PPC management Service + Offer ($150/mo). Ad spend is separate. */
export function ppcManagementServiceSchema(): JsonLd {
  const price = money(ppcManagement.monthlyAmount);
  const url = absoluteUrl(ppcManagement.href);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: ppcManagement.serviceName,
    serviceType: ppcManagement.schemaServiceType,
    description: ppcManagement.offerDescription,
    url,
    provider: { '@id': businessId() },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Santa Barbara County, CA',
    },
    offers: {
      '@type': 'Offer',
      '@id': ppcManagementOfferId(),
      name: `${ppcManagement.name} (monthly)`,
      description: ppcManagement.offerDescription,
      price,
      priceCurrency: 'USD',
      url,
      availability: 'https://schema.org/InStock',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price,
        priceCurrency: 'USD',
        unitCode: 'MON',
        unitText: 'month',
        billingDuration: 'P1M',
      },
    },
  };
}

export function localCitationCampaignOfferIds(): {
  build: string;
  maintenance: string;
} {
  const url = absoluteUrl(localCitationCampaign.href);
  return {
    build: `${url}#offer-build`,
    maintenance: `${url}#offer-maintenance`,
  };
}

function citationCheckoutAbsoluteUrl(): string {
  const checkout = checkoutUrlFor(localCitationCampaign);
  if (/^https?:\/\//i.test(checkout)) return checkout;
  return absoluteUrl(checkout);
}

/** Local Citation Campaign Service + Offers ($300 / 3 months, then $49/mo). */
export function localCitationCampaignServiceSchema(): JsonLd {
  const url = absoluteUrl(localCitationCampaign.href);
  const offerIds = localCitationCampaignOfferIds();
  const checkoutUrl = citationCheckoutAbsoluteUrl();
  const build = localCitationCampaign.offers[0];
  const maintenance = localCitationCampaign.offers[1];
  if (!build || !maintenance) {
    throw new Error('Local Citation Campaign offers are incomplete.');
  }
  const buildPrice = money(build.price);
  const maintenancePrice = money(maintenance.price);

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: localCitationCampaign.name,
    serviceType: localCitationCampaign.schemaServiceType,
    description: localCitationCampaign.schemaDescription,
    url,
    provider: { '@id': businessId() },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Santa Barbara County, CA',
    },
    offers: [
      {
        '@type': 'Offer',
        '@id': offerIds.build,
        name: build.name,
        description: localCitationCampaign.billingDisclosure,
        price: buildPrice,
        priceCurrency: 'USD',
        url: checkoutUrl,
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: buildPrice,
          priceCurrency: 'USD',
          billingDuration: build.billingDuration,
          unitText: build.unitText,
        },
      },
      {
        '@type': 'Offer',
        '@id': offerIds.maintenance,
        name: maintenance.name,
        description:
          'Ongoing citation maintenance starting Day 91. Cancel anytime.',
        price: maintenancePrice,
        priceCurrency: 'USD',
        url: checkoutUrl,
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: maintenancePrice,
          priceCurrency: 'USD',
          unitCode: maintenance.unitCode,
          unitText: maintenance.unitText,
          billingDuration: maintenance.billingDuration,
        },
      },
    ],
  };
}

function checkoutAbsoluteUrl(service: ALaCarteService): string {
  const checkout = checkoutUrlFor(service);
  if (/^https?:\/\//i.test(checkout)) return checkout;
  return absoluteUrl(checkout);
}

/** Generic à la carte Service + Offer JSON-LD. */
export function aLaCarteServiceSchema(service: ALaCarteService): JsonLd {
  const url = absoluteUrl(service.href);
  const checkoutUrl = checkoutAbsoluteUrl(service);

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.name,
    serviceType: service.schemaServiceType,
    description: service.schemaDescription,
    url,
    provider: { '@id': businessId() },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Santa Barbara County, CA',
    },
    offers: service.offers.map((offer, index) => {
      const price = money(offer.price);
      return {
        '@type': 'Offer',
        '@id': `${url}#offer-${index + 1}`,
        name: offer.name,
        description: service.billingDisclosure,
        price,
        priceCurrency: 'USD',
        url: checkoutUrl,
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price,
          priceCurrency: 'USD',
          ...(offer.billingDuration
            ? { billingDuration: offer.billingDuration }
            : {}),
          ...(offer.unitText ? { unitText: offer.unitText } : {}),
          ...(offer.unitCode ? { unitCode: offer.unitCode } : {}),
        },
      };
    }),
  };
}

export function localLeadPlanSchema(): JsonLd {
  const monthly = money(pricingPlan.monthlyAmount);
  const yearly = money(pricingPlan.annualAmount);
  const voice = money(ADDONS.voice_ai.monthlyAmount);
  const chat = money(ADDONS.chat_ai.monthlyAmount);
  const ppc = money(ppcManagement.monthlyAmount);

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': localLeadPlanId(),
    name: pricingPlan.name,
    serviceType:
      'Local marketing system: website, local SEO, Google Business Profile, full CRM and follow-up',
    provider: { '@id': businessId() },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Santa Barbara County, CA',
    },
    offers: [
      {
        '@type': 'Offer',
        name: 'Monthly',
        price: monthly,
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: monthly,
          priceCurrency: 'USD',
          billingDuration: 'P1M',
          unitText: 'month',
        },
        url: absoluteUrl('/pricing'),
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: 'Yearly (2 months free)',
        price: yearly,
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: yearly,
          priceCurrency: 'USD',
          billingDuration: 'P1Y',
          unitText: 'year',
        },
        url: absoluteUrl('/pricing'),
        availability: 'https://schema.org/InStock',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      '@id': offerCatalogId(),
      name: 'Add-ons',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: ADDONS.voice_ai.name },
          price: voice,
          priceCurrency: 'USD',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: voice,
            priceCurrency: 'USD',
            billingDuration: 'P1M',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: ADDONS.chat_ai.name },
          price: chat,
          priceCurrency: 'USD',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: chat,
            priceCurrency: 'USD',
            billingDuration: 'P1M',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: ppcManagement.name,
            url: absoluteUrl(ppcManagement.href),
          },
          description: ppcManagement.offerDescription,
          price: ppc,
          priceCurrency: 'USD',
          url: absoluteUrl(ppcManagement.href),
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: ppc,
            priceCurrency: 'USD',
            unitCode: 'MON',
            unitText: 'month',
            billingDuration: 'P1M',
          },
        },
      ],
    },
  };
}

export function webPageSchema(input: {
  path: string;
  name: string;
  description?: string;
  dateModified?: string;
  inLanguage?: string;
  type?: 'WebPage' | 'AboutPage';
}): JsonLd {
  const url = absoluteUrl(input.path);
  return {
    '@context': 'https://schema.org',
    '@type': input.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: input.name,
    ...(input.description ? { description: input.description } : {}),
    inLanguage: input.inLanguage ?? 'en-US',
    isPartOf: { '@id': websiteId() },
    about: { '@id': businessId() },
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
  };
}

const CORRIDOR_SERVICE_NAMES: Record<string, string> = {
  'ventura-digital-marketing': 'Ventura digital marketing',
  'ventura-seo': 'Ventura SEO company',
  'ventura-web-design': 'Ventura web design',
  'ojai-digital-marketing': 'Ojai digital marketing',
  'paso-robles-digital-marketing': 'Paso Robles digital marketing',
  'solvang-digital-marketing': 'Solvang digital marketing',
}

export function locationServiceName(input: {
  slug: string
  city: string
  pageType: string
  h1: string
}): string {
  if (input.slug === 'central-coast-marketing') {
    return 'Central Coast marketing'
  }
  const corridorName = CORRIDOR_SERVICE_NAMES[input.slug]
  if (corridorName) {
    return corridorName
  }
  if (input.pageType === 'overview') {
    return `Website design and local SEO in ${input.city}`
  }
  return input.h1
}

export function serviceSchema(input: {
  name: string;
  serviceType: string;
  description: string;
  url: string;
  areaServed?: ReadonlyArray<{ type: string; name: string }>;
  inLanguage?: string;
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: dedupeMarketingServiceName(input.name),
    serviceType: input.serviceType,
    description: input.description,
    url: input.url,
    provider: { '@id': businessId() },
    areaServed: areaServedNodes(input.areaServed ?? site.areaServed),
    offers: { '@id': localLeadPlanId() },
    ...(input.inLanguage ? { inLanguage: input.inLanguage } : {}),
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; path: string }>,
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqPageSchema(
  faqs: Array<{ question: string; answer: string }>,
  inLanguage?: string,
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...(inLanguage ? { inLanguage } : {}),
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function articleSchema(input: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  image?: string;
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    author: { '@id': personId() },
    publisher: { '@id': organizationId() },
    image: input.image ?? absoluteUrl('/images/brand/og-default.png'),
    mainEntityOfPage: input.url,
  };
}

export function techArticleSchema(input: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  image?: string;
}): JsonLd {
  return {
    ...articleSchema(input),
    '@type': 'TechArticle',
  };
}

export function webApplicationSchema(input: {
  path: string;
  name: string;
  description: string;
}): JsonLd {
  const url = absoluteUrl(input.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: input.name,
    url,
    description: input.description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript for live estimates',
    offers: {
      '@type': 'Offer',
      price: 0,
      priceCurrency: 'USD',
    },
    provider: { '@id': businessId() },
    isPartOf: { '@id': websiteId() },
  };
}

/** @deprecated Use businessSchema / sitewideGraph. Kept as alias during migration. */
export function localBusinessSchema(): JsonLd {
  return businessSchema();
}

/** @deprecated Prefer serviceSchema + sitewide business @id. */
export function professionalServiceSchema(input: {
  name: string;
  description: string;
  url: string;
  image?: string;
}): JsonLd {
  return serviceSchema({
    name: input.name,
    serviceType: 'Digital marketing',
    description: input.description,
    url: input.url,
  });
}
