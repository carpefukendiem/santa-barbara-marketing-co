/**
 * White-glove / à la carte services.
 *
 * Add a service here first. Pages, homepage cards, nav, sitemap, and schema
 * read from this list so layouts do not need a rewrite for the next offer.
 *
 * Checkout URL slot (one place per service):
 * 1. Optional NEXT_PUBLIC_* env override.
 * 2. Otherwise the live payment link default below is used.
 *
 * Local Citation Campaign:
 *   env:     NEXT_PUBLIC_CITATION_CHECKOUT_URL
 *   default: https://link.sbmc.io/payment-link/6b28d5f7a17ab0498e057eee
 */

export const LOCAL_CITATION_CHECKOUT_URL =
  'https://link.sbmc.io/payment-link/6b28d5f7a17ab0498e057eee';

export type ALaCarteOffer = {
  name: string;
  price: number;
  priceCurrency: 'USD';
  billingDuration?: string;
  unitText?: string;
  unitCode?: string;
};

export type ALaCarteFaq = {
  question: string;
  answer: string;
};

export type ALaCarteService = {
  slug: string;
  href: string;
  name: string;
  shortName: string;
  navLabel: string;
  cardBlurb: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroLede: string;
  dateModified: string;
  /** Documented env key for the live checkout URL. */
  checkoutEnvKey: string;
  /** Used when the env override is unset. */
  checkoutFallback: string;
  initialAmount: number;
  maintenanceAmount: number;
  billingDisclosure: string;
  postCheckoutNote: string;
  schemaServiceType: string;
  schemaDescription: string;
  offers: ALaCarteOffer[];
  faqs: ALaCarteFaq[];
};

export function resolveCheckoutUrl(
  envValue: string | undefined,
  fallback: string,
): string {
  const trimmed = envValue?.trim();
  return trimmed ? trimmed : fallback;
}

export const localCitationCampaign: ALaCarteService = {
  slug: 'local-citation-campaign',
  href: '/services/local-citation-campaign',
  name: 'Local Citation Campaign',
  shortName: 'Local Citation Campaign',
  navLabel: 'Local Citation Campaign',
  cardBlurb:
    'A done-for-you 3-month citation build for $300, then $49/mo maintenance. You own the logins.',
  metaTitle: 'Local Citation Campaign for Santa Barbara Businesses',
  metaDescription:
    'Lock your NAP, clean duplicates, and submit optimized listings across the Big 4 plus 25 to 40 directories. $300 for 3 months, then $49/mo. You own the logins.',
  h1: 'Lock your listings. Keep the logins.',
  heroLede:
    'A done-for-you Local Citation Campaign for Santa Barbara County businesses. Online checkout just kicks it off. After a quick Master NAP intake, our local Santa Barbara team handles every audit, optimization, directory submission, verification follow-up, and monthly check white-glove.',
  dateModified: '2026-12-21',
  checkoutEnvKey: 'NEXT_PUBLIC_CITATION_CHECKOUT_URL',
  checkoutFallback: LOCAL_CITATION_CHECKOUT_URL,
  initialAmount: 300,
  maintenanceAmount: 49,
  billingDisclosure:
    '$300 today for your 3-month Local Citation Campaign, then $49/month ongoing maintenance starting in 90 days. Cancel anytime.',
  postCheckoutNote:
    'Online checkout just kicks it off. Right after payment you complete a quick Master NAP intake form, then our team handles the 3-month campaign white-glove.',
  schemaServiceType: 'Local citation building and NAP consistency',
  schemaDescription:
    'Done-for-you three-month local citation build with master NAP lock, listing audit, and optimized directory submissions, then optional ongoing citation maintenance.',
  offers: [
    {
      name: '3-month Local Citation Campaign',
      price: 300,
      priceCurrency: 'USD',
      billingDuration: 'P3M',
      unitText: '3 months',
    },
    {
      name: 'Ongoing citation maintenance',
      price: 49,
      priceCurrency: 'USD',
      billingDuration: 'P1M',
      unitText: 'month',
      unitCode: 'MON',
    },
  ],
  faqs: [
    {
      question: 'What is included in the $300 build?',
      answer:
        'The first 90 days cover the master NAP lock, the Master Optimization Kit, an existing listing and duplicate audit, 100% optimized submissions across the Tier 1 Big 4 plus 25 to 40 high-authority, local, and niche directories, 100% client-owned logins, and a branded SBMC Citation Proof Report.',
    },
    {
      question: 'What happens right after I pay?',
      answer:
        'Checkout opens the Local Citation Campaign payment link and just kicks the work off. After payment you complete a quick Master NAP intake form so we can lock the legal or DBA name, address, phone, hours, and website URL. Then our Santa Barbara team handles the audit, optimization, submissions, and follow-up white-glove.',
    },
    {
      question: 'What happens on Day 91?',
      answer:
        'The campaign rolls into $49/month ongoing citation maintenance. That covers monthly NAP drift, duplicate, and suspension checks, seasonal hours and photo updates, and a monthly citation health report. You can cancel anytime.',
    },
    {
      question: 'Do I own the directory logins?',
      answer:
        'Yes. Every login is created in your name. There is no rented directory lock-in. If you cancel maintenance, the listings and the accounts stay with you.',
    },
    {
      question: 'Is this the same as The Local Lead Plan?',
      answer:
        'No. The Local Lead Plan is the flagship monthly system: website, local SEO, Google Business Profile work, and a full CRM, at $297/mo or $2,970/yr. The Local Citation Campaign is a focused, done-for-you citation project you can book on its own.',
    },
    {
      question: 'Will citations guarantee a Map Pack ranking?',
      answer:
        'No. Citations help directories and search engines agree on who you are. Rankings still depend on proximity, prominence, reviews, and the website. We will not promise a number-one position.',
    },
  ],
};

export const aLaCarteServices: ALaCarteService[] = [localCitationCampaign];

export function getALaCarteService(slug: string): ALaCarteService | undefined {
  return aLaCarteServices.find((service) => service.slug === slug);
}

/** Live checkout URL for a service, with the documented fallback. */
export function checkoutUrlFor(service: ALaCarteService): string {
  switch (service.slug) {
    case 'local-citation-campaign':
      return resolveCheckoutUrl(
        process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL,
        service.checkoutFallback,
      );
    default:
      return service.checkoutFallback;
  }
}

export function isExternalCheckoutUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}
