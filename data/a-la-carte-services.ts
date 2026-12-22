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
  metaTitle:
    'Local Citation Campaign | Done-for-You Listings for Santa Barbara Businesses',
  metaDescription:
    'White-glove citation building for Santa Barbara County. We lock your NAP, clean duplicates, and hand-build listings on the Big 4 plus 25 to 40 directories. $300 for 3 months, then $49/mo. You own the logins.',
  h1: 'Get found with the same name, address, and phone everywhere.',
  heroLede:
    'We lock your exact business name, address, phone, and hours, clean up old and duplicate listings, and hand-build fully optimized listings on Google, Apple, Bing, Yelp, and 25 to 40 high-authority, local, and niche directories. Every login is created in your name. $300 covers the full 3-month build, then $49/month keeps it that way from Day 91. Cancel anytime and keep everything.',
  dateModified: '2026-12-21',
  checkoutEnvKey: 'NEXT_PUBLIC_CITATION_CHECKOUT_URL',
  checkoutFallback: LOCAL_CITATION_CHECKOUT_URL,
  initialAmount: 300,
  maintenanceAmount: 49,
  billingDisclosure:
    '$300 today for your 3-month Local Citation Campaign, then $49/month ongoing maintenance starting in 90 days. Cancel anytime.',
  postCheckoutNote:
    'White-glove and done for you. Pay online, fill out one short intake form, and our Santa Barbara team handles the rest.',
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
      question: 'What is a local citation?',
      answer:
        'A citation is any online listing that shows your business name, address, and phone number, such as Google Business Profile, Apple Maps, Bing, Yelp, a local chamber directory, or a trade directory. When those details match everywhere, customers and search engines can trust they have the right business.',
    },
    {
      question: 'What is included in the $300 build?',
      answer:
        'The first 90 days cover the master NAP lock, the Master Optimization Kit, an existing listing and duplicate audit, 100% optimized submissions across the Tier 1 Big 4 plus 25 to 40 high-authority, local, and niche directories, 100% client-owned logins, and a branded SBMC Citation Proof Report.',
    },
    {
      question: 'Why does the build take 3 months?',
      answer:
        'Listings do not all go live on the same day. Some directories publish right away, and others review submissions by hand, which can take weeks. The 3-month window gives our team time to submit, follow up on verifications, check what went live, and deliver your Proof Report.',
    },
    {
      question: 'What if I already have listings or duplicates?',
      answer:
        'That is normal, and it is where we start. We audit your existing listings, flag duplicates and old details, and correct what we can so everything points back to your master record before new submissions go out.',
    },
    {
      question: 'Do I own the directory logins?',
      answer:
        'Yes. Every login is created in your name and listed in your Proof Report. If you cancel maintenance, the listings and the accounts stay with you.',
    },
    {
      question: 'Why is there a monthly fee if I own my listings?',
      answer:
        'Because maintenance is care, not rent. From Day 91, $49/month pays for monthly checks for changed details, duplicates, and suspensions, seasonal hours and photo updates, and a monthly health report. Cancel anytime and keep everything.',
    },
    {
      question: 'What if a directory asks me to verify by phone, email, or postcard?',
      answer:
        'Some directories require the business owner to confirm the listing. When that happens, we tell you exactly what to do, and we handle the follow-up once it is verified.',
    },
    {
      question: 'What if I move or change my phone number?',
      answer:
        'Tell us, and during maintenance we update your master record and your listings so the old details do not keep showing up or create new duplicates.',
    },
    {
      question: 'What happens right after I pay?',
      answer:
        'You complete a short Master NAP intake form with your legal or DBA name, address, phone, hours, and website. Then our Santa Barbara team takes it from there, white-glove.',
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
