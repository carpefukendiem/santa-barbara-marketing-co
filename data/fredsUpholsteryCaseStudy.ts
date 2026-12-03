import rankGridJson from '@/data/case-studies/freds-upholstery/rank-grid.json';
import searchConsoleJson from '@/data/case-studies/freds-upholstery/search-console.json';
import { pricingPlan } from '@/data/pricing';

/** Typed page content. Numbers come from the JSON and CSV data files only. */

export const FREDS_CASE_STUDY_PATH = '/case-studies/freds-upholstery' as const;
export const FREDS_CASE_STUDY_URL =
  'https://www.sbmc.io/case-studies/freds-upholstery' as const;

/** Flip only after Ruben approves in his own words. */
export const fredsCaseStudyPublished = true;
export const fredsReviewSchemaEnabled = false as boolean;

export type RankKeyword =
  | 'upholstery'
  | 'furniture upholstery'
  | 'boat upholstery';

export type RankPoint = {
  north: number;
  mid: number;
  south: number;
};

export type RankArea = {
  area: string;
  keywords: Record<RankKeyword, RankPoint>;
  leader_when_not_first?: Partial<Record<RankKeyword, string>>;
};

export type FullGridKeywordSummary = {
  keyword: string;
  points: number;
  avgRank: number;
  pctRank1: number;
  pctTop3: number;
  pointsNeverListed: number;
  pctChecksSeen: number;
};

export type CaseStudyImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

const rankGrid = rankGridJson as {
  checked: string;
  method: string;
  areas: RankArea[];
};

const searchConsole = searchConsoleJson as unknown as {
  property: string;
  pulled: string;
  range: string;
  totals: {
    clicks: number;
    impressions: number;
    ctr_pct: number;
    avg_position_all_queries: number;
  };
  monthly_clicks_impressions: Record<string, number[]>;
  top_queries: Array<{
    query: string;
    clicks: number;
    impressions: number;
    avg_position: number;
  }>;
  top_pages: Array<{
    page: string;
    clicks: number;
    impressions: number;
    avg_position?: number;
  }>;
};

/** Zoom-15 columns from summary-by-keyword.csv (allowed data source). */
export const fullGridKeywordSummaries: FullGridKeywordSummary[] = [
  {
    keyword: 'upholstery',
    points: 21,
    avgRank: 4.6,
    pctRank1: 14,
    pctTop3: 38,
    pointsNeverListed: 4,
    pctChecksSeen: 51,
  },
  {
    keyword: 'upholstery shop',
    points: 21,
    avgRank: 3.5,
    pctRank1: 10,
    pctTop3: 48,
    pointsNeverListed: 0,
    pctChecksSeen: 100,
  },
  {
    keyword: 'furniture upholstery',
    points: 21,
    avgRank: 3.5,
    pctRank1: 24,
    pctTop3: 48,
    pointsNeverListed: 0,
    pctChecksSeen: 100,
  },
  {
    keyword: 'boat upholstery',
    points: 21,
    avgRank: 2.0,
    pctRank1: 57,
    pctTop3: 71,
    pointsNeverListed: 0,
    pctChecksSeen: 100,
  },
  {
    keyword: 'outdoor cushions',
    points: 21,
    avgRank: 11.1,
    pctRank1: 0,
    pctTop3: 0,
    pointsNeverListed: 1,
    pctChecksSeen: 77,
  },
  {
    keyword: 'commercial upholstery',
    points: 21,
    avgRank: 2.7,
    pctRank1: 43,
    pctTop3: 52,
    pointsNeverListed: 0,
    pctChecksSeen: 100,
  },
];

const fullMonthClicks = Object.entries(searchConsole.monthly_clicks_impressions)
  .filter(([key]) => !key.includes('only'))
  .map(([, value]) => value[0] ?? 0);

const fullMonthClickMin = Math.min(...fullMonthClicks);
const fullMonthClickMax = Math.max(...fullMonthClicks);

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export type FredsMonthlySearchPoint = {
  key: string;
  label: string;
  clicks: number;
  impressions: number;
  partial: boolean;
};

