/**
 * White-glove / à la carte services.
 *
 * Add a service here first. Pages, homepage cards, nav, sitemap, and schema
 * read from this list so layouts do not need a rewrite for the next offer.
 *
 * Checkout URL slot (one place per service):
 * 1. Optional NEXT_PUBLIC_* env override.
 * 2. Otherwise the documented fallback is used.
 *
 * Local Citation Campaign:
 *   env:     NEXT_PUBLIC_CITATION_CHECKOUT_URL
 *   default: https://link.sbmc.io/payment-link/6b28d5f7a17ab0498e057eee
 *
 * New à la carte offers default to /get-started?service=<slug> until a live
 * payment link is added.
 */

export const LOCAL_CITATION_CHECKOUT_URL =
  'https://link.sbmc.io/payment-link/6b28d5f7a17ab0498e057eee';

export type ALaCarteTheme =
  | 'citation'
  | 'google-ads'
  | 'social-ads'
  | 'local-seo-technical'
  | 'website-hosting'
  | 'technical-setup'
  | 'social-posting';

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
  cardPromise: string;
  priceLabel: string;
  accent: string;
  featured: boolean;
  theme: ALaCarteTheme;
  visualSrc: string;
  visualAlt: string;
  visualTitle: string;
  visualLead: string;
  ctaLabel: string;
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

export function getStartedFallback(slug: string): string {
  return `/get-started?service=${slug}`;
}

