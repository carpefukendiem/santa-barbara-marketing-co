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

export const INBODY_BATCH2: InbodyPageVisuals[] = [
  {
    path: '/industries/plumbing',
    kind: 'industry',
    slug: 'plumbing',
    mid: visual(
      'plumb-mid.webp',
      'Marble bathroom vanity with a Google Maps card ranking an emergency plumber first in Santa Barbara.',
      'Emergency plumber search visibility on Maps, shown as an illustrative layout.',
    ),
    lower: visual(
      'plumb-lower.webp',
      'Technician shaking hands with a homeowner beside a white van and a same-day dispatch booked card.',
      'Same-day dispatch booked and a technician assigned, shown as an illustrative layout.',
    ),
  },
  {
    path: '/industries/hvac',
    kind: 'industry',
    slug: 'hvac',
    mid: visual(
      'hvac-mid.webp',
      'Bright coastal living room beside a sponsored Google Search card for AC tune-up and repair in Santa Barbara.',
      'A high-intent AC repair search with call and booking actions, shown as an illustrative layout.',
    ),
    lower: visual(
      'hvac-lower.webp',
      'Technician and homeowner reviewing a tablet beside cards for a tracked service call, answered visit, and follow-up.',
      'Service call answered, visit scheduled, and follow-up sent, shown as an illustrative layout.',
    ),
  },
  {
    path: '/industries/roofing',
    kind: 'industry',
    slug: 'roofing',
    mid: visual(
      'roof-mid.webp',
      'Spanish tile roof against the Santa Ynez mountains with a Maps card for a Santa Barbara roofing estimate.',
      'Roofing estimate visibility in the local Maps pack, shown as an illustrative layout.',
    ),
    lower: visual(
      'roof-lower.webp',
      'Roofer and homeowner reviewing terracotta tiles and shingles beside a confirmed roof inspection card.',
      'A roof inspection booked and the homeowner notified, shown as an illustrative layout.',
    ),
  },
  {
    path: '/industries/contractors',
    kind: 'industry',
    slug: 'contractors',
    mid: visual(
      'contr-mid.webp',
      'Kitchen remodel plans and hardware on a worktable with a project estimate inquiry saved as a new CRM lead.',
      'A remodel estimate inquiry captured with plans attached, shown as an illustrative layout.',
    ),
    lower: visual(
      'contr-lower.webp',
      'Finished custom kitchen and living space with a five-star craftsmanship review requested in the CRM.',
      'A review requested after the remodel is complete, shown as an illustrative layout.',
    ),
  },
  {
    path: '/industries/electricians',
    kind: 'industry',
    slug: 'electricians',
    mid: visual(
      'elec-mid.webp',
      'Modern home hallway with a licensed electrician Maps ranking and a panel upgrade inquiry routed to the CRM.',
      'Panel upgrade inquiry found on Maps and routed for follow-up, shown as an illustrative layout.',
    ),
    lower: visual(
      'elec-lower.webp',
      'Home EV charger beside a plugged-in car with a quote request logged for same-day follow-up.',
      'An EV charger quote saved and queued for follow-up, shown as an illustrative layout.',
    ),
  },
  {
    path: '/industries/auto-repair',
    kind: 'industry',
    slug: 'auto-repair',
    mid: visual(
      'auto-mid.webp',
      'Technician inspecting an engine in a hillside Santa Barbara shop with a Maps card for local auto repair.',
      'Local auto repair visibility with call and directions, shown as an illustrative layout.',
    ),
    lower: visual(
      'auto-lower.webp',
      'Advisor handing keys to a customer with an automated oil-change service reminder from the CRM.',
      'A service reminder sent after pickup so drivers come back on schedule.',
    ),
  },
  {
    path: '/industries/collision-repair',
    kind: 'industry',
    slug: 'collision-repair',
    mid: visual(
      'coll-mid.webp',
      'Blue sedan in a bright body shop beside a mobile card for a free photo estimate.',
      'Photos sent from a phone for a collision estimate, shown as an illustrative layout.',
    ),
    lower: visual(
      'coll-lower.webp',
      'Silver sedan leaving a Santa Barbara shop at dusk with an insurance and repair status update.',
      'Insurance and repair status updated after the job, shown as an illustrative layout.',
    ),
  },
  {
    path: '/industries/real-estate',
    kind: 'industry',
    slug: 'real-estate',
    mid: visual(
      're-mid.webp',
      'Montecito luxury home at dusk with a private showing requested for Saturday afternoon.',
      'A private showing requested and saved, shown as an illustrative layout.',
    ),
    lower: visual(
      're-lower.webp',
      'Agent meeting buyers over coffee with an open-house follow-up card routing the buyer lead.',
      'Open-house buyer leads captured and routed in seconds, shown as an illustrative layout.',
    ),
  },
  {
    path: '/industries/hotels-lodging',
    kind: 'industry',
    slug: 'hotels-lodging',
    mid: visual(
      'hotel-mid.webp',
      'Boutique hotel pool terrace with a direct booking card saved without an OTA fee.',
      'A direct hotel booking saved without an OTA fee, shown as an illustrative layout.',
    ),
    lower: visual(
      'hotel-lower.webp',
      'Boutique hotel front desk with lemons, olive branches, and a guest inquiry card from the CRM.',
      'A guest inquiry captured at the front desk, shown as an illustrative layout.',
    ),
  },
  {
    path: '/industries/wedding-event-venues',
    kind: 'industry',
    slug: 'wedding-event-venues',
    mid: visual(
      'wed-mid.webp',
      'Vineyard wedding ceremony aisle at golden hour with a top Google result for a Santa Barbara venue.',
      'Wedding venue search visibility for a vineyard estate, shown as an illustrative layout.',
    ),
    lower: visual(
      'wed-lower.webp',
      'Evening reception table under string lights with a venue tour booked card from the CRM.',
      'A venue tour booked after the couple finds the estate, shown as an illustrative layout.',
    ),
  },
];

const BY_PATH = new Map(
  [...INBODY_BATCH1, ...INBODY_BATCH2].map((page) => [page.path, page]),
);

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
