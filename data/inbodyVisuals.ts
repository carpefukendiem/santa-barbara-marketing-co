export type BodyVisual = {
  src: string;
  alt: string;
  width: 1200;
  height: 800;
  caption?: string;
};

export type BodyVisuals = {
  mid?: BodyVisual;
  lower?: BodyVisual;
};

export type InbodyPageVisuals = {
  path: string;
  kind: 'location' | 'industry';
  slug: string;
  mid: BodyVisual;
  lower: BodyVisual;
};

function visual(
  file: string,
  alt: string,
  caption: string,
): BodyVisual {
  return {
    src: `/images/inbody/${file}`,
    alt,
    width: 1200,
    height: 800,
    caption,
  };
}

export const INBODY_BATCH1: InbodyPageVisuals[] = [
  {
    path: '/santa-barbara-seo',
    kind: 'location',
    slug: 'santa-barbara-seo',
    mid: visual(
      'sb-seo-mid.webp',
      'Illustrative Santa Barbara street with map pins for the Funk Zone, State Street, and the Mesa, plus a local rank grid.',
      'Neighborhood search coverage across Santa Barbara, shown as an illustrative layout.',
    ),
    lower: visual(
      'sb-seo-lower.webp',
      'Shop owner answering a phone beside a card that logs an organic Google Maps call into the CRM.',
      'An organic Maps call answered and logged, shown as an illustrative layout.',
    ),
  },
  {
    path: '/santa-barbara-web-design',
    kind: 'location',
    slug: 'santa-barbara-web-design',
    mid: visual(
      'sb-web-mid.webp',
      'Laptop and phone showing a mobile-first Coastline Studio layout on a desk with a sketchbook and coffee.',
      'Mobile-first site architecture for a Santa Barbara business, shown as an illustrative layout.',
    ),
    lower: visual(
      'sb-web-lower.webp',
      'Visitor using a phone on a Santa Barbara patio beside a 99 mobile speed score and an instant quote form.',
      'A fast mobile page with a clear quote path, shown as an illustrative layout.',
    ),
  },
  {
    path: '/santa-barbara-digital-marketing',
    kind: 'location',
    slug: 'santa-barbara-digital-marketing',
    mid: visual(
      'sb-dm-mid.webp',
      'Two owners reviewing a laptop with calls, Maps views, website leads, and CRM totals on screen.',
      'Calls, Maps views, and website leads reviewed together, shown as an illustrative layout.',
    ),
    lower: visual(
      'sb-dm-lower.webp',
      'Shoppers walking a Santa Barbara courtyard toward a boutique, with website, local SEO, and CRM labeled.',
      'Website, local SEO, and follow-up working as one path, shown as an illustrative layout.',
    ),
  },
  {
    path: '/santa-barbara-google-ads',
    kind: 'location',
    slug: 'santa-barbara-google-ads',
    mid: visual(
      'sb-ads-mid.webp',
      'Sponsored Google Search card for a Santa Barbara local service over a modern home exterior.',
      'A high-intent Search ad with a call extension, shown as an illustrative layout.',
    ),
    lower: visual(
      'sb-ads-lower.webp',
      'Owner at a laptop and phone beside verified ad call and booked job cards logged in the CRM.',
      'Verified ad calls and booked jobs logged after the click, shown as an illustrative layout.',
    ),
  },
  {
    path: '/goleta-seo',
    kind: 'location',
    slug: 'goleta-seo',
    mid: visual(
      'goleta-seo-mid.webp',
      'Old Town Goleta street with palm trees, a mountain backdrop, and map pins along the storefronts.',
      'Local search visibility along Old Town Goleta, shown as an illustrative layout.',
    ),
    lower: visual(
      'goleta-seo-lower.webp',
      'Front-desk staff beside a Google Maps call notification routed to the CRM in Goleta.',
      'A Goleta Maps call routed into the CRM, shown as an illustrative layout.',
    ),
  },
  {
    path: '/central-coast-marketing',
    kind: 'location',
    slug: 'central-coast-marketing',
    mid: visual(
      'cc-mkt-mid.webp',
      'Central Coast coastline and Highway 101 corridor labeled with Santa Barbara, Goleta, Ventura, Santa Ynez, and San Luis Obispo.',
      'One region covering five local markets along the Highway 101 corridor.',
    ),
    lower: visual(
      'cc-mkt-lower.webp',
      'Coastal town street with Maps, website, and CRM leads collected in one Central Coast inbox.',
      'Maps, website, and CRM leads from every town in one inbox, shown as an illustrative layout.',
    ),
  },
  {
    path: '/industries/restaurants-hospitality',
    kind: 'industry',
    slug: 'restaurants-hospitality',
    mid: visual(
      'rest-mid.webp',
      'Chef plating a dish beside a Google Maps menu and hours card for a Santa Barbara restaurant.',
      'Menu, hours, and directions on the listing a diner actually opens.',
    ),
    lower: visual(
      'rest-lower.webp',
      'Evening restaurant table with a confirmed reservation card for a party of two.',
      'A reserved table confirmed after the guest finds the restaurant.',
    ),
  },
  {
    path: '/industries/dentists',
    kind: 'industry',
    slug: 'dentists',
    mid: visual(
      'dent-mid.webp',
      'Bright dental consult room with new-patient online booking routed to the CRM.',
      'New-patient booking captured while the dentist is with a patient.',
    ),
    lower: visual(
      'dent-lower.webp',
      'Hygienist and patient at a front desk with an automated review request card.',
      'A review request sent after the visit, shown as an illustrative layout.',
    ),
  },
  {
    path: '/industries/med-spas',
    kind: 'industry',
    slug: 'med-spas',
    mid: visual(
      'medspa-mid.webp',
      'Quiet treatment room with a private consult booked card saved in the CRM.',
      'A private consult booked and saved, shown as an illustrative layout.',
    ),
    lower: visual(
      'medspa-lower.webp',
      'Spa products and folded towels with a repeat-client follow-up card from the CRM.',
      'Repeat-client follow-up after the visit, shown as an illustrative layout.',
    ),
  },
  {
    path: '/industries/lawyers',
    kind: 'industry',
    slug: 'lawyers',
    mid: visual(
      'law-mid.webp',
      'Santa Barbara counsel courtyard with a local practice Maps card.',
      'Local practice visibility for a Santa Barbara firm, shown as an illustrative layout.',
    ),
    lower: visual(
      'law-lower.webp',
      'Law office desk overlooking palms with every inquiry answered and a private consultation scheduled.',
      'Each inquiry answered with a booked consultation time.',
    ),
  },
];

const BY_PATH = new Map(INBODY_BATCH1.map((page) => [page.path, page]));

export function inbodyVisualsForPath(path: string): BodyVisuals | undefined {
  const page = BY_PATH.get(path);
  if (!page) return undefined;
  return { mid: page.mid, lower: page.lower };
}

export function locationBodyVisuals(slug: string): BodyVisuals | undefined {
  return inbodyVisualsForPath(`/${slug}`);
}

export function industryBodyVisuals(slug: string): BodyVisuals | undefined {
  return inbodyVisualsForPath(`/industries/${slug}`);
}
