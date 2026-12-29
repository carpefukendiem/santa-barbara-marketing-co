// Real client data only. Do not invent entries, metrics, quotes, or logos.
// Screenshots live in data/workShots.ts, produced from the live sites.

import { workShots, type WorkShot } from '@/data/workShots';

export type { WorkShot };

export type CaseStudyMetric = {
  label: string;
  value?: string;
  note?: string;
};

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  /** Display location, as specific as the public record allows. */
  location: string;
  /** City used in LocalBusiness schema. */
  city: string;
  servicesUsed: string[];
  summary: string;
  seoTitle?: string;
  seoDescription?: string;
  h1?: string;
  liveUrl?: string;
  status: 'active' | 'delivered';
  isPlaceholder?: boolean;
};

const TODO = /TODO_METRIC|TODO_CONFIRM/;

export function isTodoField(value?: string): boolean {
  return Boolean(value && TODO.test(value));
}

export function visibleMetrics(metrics?: CaseStudyMetric[]): CaseStudyMetric[] {
  if (!metrics?.length) return [];
  if (metrics.some((metric) => isTodoField(metric.label) || isTodoField(metric.value) || isTodoField(metric.note))) {
    return [];
  }
  return metrics.filter((metric) => Boolean(metric.value) && !isTodoField(metric.value));
}

const SERVICE_SLUGS: Record<string, string> = {
  Website: 'web-design',
  'Local SEO': 'local-seo',
  'Full CRM': 'marketing-automation',
  'Google Ads': 'google-ads',
};

export function serviceSlugFromName(name: string): string | undefined {
  return SERVICE_SLUGS[name];
}

const coreServices = ['Website', 'Local SEO', 'Full CRM'] as const;