/** Monthly Search Console rows, in file order. Numbers are not rewritten. */
export const fredsMonthlySearch: FredsMonthlySearchPoint[] = Object.entries(
  searchConsole.monthly_clicks_impressions,
).map(([key, value]) => {
  const partial = key.includes('only');
  const match = /^(\d{4})-(\d{2})/.exec(key);
  const year = match?.[1];
  const monthToken = match?.[2];
  const monthName = monthToken
    ? MONTH_NAMES[Number(monthToken) - 1]
    : undefined;
  const clicks = value[0];
  const impressions = value[1];
  if (!year || !monthName || clicks === undefined || impressions === undefined) {
    throw new Error(`Unexpected Search Console month row: ${key}`);
  }
  return {
    key,
    label: partial ? 'Oct 21-31, 2025' : `${monthName} ${year}`,
    clicks,
    impressions,
    partial,
  };
});

const IMAGE_BASE = '/images/case-studies/freds-upholstery';
const SITE = `${IMAGE_BASE}/site`;
const PHOTOS = `${IMAGE_BASE}/photos`;

export const fredsCaseStudy = {
  published: fredsCaseStudyPublished,
  reviewSchema: fredsReviewSchemaEnabled,
  gbp: { confirmed: false as boolean },
  path: FREDS_CASE_STUDY_PATH,
  canonical: FREDS_CASE_STUDY_URL,
  checkedLabel: 'Checked Dec 1, 2026',
  searchConsoleThroughLabel: 'Search Console data through Nov 30, 2026',
  seo: {
    title:
      "Fred's Upholstery Case Study: #1 for Boat Upholstery | SBMC",
    description:
      "How Fred's Upholstery ranks #1 on Google Maps for boat upholstery in Santa Barbara. See the rank grid, the real numbers and what runs behind it.",
    ogTitle:
      "Fred's Upholstery: #1 on Google Maps for boat upholstery in Santa Barbara",
    ogDescription:
      'The map, the numbers, and what runs behind it. Checked Dec 1, 2026. 12 of 14 Santa Barbara points ranked #1 for boat upholstery.',
    ogImage: `${IMAGE_BASE}/og-freds-upholstery-1200x630.png`,
  },
  schema: {
    headline:
      "Fred's Upholstery case study: #1 on Google Maps for boat upholstery in Santa Barbara",
    description:
      "How Fred's Upholstery ranks #1 on Google Maps for boat upholstery in Santa Barbara. See the rank grid, the real numbers and what runs behind it.",
    datePublishedPlaceholder: 'PUBLISH_DATE_ISO',
    about: {
      name: "Fred's Upholstery",
      url: 'https://fredsupholstery.com/',
      telephone: '+18055004873',
      streetAddress: '132 Garden Street',
      addressLocality: 'Santa Barbara',
      addressRegion: 'CA',
      addressCountry: 'US',
      businessId: 'https://fredsupholstery.com/#business',
    },
  },
  hero: {
    eyebrow: 'Case study · Upholstery · Santa Barbara',
    headline: '#1 on Google Maps for boat upholstery in Santa Barbara',
    leadDisclosure:
      'Checked Dec 1, 2026. 12 of 14 Santa Barbara points ranked #1. 14 of 14 in the top 3.',
    subhead:
      'Fred\'s Upholstery ranks first on Google Maps for "boat upholstery" across most of Santa Barbara. Here is the map, the real numbers, and where they are not #1 yet.',
    metaLine:
      'Rank checked on Google Maps, Dec 1, 2026. Search Console data through Nov 30, 2026.',
    primaryCta: {
      label: 'Book a 20-Minute Call',
      href: '/book-a-call',
      dataCta: 'case-study-freds-hero-book',
    },
    secondaryCta: {
      label: 'See the Local Lead Plan',
      href: '/local-lead-plan',
      dataCta: 'case-study-freds-hero-plan',
    },
    image: {
      src: `${IMAGE_BASE}/grid-boat-upholstery.png`,
      width: 2000,
      height: 920,
      alt: "Map grid of Santa Barbara County showing Fred's Upholstery Google Maps rank for boat upholstery across 21 points, checked Dec 1, 2026. Strongest across the Santa Barbara grid; Goleta is weaker.",
      caption:
        "Google Maps rank grid for Fred's Upholstery on \"boat upholstery,\" checked Dec 1, 2026. Green is 1 to 3. Gold is 4 to 10. Red is 11 or lower. 12 of 14 Santa Barbara points ranked #1; Goleta's 7 points are separate and weaker.",
    } satisfies CaseStudyImage,
    mobileImage: {
      src: `${IMAGE_BASE}/grid-boat-upholstery-1080x1350.png`,
      width: 1080,
      height: 1350,
      alt: "Santa Barbara boat upholstery rank graphic for Fred's Upholstery, checked Dec 1, 2026. 12 of 14 points ranked #1 and 14 of 14 are in the top 3.",
      caption:
        'Santa Barbara boat upholstery graphic, checked Dec 1, 2026. 14 Santa Barbara points: 12 ranked #1, all 14 in the top 3. Goleta is not in this graphic.',
    } satisfies CaseStudyImage,
    photo: {
      src: `${PHOTOS}/marine-striped-seats.webp`,
      width: 1024,
      height: 768,
      alt: 'Striped blue and teal seats in a wooden boat, the photo on the marine reupholstery page at fredsupholstery.com.',
    },
  },
  work: {
    heading: 'The work',
    intro:
      'Photos from fredsupholstery.com. Each caption names the page the photo came from.',
    groups: [
      {
        label: 'Furniture',
        photos: [
          {
            src: `${PHOTOS}/furniture-lounge-chair.webp`,
            width: 700,
            height: 1052,
            alt: 'A gray lounge chair and matching ottoman on a workshop floor.',
            caption:
              'Lounge chair and ottoman in a workshop, from the furniture reupholstery page.',
          },
          {
            src: `${PHOTOS}/furniture-tufted-chair.webp`,
            width: 810,
            height: 1080,
            alt: 'A tufted caramel leather chair with carved dog heads on the armrests, sitting on a work table.',
            caption:
              'Tufted leather chair with carved dog-head arms, from the furniture reupholstery page.',
          },
          {
            src: `${PHOTOS}/furniture-teal-sectional.webp`,
            width: 1600,
            height: 1065,
            alt: 'A teal sectional sofa in a living room, with a wood coffee table in front.',
            caption: 'Teal sectional in a living room, from the about page.',
          },
        ],
      },
      {
        label: 'Marine',
        photos: [
          {
            src: `${PHOTOS}/marine-striped-seats.webp`,
            width: 1024,
            height: 768,
            alt: 'Striped blue and teal seats in a wooden boat, with the helm to the right.',
            caption: 'Striped seats in a boat, from the marine reupholstery page.',
          },
          {
            src: `${PHOTOS}/marine-white-cockpit.webp`,
            width: 1024,
            height: 768,
            alt: 'White cushions around the cockpit of a boat parked on pavement.',
            caption: 'White cushions in a boat cockpit, from the marine reupholstery page.',
          },
        ],
      },
      {
        label: 'Commercial',
        photos: [
          {
            src: `${PHOTOS}/commercial-curved-booths.webp`,
            width: 940,
            height: 627,
            alt: 'Curved brown booths along a brick wall in a restaurant.',
            caption:
              'Curved booths in a restaurant, from the commercial upholstery page.',
          },
          {
            src: `${PHOTOS}/commercial-restaurant-booths.webp`,
            width: 700,
            height: 430,
            alt: 'Dark booths and orange chairs in a restaurant with pendant lights.',
            caption:
              'Booth seating in a restaurant, from the commercial upholstery page.',
          },
        ],
      },
    ],
  },
  factStrip: [
    {
      value: '12 of 14',
      label:
        'Santa Barbara grid points at #1 for boat upholstery (Google Maps, Dec 1, 2026)',
    },
    {
      value: '5.0 stars',
      label: 'from 104 Google reviews (as shown on Google Maps, Dec 1, 2026)',
    },
    {
      value: searchConsole.totals.clicks.toLocaleString('en-US'),
      label: 'clicks from Google Search in 13 months (Oct 21, 2025 to Nov 30, 2026)',
    },
    {
      value: 'Since at least Oct 2022',
      label: 'on our system (the date of their Google review of us)',
    },
  ],
  disclosure:
    "Fred's is my family's shop. My brother Sergio owns it. He said yes to this page. Everything below is public data or numbers I pulled myself, and I show you where it is not great, too. Ruben",
  business: {
    heading: "Meet Fred's Upholstery",
    paragraphs: [
      "Fred's Upholstery is a family-run upholstery shop at 132 Garden Street in Santa Barbara. They reupholster furniture, boats, outdoor and pool cushions, and commercial seating. Customers call, send a photo for a quote, or come in.",
      'Their phone number is (805) 500-4873. Their site is fredsupholstery.com.',
    ],
  },
  problem: {
    heading: 'A crowded map and a business that runs on phone calls',
    paragraphs: [
      'Upholstery is a local, call-and-quote business. When someone in Santa Barbara searches "upholstery" on Google Maps, they see a short list of shops and they call from the top of it.',
      "Here is that list on Dec 1, 2026. Fred's is first. Raul's Upholstery, Renga Brothers Interiors, J A Quality Upholstery and Frank's Furniture Upholstery are right behind. Stay out of the top few and the phone does not ring.",
      'The other problem is on the inside. A shop this busy needs one place to track every quote and job. In their own words (see the quote below), Fred\'s wanted help "organizing and tracking the flow of business."',
    ],
    image: {
      src: `${IMAGE_BASE}/freds-google-maps-upholstery-2026-12-01.png`,
      width: 1920,
      height: 1072,
      alt: 'Google Maps results for "upholstery" in Santa Barbara on Dec 1, 2026, with Fred\'s Upholstery listed first at 5.0 stars.',
      caption:
        "Google Maps, search 'upholstery,' Dec 1, 2026. Results shift by device, time and exact spot, so treat this as a snapshot.",
    } satisfies CaseStudyImage,
  },
  features: {
    heading: 'What runs behind the ranking',
    intro: 'Four pieces. Only the ones we can show are listed.',
    items: [
      {
        lead: 'A site with a page for every job.',
        body: 'Fred\'s site has its own page for each service: furniture, marine, commercial, outdoor, plus a gallery and a contact page. Each page speaks to one search, like boat cushions or furniture repair, so Google and customers know where to look. The footer reads "Made with ❤️ by Ranking SB," our name before SBMC.',
      },
      {
        lead: 'A quote form that feeds our system.',
        body: 'The free quote form on fredsupholstery.com lands in our system. Every request is in one list, so no quote gets lost in someone\'s inbox.',
      },
      {
        lead: 'Our system for tracking the flow of business.',
        body: 'Fred\'s has been using it since at least October 2022. Their words: "organizing and tracking the flow of business." Questions get answered fast.',
      },
      {
        lead: 'Local SEO built around Santa Barbara searches.',
        body: 'Pages and content aimed at searches like "upholstery santa barbara," "auto upholstery santa barbara" and "furniture repair santa barbara."',
      },
    ],
    relatedLinks: [
      { label: 'Local SEO', href: '/services/local-seo' },
      { label: 'Web design', href: '/services/web-design' },
      {
        label: 'How to rank in Google Maps',
        href: '/resources/how-to-rank-in-google-maps',
      },
    ],
  },
  results: {
    heading: 'The results, with the misses',
    fullGrid: {
      heading: 'Where Fred\'s ranks on Google Maps',
      summaryImage: {
        src: `${IMAGE_BASE}/summary.png`,
        width: 2000,
        height: 1010,
        alt: "Summary table of Fred's Upholstery Google Maps ranks across six keywords at 21 Santa Barbara County points, checked Dec 1, 2026.",
        caption:
          "Average Google Maps rank, share of points at #1, and share in the top 3 for six keywords. 21 land points. Checked Dec 1, 2026.",
      } satisfies CaseStudyImage,
      keywords: fullGridKeywordSummaries,
      tableCaption:
        'Zoom 15 Google Maps list rank across 21 land points in Santa Barbara and Goleta. Average rank is over points where Fred\'s appeared. Percentages are of the 21 points.',
      caption:
        'Checked on Google Maps on Dec 1, 2026 with a free, manual method. 21 land points across a Santa Barbara grid and a Goleta grid, six keywords, repeated checks at zoom 15. Water points were skipped. Rankings move. This is a snapshot, not a promise.',
      keywordGrids: [
        {
          label: 'Boat upholstery',
          image: {
            src: `${IMAGE_BASE}/grid-boat-upholstery.png`,
            width: 2000,
            height: 920,
            alt: "Map grid showing Fred's Google Maps rank for boat upholstery across Santa Barbara and Goleta, checked Dec 1, 2026.",
            caption:
              'Boat upholstery grid, checked Dec 1, 2026. Strongest keyword in this run.',
          } satisfies CaseStudyImage,
        },
        {
          label: 'Commercial upholstery',
          image: {
            src: `${IMAGE_BASE}/grid-commercial-upholstery.png`,
            width: 2000,
            height: 920,
            alt: "Map grid showing Fred's Google Maps rank for commercial upholstery across Santa Barbara and Goleta, checked Dec 1, 2026.",
            caption: 'Commercial upholstery grid, checked Dec 1, 2026.',
          } satisfies CaseStudyImage,
        },
        {
          label: 'Furniture upholstery',
          image: {
            src: `${IMAGE_BASE}/grid-furniture-upholstery.png`,
            width: 2000,
            height: 920,
            alt: "Map grid showing Fred's Google Maps rank for furniture upholstery across Santa Barbara and Goleta, checked Dec 1, 2026.",
            caption: 'Furniture upholstery grid, checked Dec 1, 2026.',
          } satisfies CaseStudyImage,
        },
        {
          label: 'Upholstery shop',
          image: {
            src: `${IMAGE_BASE}/grid-upholstery-shop.png`,
            width: 2000,
            height: 920,
            alt: "Map grid showing Fred's Google Maps rank for upholstery shop across Santa Barbara and Goleta, checked Dec 1, 2026.",
            caption: 'Upholstery shop grid, checked Dec 1, 2026.',
          } satisfies CaseStudyImage,
        },
        {
          label: 'Upholstery',
          image: {
            src: `${IMAGE_BASE}/grid-upholstery.png`,
            width: 2000,
            height: 920,
            alt: "Map grid showing Fred's Google Maps rank for upholstery across Santa Barbara and Goleta, checked Dec 1, 2026. Some points flagged because Maps sometimes returned a short list that left Fred's out.",
            caption:
              'Upholstery grid, checked Dec 1, 2026. Broad term. Maps sometimes returned a short list that left Fred\'s out on identical requests, so treat this keyword carefully.',
          } satisfies CaseStudyImage,
        },
        {
          label: 'Outdoor cushions',
          image: {
            src: `${IMAGE_BASE}/grid-outdoor-cushions.png`,
            width: 2000,
            height: 920,
            alt: "Map grid showing Fred's Google Maps rank for outdoor cushions across Santa Barbara and Goleta, checked Dec 1, 2026. A real gap versus national and retail names.",
            caption:
              'Outdoor cushions grid, checked Dec 1, 2026. A real gap in this run.',
          } satisfies CaseStudyImage,
        },
      ],
    },
    areaGrid: {
      heading: 'Five-area check: three keywords, mid-area search',
      intro:
        'A second, smaller check on the same day looked at five Santa Barbara County areas for three keywords. Mid-area search is shown. "North" is a second search point farther north in the same area. This snapshot is not a claim of #1 across every keyword downtown.',
      areas: rankGrid.areas,
      keywords: [
        'upholstery',
        'furniture upholstery',
        'boat upholstery',
      ] as RankKeyword[],
      caption:
        'Checked on Google Maps on Dec 1, 2026 with a free, manual method. Five areas, searched west to east. Google Maps often re-centers the map when it loads, so searches from the north, middle and south of the same area did not give 15 independent readings. Rankings move. This is a snapshot, not a promise.',
      footnote:
        "One search point per area, checked Dec 1, 2026. A north-downtown point ranked #5 for 'upholstery.'",
      readList: [
        {
          lead: 'Downtown:',
          body: '#1 for all three searches from the city center. A search from the north side of downtown showed #5 for "upholstery" and #4 for "furniture upholstery."',
        },
        {
          lead: 'Montecito and Carpinteria:',
          body: '#1 or #2 for furniture and boat upholstery. #4 for plain "upholstery" in Carpinteria.',
        },
        {
          lead: 'Goleta and La Cumbre:',
          body: 'not there yet. Jm Upholstery Services leads in Goleta and La Cumbre for furniture and boat upholstery, and FoamOnline leads La Cumbre for "upholstery."',
        },
      ],
    },
    reviews: {
      heading: 'What people see before they call',
      body: "5.0 stars from 104 Google reviews on Fred's Google Maps listing (Dec 1, 2026).",
    },
    search: {
      heading: 'Steady calls and clicks from Google Search',
      intro:
        'From Oct 21, 2025 to Nov 30, 2026 (the whole stretch Search Console has for fredsupholstery.com), Fred\'s site got:',
      headlines: [
        {
          value: searchConsole.totals.clicks.toLocaleString('en-US'),
          label: 'clicks from Google Search',
        },
        {
          value: searchConsole.totals.impressions.toLocaleString('en-US'),
          label: 'impressions (times the site showed up in results)',
        },
        {
          value: `${fullMonthClickMin} to ${fullMonthClickMax}`,
          label: 'clicks in full months in that stretch',
        },
      ],
      topQueriesHeading: 'The searches that sent the most clicks:',
      topQueries: [
        {
          query: 'upholstery santa barbara',
          clicks: 141,
          avgPosition: 2.9,
        },
        {
          query: "fred's upholstery (brand name)",
          clicks: 126,
          avgPosition: 4.1,
        },
        {
          query: 'santa barbara upholstery',
          clicks: 36,
          avgPosition: 6.4,
        },
        {
          query: 'furniture repair santa barbara',
          clicks: 20,
          avgPosition: 5.1,
        },
        {
          query: 'auto upholstery santa barbara',
          clicks: 17,
          avgPosition: 4.0,
        },
      ],
      sourceLine:
        'Google Search Console for fredsupholstery.com, Oct 21, 2025 to Nov 30, 2026. Average position is Google\'s own figure. Brand-name searches are people who already know Fred\'s.',
      honestNote:
        "Those clicks are steady, not climbing. Google Search clicks include people searching Fred's by name. The next gain is boat and marine search (their marine page averages position 14 on Google Search) and Goleta on the map.",
    },
  },
  quote: {
    heading: 'In their words',
    pullQuote:
      'Its been so helpful organizing and tracking the flow of business. Any time I have any questions about the system, they provide quick assistance.',
    fullReview:
      'We could not be happier with using his system provided by [Santa Barbara Marketing Co., formerly Ranking SB]. Its been so helpful organizing and tracking the flow of business. Any time I have any questions about the system, they provide quick assistance.',
    attribution:
      "Fred's Upholstery, Google review of Santa Barbara Marketing Co., October 2022, 5 stars.",
    smallPrint:
      'Posted under our former name, Ranking SB. Only the company name is edited, in brackets. Everything else is word for word, spelling included.',
    reviewDatePublished: '2022-10-31',
  },
  cta: {
    heading: 'Want to see your own map grid?',
    body: 'On a 20-minute call, we check where your business shows up on Google Maps around town, the same way we did for Fred\'s. You will see where you are strong, where you are missing, and what we would fix first. No pitch deck.',
    primaryCta: {
      label: 'Book a 20-Minute Call',
      href: '/book-a-call',
      dataCta: 'case-study-freds-cta-book',
    },
    secondaryCta: {
      label: 'See the Local Lead Plan',
      href: '/local-lead-plan',
      dataCta: 'case-study-freds-cta-plan',
    },
    planLine: `The Local Lead Plan is $${pricingPlan.monthlyAmount} a month: website, local SEO, review requests and follow-up for Santa Barbara businesses. Optional add-ons are separate.`,
    disclaimer:
      'Results are for one business and will differ for yours. Rankings change often. We do not guarantee rankings, calls or revenue.',
  },
  visuals: {
    logo: {
      src: `${SITE}/logo.webp`,
      width: 647,
      height: 55,
      alt: "Fred's Upholstery wordmark, Est. 1986.",
      caption: 'Wordmark from fredsupholstery.com.',
    } satisfies CaseStudyImage,
    homeDesktop: {
      src: `${SITE}/desktop-home.webp`,
      width: 2880,
      height: 1800,
      alt: "Fred's Upholstery homepage on a desktop screen. The headline reads Your Upholstery Resource over a gray sofa, with a Get a Free Quote button.",
      caption: 'Homepage of fredsupholstery.com, above the fold.',
      url: 'fredsupholstery.com',
    },
    homeMobile: {
      src: `${SITE}/mobile-home.webp`,
      width: 780,
      height: 1688,
      alt: "Fred's Upholstery homepage on a phone. A menu button, the headline Your Upholstery Resource, and a Call Now button sit over a gray sofa.",
      caption: 'Homepage of fredsupholstery.com on a phone.',
      url: 'fredsupholstery.com',
    },
    footer: {
      src: `${SITE}/footer-ranking-sb.webp`,
      width: 2880,
      height: 386,
      alt: 'Footer of fredsupholstery.com. The credit line reads Copyright 2025. Made with ❤️ by Ranking SB.',
      caption:
        'Footer on fredsupholstery.com. The credit line reads: Copyright 2025. Made with ❤️ by Ranking SB.',
    } satisfies CaseStudyImage,
    gallery: [
      {
        src: `${SITE}/desktop-furniture.webp`,
        width: 2880,
        height: 1800,
        alt: 'Furniture page on fredsupholstery.com. The headline reads Furniture Upholstery Is What We Do above a light blue chaise.',
        caption:
          'Furniture page, fredsupholstery.com/fine-furniture-reupholstery-santa-barbara.',
        url: 'fredsupholstery.com/fine-furniture-reupholstery-santa-barbara',
        frame: 'browser',
      },
      {
        src: `${SITE}/desktop-marine.webp`,
        width: 2880,
        height: 1800,
        alt: 'Marine page on fredsupholstery.com. A boat cabin photo carries the headline Boat Upholstery.',
        caption:
          'Marine page, fredsupholstery.com/marine-reupholstery-santa-barbara.',
        url: 'fredsupholstery.com/marine-reupholstery-santa-barbara',
        frame: 'browser',
      },
      {
        src: `${SITE}/desktop-commercial.webp`,
        width: 2880,
        height: 1800,
        alt: 'Commercial page on fredsupholstery.com. Restaurant seating carries the headline Commercial Upholstery.',
        caption:
          'Commercial page, fredsupholstery.com/commercial-upholstery-santa-barbara.',
        url: 'fredsupholstery.com/commercial-upholstery-santa-barbara',
        frame: 'browser',
      },
      {
        src: `${SITE}/desktop-outdoor.webp`,
        width: 2880,
        height: 1800,
        alt: 'Outdoor page on fredsupholstery.com. A patio sectional carries the headline Outdoor Cushions & Furniture.',
        caption: 'Outdoor page, fredsupholstery.com/outdoor-furniture-upholstery.',
        url: 'fredsupholstery.com/outdoor-furniture-upholstery',
        frame: 'browser',
      },
      {
        src: `${SITE}/desktop-quote-form.webp`,
        width: 2880,
        height: 1800,
        alt: "Free quote form on the Fred's Upholstery homepage, asking for name, phone, email, and photos of the project.",
        caption: 'Free quote form opened from the homepage.',
        url: 'fredsupholstery.com',
        frame: 'browser',
      },
      {
        src: `${SITE}/mobile-furniture.webp`,
        width: 780,
        height: 1688,
        alt: 'Furniture page on a phone. The headline reads Furniture Upholstery Is What We Do above a light blue chaise.',
        caption: 'Furniture page on a phone.',
        url: 'fredsupholstery.com/fine-furniture-reupholstery-santa-barbara',
        frame: 'phone',
      },
    ],
  },
  timeline: {
    heading: 'Timeline',
    intro: 'Three dates are on this page. The site rebuild is not dated.',
    dated: [
      {
        date: 'October 2022',
        title: 'Google review',
        detail:
          'On the system since at least this month. Their Google review is the date on record.',
      },
      {
        date: 'October 21, 2025',
        title: 'Search Console window starts',
        detail:
          'The whole stretch Search Console has for fredsupholstery.com starts here and runs through Nov 30, 2026.',
      },
      {
        date: 'December 1, 2026',
        title: 'Maps rank check',
        detail:
          '12 of 14 Santa Barbara points ranked #1 for boat upholstery. 14 of 14 in the top 3.',
      },
    ],
    undated: {
      label: 'Undated',
      title: 'Site rebuild',
      detail: 'No date is attached to the rebuild on this page.',
    },
  },
  relatedLinks: [
    {
      label: 'Local SEO for Santa Barbara businesses',
      href: '/services/local-seo',
    },
    {
      label: 'Google Business Profile service',
      href: '/services/google-business-profile',
    },
    { label: 'Web design', href: '/services/web-design' },
    {
      label: 'How to rank in Google Maps',
      href: '/resources/how-to-rank-in-google-maps',
    },
    {
      label: 'How long does SEO take?',
      href: '/resources/how-long-does-seo-take',
    },
    { label: 'Santa Barbara SEO', href: '/santa-barbara-seo' },
    { label: 'More work', href: '/work' },
    { label: 'About Ruben Ruiz', href: '/about/ruben-ruiz' },
  ],
} as const;

export type FredsCaseStudy = typeof fredsCaseStudy;