export const localCitationCampaign: ALaCarteService = {
  slug: 'local-citation-campaign',
  href: '/services/local-citation-campaign',
  name: 'Local Citation Campaign',
  shortName: 'Local Citation Campaign',
  navLabel: 'Local Citation Campaign',
  cardBlurb:
    'A done-for-you 3-month citation build for $300, then $49/mo maintenance. You own the logins.',
  cardPromise:
    'Lock one master record and hand-build citations your business owns.',
  priceLabel: '$300 for 3 months, then $49/mo',
  accent: '#b8432b',
  featured: true,
  theme: 'citation',
  visualSrc: '/images/a-la-carte/local-citation-visual.webp',
  visualAlt:
    'Master NAP card for Santa Barbara Marketing Co linked to Google, Apple Maps, Yelp, and Bing listings marked as exact matches.',
  visualTitle: 'One master record, built by hand.',
  visualLead:
    'We lock the NAP, clean duplicates, and fill out each listing ourselves. Every login stays in your name.',
  ctaLabel: 'Start my citation campaign',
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

export const googleAdsManagement: ALaCarteService = {
  slug: 'google-ads',
  href: '/services/google-ads',
  name: 'Google Ads Management',
  shortName: 'Google Ads',
  navLabel: 'Google Ads Management',
  cardBlurb:
    'White-glove Google Ads management for $150/mo. You pay Google for ad spend and own the account.',
  cardPromise:
    'High-intent local search ads, written and watched by our Santa Barbara team.',
  priceLabel: '$150/mo + ad spend',
  accent: '#2f6fed',
  featured: false,
  theme: 'google-ads',
  visualSrc: '/images/a-la-carte/google-ads-visual.webp',
  visualAlt:
    'Example Google Ads layout for an emergency plumber in Santa Barbara, with a CRM panel tracking phone calls and quote forms.',
  visualTitle: 'Search work, aimed with care.',
  visualLead:
    'Our team maps local intent, writes the ads, and watches the account so spend stays on the jobs you actually want.',
  ctaLabel: 'Start Google Ads management',
  metaTitle: 'Google Ads Management for $150/mo',
  metaDescription:
    'White-glove Google Ads management for $150/mo plus ad spend paid directly to Google. You own the account. No setup fee and no percentage-of-spend markup.',
  h1: 'High-intent Google Ads, managed for $150 a month.',
  heroLede:
    'Our Santa Barbara team builds and manages Google Search ads around the jobs you actually want. The management fee is $150/mo. Ad spend is paid directly to Google on your card. You own the Google Ads account. There is no setup fee and no percentage-of-spend markup.',
  dateModified: '2026-12-21',
  checkoutEnvKey: 'NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_URL',
  checkoutFallback: getStartedFallback('google-ads'),
  initialAmount: 150,
  maintenanceAmount: 0,
  billingDisclosure:
    '$150/mo white-glove management. Ad spend is paid directly to Google. You own the account. No setup fee.',
  postCheckoutNote:
    'White-glove and done for you. After you start, our team collects access, maps local intent, and builds the campaigns.',
  schemaServiceType: 'Google Ads management',
  schemaDescription:
    'White-glove Google Ads management for $150 per month. Ad spend is paid directly to Google. The client owns the ad account. No setup fee and no percentage-of-spend markup.',
  offers: [
    {
      name: 'Google Ads Management',
      price: 150,
      priceCurrency: 'USD',
      billingDuration: 'P1M',
      unitText: 'month',
      unitCode: 'MON',
    },
  ],
  faqs: [
    {
      question: 'What does the $150/mo cover?',
      answer:
        'The $150/mo is the white-glove management fee. It covers keyword and local intent mapping, ad copywriting and callouts, negative keyword pruning, conversion tracking alignment, monthly optimization, and plain-English reporting. Ad spend is separate and paid directly to Google.',
    },
    {
      question: 'Do I own the Google Ads account?',
      answer:
        'Yes. The account stays in your name. You pay Google for ad spend on your own card. We manage the work. We do not mark up media spend, and there is no setup fee.',
    },
    {
      question: 'Is ad spend included in the $150?',
      answer:
        'No. The $150/mo is management only. Google bills ad spend separately. That split keeps the invoice honest: our fee is for the work, and Google is paid for the clicks.',
    },
    {
      question: 'What kinds of searches do you target?',
      answer:
        'We map high-intent local queries: people looking to hire, book, or call a Santa Barbara County business. We also prune wasteful searches with a negative keyword shield so budget is not spent on jobs, DIY, or out-of-area curiosity.',
    },
    {
      question: 'How do you track calls and forms?',
      answer:
        'We align conversion tracking so phone calls and form fills can be tied back to the ads. The goal is a clear TRACKED status, not a guess from clicks alone.',
    },
    {
      question: 'Will you guarantee leads or a ranking?',
      answer:
        'No. We control structure, copy, negatives, tracking, and monthly optimization. We cannot control the auction, competitors, or whether the phone is answered. We will not invent a lead count or a return figure.',
    },
    {
      question: 'Is this the same as The Local Lead Plan?',
      answer:
        'No. The Local Lead Plan is the flagship monthly system at $297/mo or $2,970/yr. Google Ads Management is a focused à la carte service you can book on its own.',
    },
    {
      question: 'How do I get started?',
      answer:
        'Use the checkout path on this page, or call (805) 307-7600 if you prefer to talk first. After we have access, our team maps intent, writes the ads, and sets tracking before spend scales.',
    },
  ],
};

export const socialAdsManagement: ALaCarteService = {
  slug: 'social-ads',
  href: '/services/social-ads',
  name: 'Social Ads (FB/IG)',
  shortName: 'Social Ads',
  navLabel: 'Social Ads',
  cardBlurb:
    'White-glove Facebook and Instagram ads for $200/mo plus ad spend. Custom ad graphics are included.',
  cardPromise:
    'Scroll-stopping local ads with custom graphics designed in-house, no separate design fee.',
  priceLabel: '$200/mo + ad spend',
  accent: '#e07a5f',
  featured: false,
  theme: 'social-ads',
  visualSrc: '/images/a-la-carte/social-ads-visual.webp',
  visualAlt:
    'Example social ad for a taqueria on a phone, with a captured lead form and a new lead alert.',
  visualTitle: 'Creative built in the studio, then launched.',
  visualLead:
    'Custom graphics, local targeting, and lead routing are handled for you. Ad spend stays on your Meta account.',
  ctaLabel: 'Start social ads',
  metaTitle: 'Facebook and Instagram Ads for $200/mo',
  metaDescription:
    'White-glove Facebook and Instagram ads for $200/mo plus ad spend paid to Meta. Custom ad graphics are included. Local targeting, retargeting, and lead capture.',
  h1: 'Facebook and Instagram ads with custom graphics included.',
  heroLede:
    'Our team manages Facebook and Instagram ads for $200/mo. Ad spend is paid directly to Meta. Custom ad graphics designed in-house are included, with no separate design fee. We set local audience and retargeting, write scroll-stopping copy, refresh creative, and route leads into your CRM or inbox.',
  dateModified: '2026-12-21',
  checkoutEnvKey: 'NEXT_PUBLIC_SOCIAL_ADS_CHECKOUT_URL',
  checkoutFallback: getStartedFallback('social-ads'),
  initialAmount: 200,
  maintenanceAmount: 0,
  billingDisclosure:
    '$200/mo white-glove management, including custom ad graphics. Ad spend is paid directly to Meta.',
  postCheckoutNote:
    'White-glove and done for you. After you start, our team designs the creative, sets local targeting, and launches the ads.',
  schemaServiceType: 'Facebook and Instagram ads management',
  schemaDescription:
    'White-glove Facebook and Instagram ads management for $200 per month plus ad spend paid directly to Meta. Custom ad graphics designed in-house are included.',
  offers: [
    {
      name: 'Social Ads Management',
      price: 200,
      priceCurrency: 'USD',
      billingDuration: 'P1M',
      unitText: 'month',
      unitCode: 'MON',
    },
  ],
  faqs: [
    {
      question: 'What does the $200/mo include?',
      answer:
        'The $200/mo covers white-glove management plus custom ad graphics designed in-house. There is no separate design fee. Ad spend is paid directly to Meta on your account.',
    },
    {
      question: 'Are custom graphics really included?',
      answer:
        'Yes. Feed, Story, and Reel frames are designed by our team as part of the monthly fee. You are not billed a second creative retainer to keep the ads looking current.',
    },
    {
      question: 'How is local targeting handled?',
      answer:
        'We set a Santa Barbara County radius and audience that match where you actually serve. Retargeting is included when it fits, so people who already visited can see a follow-up ad.',
    },
    {
      question: 'Where do the leads go?',
      answer:
        'Lead capture is routed straight into your CRM or inbox. You should not have to hunt through Ads Manager to find a person who asked for work.',
    },
    {
      question: 'Do I own the Meta ad account?',
      answer:
        'Yes. The account stays yours. You pay Meta for ad spend. We manage creative, targeting, copy, and refreshes.',
    },
    {
      question: 'Is this the same as organic social posting?',
      answer:
        'No. Social Ads is paid Facebook and Instagram advertising. Social Posting is the $300/mo organic publishing service. They can sit beside each other, and they are billed separately.',
    },
    {
      question: 'Will you guarantee a result?',
      answer:
        'No. We control creative, copy, targeting, and lead routing. We cannot control the auction or whether every inquiry becomes a job. We will not invent a return figure.',
    },
    {
      question: 'How do I get started?',
      answer:
        'Use the checkout path on this page, or call (805) 307-7600 if you prefer to talk first. Then our team collects brand assets, designs the first creative set, and launches.',
    },
  ],
};

export const localSeoTechnicalOptimization: ALaCarteService = {
  slug: 'local-seo-technical-optimization',
  href: '/services/local-seo-technical-optimization',
  name: 'Local SEO Full Technical Optimization & Report',
  shortName: 'Technical SEO',
  navLabel: 'Local SEO Technical Optimization',
  cardBlurb:
    'A $500 one-time white-glove technical overhaul, schema markup, and a written optimization report.',
  cardPromise:
    'A full technical SEO pass, local schema, and a clear written report of what was fixed.',
  priceLabel: '$500 one-time',
  accent: '#d9a441',
  featured: false,
  theme: 'local-seo-technical',
  visualSrc: '/images/a-la-carte/local-seo-technical-visual.webp',
  visualAlt:
    'Example technical SEO dashboard showing a 98 performance score, LocalBusiness schema, and healthy crawl, sitemap, and Map Pack checks.',
  visualTitle: 'A technical pass, then a report you can read.',
  visualLead:
    'We crawl the site, repair the structure, add local schema, and write down what changed.',
  ctaLabel: 'Book the technical SEO report',
  metaTitle: 'Local SEO Technical Optimization for $500',
  metaDescription:
    'One-time $500 white-glove technical SEO overhaul for Santa Barbara businesses. Crawl, metadata, speed, local schema, and a written report of every fix.',
  h1: 'A full technical SEO overhaul, then a report you can actually read.',
  heroLede:
    'For $500 one-time, our team crawls the site, cleans metadata, titles, and H1s, fixes canonicals, sitemap, and robots, repairs broken links and redirects, optimizes images and speed, adds in-depth local JSON-LD schema, and delivers a written report of everything fixed plus prioritized next steps.',
  dateModified: '2026-12-21',
  checkoutEnvKey: 'NEXT_PUBLIC_LOCAL_SEO_TECHNICAL_OPTIMIZATION_CHECKOUT_URL',
  checkoutFallback: getStartedFallback('local-seo-technical-optimization'),
  initialAmount: 500,
  maintenanceAmount: 0,
  billingDisclosure:
    '$500 one-time white-glove technical overhaul and report. No monthly lock-in on this project.',
  postCheckoutNote:
    'White-glove and done for you. After you start, our team crawls the site, makes the fixes, and delivers the written report.',
  schemaServiceType: 'Local SEO technical optimization and reporting',
  schemaDescription:
    'One-time $500 white-glove technical SEO overhaul covering crawl health, metadata, canonicals, sitemap, redirects, speed, local JSON-LD schema, and a written optimization report.',
  offers: [
    {
      name: 'Local SEO Full Technical Optimization & Report',
      price: 500,
      priceCurrency: 'USD',
      unitText: 'one-time',
    },
  ],
  faqs: [
    {
      question: 'What does the $500 project include?',
      answer:
        'A full site crawl, metadata, title, and H1 cleanup, canonical and sitemap/robots fixes, broken link and redirect cleanup, image and speed optimization, in-depth local JSON-LD schema markup, and a clear written report of everything fixed plus prioritized next steps.',
    },
    {
      question: 'Is this the same as ongoing Local SEO?',
      answer:
        'No. This is a one-time technical overhaul and report. Ongoing Local SEO, Google Business Profile work, and The Local Lead Plan are separate services.',
    },
    {
      question: 'What schema do you add?',
      answer:
        'We verify and implement local JSON-LD, including LocalBusiness and Service markup that matches the pages you actually offer. The report shows what was added or repaired.',
    },
    {
      question: 'Do you rewrite the whole website?',
      answer:
        'No. This project is technical: crawl health, metadata, indexation, speed, and schema. New page writing or a redesign is a different job, and we will say so in the next-steps list if the site needs it.',
    },
    {
      question: 'Will this guarantee a Map Pack ranking?',
      answer:
        'No. Technical health helps search engines crawl and understand the site. Rankings still depend on proximity, prominence, reviews, and the rest of the local system. We will not promise a position.',
    },
    {
      question: 'What do I receive at the end?',
      answer:
        'A branded SBMC Executive Optimization Report: what we found, what we fixed, and the prioritized next steps. The preview on this page is illustrative, not a client report.',
    },
    {
      question: 'How long does it take?',
      answer:
        'Timing depends on site size and access. After we have logins, our team runs the crawl, makes the fixes, and delivers the report. We will give you a working window once we see the site.',
    },
    {
      question: 'How do I get started?',
      answer:
        'Use the checkout path on this page, or call (805) 307-7600 if you prefer to talk first. Then we collect site access and begin the crawl.',
    },
  ],
};

export const websiteHosting: ALaCarteService = {
  slug: 'website-hosting',
  href: '/services/website-hosting',
  name: 'Website Hosting',
  shortName: 'Hosting',
  navLabel: 'Website Hosting',
  cardBlurb:
    'White-glove managed hosting for $40/mo, with SSL, backups, monitoring, and a local team to call.',
  cardPromise:
    'Fast edge delivery, SSL, backups, and a real Santa Barbara team if you need help.',
  priceLabel: '$40/mo',
  accent: '#2bb3a8',
  featured: false,
  theme: 'website-hosting',
  visualSrc: '/images/a-la-carte/website-hosting-visual.webp',
  visualAlt:
    'Example hosting dashboard for sbmc.io with mobile performance, Cloudflare Edge, SSL, and automated backups.',
  visualTitle: 'Hosting with a local team behind the vault.',
  visualLead:
    'Edge delivery, SSL, backups, and monitoring stay under our care, with a Santa Barbara number if you need help.',
  ctaLabel: 'Start website hosting',
  metaTitle: 'Managed Website Hosting for $40/mo',
  metaDescription:
    'White-glove managed website hosting for $40/mo. Fast global edge delivery, SSL, automated backups, uptime monitoring, DNS care, and local Santa Barbara support.',
  h1: 'Managed hosting with a local team behind it.',
  heroLede:
    'Website Hosting is $40/mo white-glove managed care. You get fast global edge delivery, SSL security, automated backups, uptime monitoring, DNS care, and a real local Santa Barbara team to reach if you ever need help.',
  dateModified: '2026-12-21',
  checkoutEnvKey: 'NEXT_PUBLIC_WEBSITE_HOSTING_CHECKOUT_URL',
  checkoutFallback: getStartedFallback('website-hosting'),
  initialAmount: 40,
  maintenanceAmount: 0,
  billingDisclosure:
    '$40/mo white-glove managed hosting. SSL, backups, monitoring, DNS care, and local support are included.',
  postCheckoutNote:
    'White-glove and done for you. After you start, our team confirms DNS, SSL, backups, and monitoring.',
  schemaServiceType: 'Managed website hosting',
  schemaDescription:
    'White-glove managed website hosting for $40 per month, including global edge delivery, SSL, automated backups, uptime monitoring, DNS care, and local Santa Barbara support.',
  offers: [
    {
      name: 'Website Hosting',
      price: 40,
      priceCurrency: 'USD',
      billingDuration: 'P1M',
      unitText: 'month',
      unitCode: 'MON',
    },
  ],
  faqs: [
    {
      question: 'What does $40/mo include?',
      answer:
        'Fast global edge delivery, SSL security, automated backups, uptime monitoring, DNS care, and a real local Santa Barbara team to reach if you need help.',
    },
    {
      question: 'Is this the same as The Local Lead Plan?',
      answer:
        'No. The Local Lead Plan is the flagship monthly system at $297/mo or $2,970/yr and includes hosting for sites we build on that plan. Website Hosting is the standalone $40/mo à la carte option.',
    },
    {
      question: 'Do you publish an uptime percentage?',
      answer:
        'We monitor the site and respond when something needs attention. We do not publish an invented uptime figure on this page.',
    },
    {
      question: 'Who do I call if the site is down?',
      answer:
        'Call (805) 307-7600 or email info@sbmc.io. You reach Santa Barbara Marketing Co at 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
    },
    {
      question: 'Are backups automatic?',
      answer:
        'Yes. Automated backups are part of the managed hosting console we run for you. If a restore is needed, our team handles it.',
    },
    {
      question: 'Can you host a site you did not build?',
      answer:
        'Often yes, after we review the stack. If the site is too fragile to host responsibly, we will say so and recommend a rebuild instead of taking a monthly fee for a failure waiting to happen.',
    },
    {
      question: 'Is SSL included?',
      answer:
        'Yes. SSL/TLS is part of managed hosting, so visitors are not greeted with a browser warning.',
    },
    {
      question: 'How do I get started?',
      answer:
        'Use the checkout path on this page, or call (805) 307-7600 if you prefer to talk first. Then we collect DNS and site access and bring hosting under our care.',
    },
  ],
};

export const technicalSetup: ALaCarteService = {
  slug: 'technical-setup',
  href: '/services/technical-setup',
  name: 'Technical Setup (The Works)',
  shortName: 'Technical Setup',
  navLabel: 'Technical Setup',
  cardBlurb:
    'A $400 one-time tracking foundation: GA4, Search Console, Meta Pixel, conversion tags, and more.',
  cardPromise:
    'Done-for-you GA4, Search Console, Meta Pixel, and conversion tracking in accounts you own.',
  priceLabel: '$400 one-time',
  accent: '#3ec6e0',
  featured: false,
  theme: 'technical-setup',
  visualSrc: '/images/a-la-carte/technical-setup-visual.webp',
  visualAlt:
    'Example technical setup board with verified GA4 conversions, Search Console, email authentication, and form routing.',
  visualTitle: 'Tracking installed in accounts you own.',
  visualLead:
    'GA4, Search Console, pixels, and conversion tags are set and verified before we call the work done.',
  ctaLabel: 'Start technical setup',
  metaTitle: 'Technical Setup: GA4, Pixel, and Conversion Tracking for $400',
  metaDescription:
    'One-time $400 white-glove Technical Setup. GA4, Google Search Console, Meta Pixel, Google Ads tags, phone and form tracking, and Tag Manager in accounts you own.',
  h1: 'The Works: tracking installed and verified in accounts you own.',
  heroLede:
    'Technical Setup (The Works) is $400 one-time. Our team installs and verifies Google Analytics 4, Google Search Console, Meta Pixel, Google Ads conversion tags, phone click and form submission tracking, and Tag Manager. Everything is set up inside accounts you own so you never fly blind on marketing spend again.',
  dateModified: '2026-12-21',
  checkoutEnvKey: 'NEXT_PUBLIC_TECHNICAL_SETUP_CHECKOUT_URL',
  checkoutFallback: getStartedFallback('technical-setup'),
  initialAmount: 400,
  maintenanceAmount: 0,
  billingDisclosure:
    '$400 one-time white-glove Technical Setup. Accounts are created or connected in your name.',
  postCheckoutNote:
    'White-glove and done for you. After you start, our team installs the tags, verifies the events, and hands you the owner accounts.',
  schemaServiceType: 'Analytics and conversion tracking setup',
  schemaDescription:
    'One-time $400 white-glove installation and verification of GA4, Google Search Console, Meta Pixel, Google Ads conversion tags, phone and form tracking, and Tag Manager in client-owned accounts.',
  offers: [
    {
      name: 'Technical Setup (The Works)',
      price: 400,
      priceCurrency: 'USD',
      unitText: 'one-time',
    },
  ],
  faqs: [
    {
      question: 'What is included in The Works?',
      answer:
        'Done-for-you installation and end-to-end verification of Google Analytics 4, Google Search Console, Meta Pixel, Google Ads conversion tags, phone click and form submission tracking, and Tag Manager.',
    },
    {
      question: 'Do I own the accounts?',
      answer:
        'Yes. Everything is set up inside accounts you own. You are not renting a tracking login that disappears if you later change vendors.',
    },
    {
      question: 'Is this a monthly analytics retainer?',
      answer:
        'No. This is a one-time $400 foundation. Ongoing reporting or ads management is a separate service if you want it.',
    },
    {
      question: 'What does verification mean?',
      answer:
        'We do not stop at pasting a tag. We confirm that events route from the website to GA4, Search Console, Meta Pixel, Google Ads, and phone or form conversions, then into the owner accounts.',
    },
    {
      question: 'Will this tell me which ads made money?',
      answer:
        'It gives you a clean measurement foundation so spend is no longer a guess. It does not invent results. Ads management is a separate à la carte service.',
    },
    {
      question: 'What if some tags already exist?',
      answer:
        'We audit what is already installed, repair broken or duplicate tags, and fill the gaps. The goal is one verified pipeline, not a pile of leftover snippets.',
    },
    {
      question: 'Is this the same as The Local Lead Plan?',
      answer:
        'No. The Local Lead Plan is the flagship monthly system. Technical Setup is a focused one-time project you can book on its own.',
    },
    {
      question: 'How do I get started?',
      answer:
        'Use the checkout path on this page, or call (805) 307-7600 if you prefer to talk first. Then we collect site and account access and begin installation.',
    },
  ],
};

export const socialPosting: ALaCarteService = {
  slug: 'social-posting',
  href: '/services/social-posting',
  name: 'Social Posting Service',
  shortName: 'Social Posting',
  navLabel: 'Social Posting',
  cardBlurb:
    'White-glove social posting for $300/mo: branded graphics, human-written local captions, and weekly publishing.',
  cardPromise:
    'Custom graphics, human-written local captions, and consistent weekly publishing.',
  priceLabel: '$300/mo',
  accent: '#c46b4a',
  featured: false,
  theme: 'social-posting',
  visualSrc: '/images/a-la-carte/social-posting-visual.webp',
  visualAlt:
    'Example weekly social posting calendar for a cafe, with scheduled posts and a four-photo Instagram grid.',
  visualTitle: 'A monthly calendar that sounds like your business.',
  visualLead:
    'Graphics, captions, and weekly publishing are handled white-glove, so your profiles stay active and local.',
  ctaLabel: 'Start social posting',
  metaTitle: 'Social Posting Service for $300/mo',
  metaDescription:
    'White-glove social posting for $300/mo. Custom branded graphics, human-written local captions, and weekly publishing on Facebook, Instagram, and Google Business Profile.',
  h1: 'A monthly social calendar that sounds like your business.',
  heroLede:
    'Social Posting is $300/mo white-glove publishing. You get custom-designed branded graphics, human-written local captions that sound like your business, and consistent weekly publishing so every prospect who checks your profiles sees an active, credible local brand.',
  dateModified: '2026-12-21',
  checkoutEnvKey: 'NEXT_PUBLIC_SOCIAL_POSTING_CHECKOUT_URL',
  checkoutFallback: getStartedFallback('social-posting'),
  initialAmount: 300,
  maintenanceAmount: 0,
  billingDisclosure:
    '$300/mo white-glove social posting. Graphics, captions, and weekly publishing are included.',
  postCheckoutNote:
    'White-glove and done for you. After you start, our team builds the calendar, designs the graphics, and publishes on schedule.',
  schemaServiceType: 'Social media posting and content publishing',
  schemaDescription:
    'White-glove social posting for $300 per month, including custom branded graphics, human-written local captions, and weekly publishing on Facebook, Instagram, and Google Business Profile.',
  offers: [
    {
      name: 'Social Posting Service',
      price: 300,
      priceCurrency: 'USD',
      billingDuration: 'P1M',
      unitText: 'month',
      unitCode: 'MON',
    },
  ],
  faqs: [
    {
      question: 'What does $300/mo include?',
      answer:
        'Custom-designed branded graphics, human-written local captions, and consistent weekly publishing. The work is done for you by our Santa Barbara team.',
    },
    {
      question: 'Which channels do you post to?',
      answer:
        'Facebook, Instagram, and Google Business Profile. The calendar on this page is illustrative. We confirm the live channels with you at kickoff.',
    },
    {
      question: 'Are the captions written by a person?',
      answer:
        'Yes. Captions are human-written and local. They should sound like your business, never generic filler.',
    },
    {
      question: 'Is this the same as Social Ads?',
      answer:
        'No. Social Posting is organic publishing. Social Ads is paid Facebook and Instagram advertising at $200/mo plus ad spend. They can run together and are billed separately.',
    },
    {
      question: 'Do I approve posts before they go live?',
      answer:
        'We set the approval rhythm with you at kickoff. Some owners want a weekly look. Others prefer we publish on the agreed calendar. Either way, the work stays white-glove.',
    },
    {
      question: 'Will posting guarantee more followers?',
      answer:
        'No. Consistent publishing helps a prospect see an active, credible brand. We will not invent follower counts or engagement percentages.',
    },
    {
      question: 'Is this part of The Local Lead Plan?',
      answer:
        'No. The Local Lead Plan is the flagship monthly system. Social Posting is a focused $300/mo à la carte service.',
    },
    {
      question: 'How do I get started?',
      answer:
        'Use the checkout path on this page, or call (805) 307-7600 if you prefer to talk first. Then we collect brand assets, voice notes, and channel access.',
    },
  ],
};

export const gridALaCarteServices: ALaCarteService[] = [
  googleAdsManagement,
  socialAdsManagement,
  localSeoTechnicalOptimization,
  websiteHosting,
  technicalSetup,
  socialPosting,
];

export const aLaCarteServices: ALaCarteService[] = [
  localCitationCampaign,
  ...gridALaCarteServices,
];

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
    case 'google-ads':
      return resolveCheckoutUrl(
        process.env.NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_URL,
        service.checkoutFallback,
      );
    case 'social-ads':
      return resolveCheckoutUrl(
        process.env.NEXT_PUBLIC_SOCIAL_ADS_CHECKOUT_URL,
        service.checkoutFallback,
      );
    case 'local-seo-technical-optimization':
      return resolveCheckoutUrl(
        process.env.NEXT_PUBLIC_LOCAL_SEO_TECHNICAL_OPTIMIZATION_CHECKOUT_URL,
        service.checkoutFallback,
      );
    case 'website-hosting':
      return resolveCheckoutUrl(
        process.env.NEXT_PUBLIC_WEBSITE_HOSTING_CHECKOUT_URL,
        service.checkoutFallback,
      );
    case 'technical-setup':
      return resolveCheckoutUrl(
        process.env.NEXT_PUBLIC_TECHNICAL_SETUP_CHECKOUT_URL,
        service.checkoutFallback,
      );
    case 'social-posting':
      return resolveCheckoutUrl(
        process.env.NEXT_PUBLIC_SOCIAL_POSTING_CHECKOUT_URL,
        service.checkoutFallback,
      );
    default:
      return service.checkoutFallback;
  }
}

export function isExternalCheckoutUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}