export const caseStudies: CaseStudy[] = [
  {
    slug: 'enso-mma',
    client: 'Enso MMA',
    industry: 'Martial Arts',
    location: 'Santa Barbara',
    city: 'Santa Barbara',
    servicesUsed: [...coreServices],
    summary:
      'A Santa Barbara martial arts gym. We built the site, the local search foundation, and follow-up on a full CRM.',
    seoTitle: 'Enso MMA Case Study: Website, Local SEO, and CRM',
    seoDescription:
      'Enso MMA in Santa Barbara, a local martial arts gym. Santa Barbara Marketing Co built the site, the local search foundation, and follow-up on a full CRM.',
    h1: 'Enso MMA website and local SEO case study',
    liveUrl: 'https://ensomma.com',
    status: 'active',
  },
  {
    slug: '101-jiu-jitsu-kickboxing',
    client: '101 Jiu Jitsu & Kickboxing',
    industry: 'Martial Arts',
    location: 'Goleta',
    city: 'Goleta',
    servicesUsed: [...coreServices, 'Google Ads'],
    summary:
      'A Goleta gym for jiu jitsu and kickboxing. We moved the site to Next.js, rebuilt the schedule and offer pages, and ran local SEO plus a Google Ads campaign for a summer membership special.',
    liveUrl: 'https://101jiujitsugoleta.com',
    status: 'active',
  },
  {
    slug: 'donahue-inspection',
    client: 'Donahue Inspection',
    industry: 'Inspections & Pest Control',
    location: 'Santa Barbara',
    city: 'Santa Barbara',
    servicesUsed: [...coreServices],
    summary:
      'Termite inspections, real estate reports, rodent work, and pest service across Santa Barbara County. License PR-8500. We built the site and the local search system around that work.',
    liveUrl: 'https://www.donahueinspections.com/',
    status: 'active',
  },
  {
    slug: 'mission-sanitation',
    client: 'Mission Sanitation',
    industry: 'Portable Restroom Rentals',
    location: 'Solvang',
    city: 'Solvang',
    servicesUsed: [...coreServices],
    summary:
      'Portable restroom rentals in the Santa Ynez Valley. Chat leads on the site reach the owner by text the moment they come in.',
    liveUrl: 'https://missionsanitation.net',
    status: 'active',
  },
  {
    slug: 'freds-upholstery',
    client: "Fred's Upholstery",
    industry: 'Upholstery',
    location: 'Santa Barbara',
    city: 'Santa Barbara',
    servicesUsed: [...coreServices],
    summary:
      'A family upholstery shop at 132 Garden Street. The site has a page for every service. Verified map ranks and search numbers are on the full case study.',
    liveUrl: 'https://fredsupholstery.com',
    status: 'active',
  },
  {
    slug: 'montecito-electric',
    client: 'Montecito Electric',
    industry: 'Electrical Contractor',
    location: 'Montecito',
    city: 'Montecito',
    servicesUsed: [...coreServices],
    summary:
      'An electrical contractor in Montecito, established in 1985. The site is three pages, scoped to repair work, and built around the company photography.',
    liveUrl: 'https://montecito-electric.vercel.app',
    status: 'delivered',
  },
  {
    slug: 'junk-dogs',
    client: 'Junk Dogs',
    industry: 'Junk Removal',
    location: 'Santa Barbara',
    city: 'Santa Barbara',
    servicesUsed: [...coreServices],
    summary:
      'Junk removal in the Santa Barbara area. We built the site and run monthly local SEO with follow-up on a full CRM.',
    seoTitle: 'Junk Dogs Case Study: Website, Local SEO, and CRM',
    seoDescription:
      'Junk Dogs in Santa Barbara, junk removal in the Santa Barbara area. We built the site and run monthly local SEO with follow-up on a full CRM. See the work.',
    h1: 'Junk Dogs website and local SEO case study',
    liveUrl: 'https://www.junkdogss.com/',
    status: 'active',
  },
  {
    slug: 'royal-latin-dance-cup',
    client: 'Royal Latin Dance Cup',
    industry: 'Dance Competition',
    location: 'Santa Barbara',
    city: 'Santa Barbara',
    servicesUsed: [...coreServices],
    summary:
      'A dance competition site the organizers can update each season. The next dates published on the site are April 15 to 18, 2027.',
    liveUrl: 'https://www.royallatindancecup.com/',
    status: 'active',
  },
  {
    slug: 'glow-installations',
    client: 'Glow Installations',
    industry: 'Holiday Lighting',
    location: 'Central Coast',
    city: 'Santa Barbara',
    servicesUsed: [...coreServices],
    summary:
      'Holiday lighting for homes and businesses from the Santa Ynez Valley through Santa Barbara and Montecito. We rebuilt the site in Next.js.',
    liveUrl: 'https://www.glowinstallations.com/',
    status: 'delivered',
  },
  {
    slug: 'eagle-demolition',
    client: 'Eagle Demolition',
    industry: 'Demolition',
    location: 'Santa Barbara',
    city: 'Santa Barbara',
    servicesUsed: [...coreServices],
    summary:
      'Commercial and residential demolition, roof removal, and job-site cleanup in Santa Barbara. The company has been at this work since 1992.',
    liveUrl: 'https://www.eagledemolition.com/',
    status: 'active',
  },
  {
    slug: 'mastercraft-motors',
    client: 'Mastercraft Motors',
    industry: 'Auto Body & Repair',
    location: 'Santa Barbara',
    city: 'Santa Barbara',
    servicesUsed: [...coreServices],
    summary:
      'Auto body and mechanical repair at 435 E. Haley Street. The site had been lost for about a year. We brought it back and rebuilt it.',
    liveUrl: 'https://mastercraftmotors.com/',
    status: 'active',
  },
  {
    slug: 'the-tint-factory',
    client: 'The Tint Factory',
    industry: 'Auto Window Tinting',
    location: 'Santa Barbara',
    city: 'Santa Barbara',
    servicesUsed: [...coreServices],
    summary:
      'Vehicle window tinting on South Milpas Street in Santa Barbara.',
    seoTitle: 'The Tint Factory Case Study: Window Tint Website',
    seoDescription:
      'The Tint Factory in Santa Barbara, vehicle window tinting on South Milpas Street. See the website Santa Barbara Marketing Co built for the shop. View it.',
    h1: 'The Tint Factory window tint website case study',
    liveUrl: 'https://autotintfactory.com/',
    status: 'active',
  },
  {
    slug: 'happys-collision-center',
    client: "Happy's Collision Center",
    industry: 'Collision Repair',
    location: 'Santa Barbara',
    city: 'Santa Barbara',
    servicesUsed: [...coreServices],
    summary:
      'Collision repair in Santa Barbara, with estimates, insurance coordination, and a site built for that work.',
    liveUrl: 'https://www.happyscollisioncenter.com/',
    status: 'active',
  },
  {
    slug: 'bright-delivery-and-install',
    client: 'Bright Delivery and Install',
    industry: 'Delivery & Installation',
    location: 'Santa Barbara',
    city: 'Santa Barbara',
    servicesUsed: [...coreServices],
    summary:
      'Receiving, storage, white-glove delivery, and installation in Santa Barbara, including furniture assembly and crating.',
    liveUrl: 'https://brightdeliveryandinstall.com/',
    status: 'active',
  },
  {
    slug: 'paragon-jiu-jitsu',
    client: 'Paragon Jiu Jitsu',
    industry: 'Brazilian Jiu Jitsu',
    location: 'Santa Barbara',
    city: 'Santa Barbara',
    servicesUsed: [...coreServices],
    summary:
      'Brazilian jiu jitsu, boxing, kickboxing, and wrestling at the Santa Barbara academy on North Salsipuedes Street.',
    liveUrl: 'https://paragonbjj.com/santa-barbara/',
    status: 'active',
  },
  {
    slug: 'gizzmovest',
    client: 'GizzMoVest',
    industry: 'Manufacturing',
    location: 'Goleta',
    city: 'Goleta',
    servicesUsed: ['Website', 'Local SEO', 'Full CRM'],
    summary:
      'GizzMoVest LLC in Goleta makes molded cases, covers, and holsters, and offers a custom-logo wine carrier. We built the Next.js site, ecommerce and B2B inquiry flow, SEO, schema, speed, and full CRM.',
    liveUrl: 'https://gizzmovest.com',
    status: 'active',
  },
  {
    slug: 'cushion-foamz',
    client: 'Cushion Foamz',
    industry: 'Ecommerce',
    location: 'Santa Barbara',
    city: 'Santa Barbara',
    servicesUsed: ['Website', 'Local SEO', 'Full CRM'],
    summary:
      'Custom-cut foam cushions sold online from Santa Barbara. The store prices indoor and outdoor foam by size and ships cut-to-order pieces.',
    liveUrl: 'https://www.cushionfoamz.com/',
    status: 'active',
  },
  {
    slug: 'montecito-executive',
    client: 'Montecito Executive',
    industry: 'Business Services',
    location: 'Montecito',
    city: 'Montecito',
    servicesUsed: [...coreServices],
    summary:
      'Notary, copies, shipping, mailboxes, and related business services at 1482 East Valley Road in Montecito.',
    seoTitle: 'Montecito Executive Case Study: Business Services',
    seoDescription:
      'Montecito Executive in Montecito. Notary, copies, shipping, mailboxes, and related business services at 1482 East Valley Road in Montecito. See the site.',
    h1: 'Montecito Executive website case study',
    liveUrl: 'https://montecitoexecutive.com/',
    status: 'active',
  },
];

export const hasCaseStudies = caseStudies.length > 0;

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function shotsFor(slug: string): { desktop?: WorkShot; mobile?: WorkShot } | undefined {
  return workShots[slug];
}
