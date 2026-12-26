import type { FaqItem } from '@/data/faqs'

export const GOOGLE_ADS_PATH = '/santa-barbara-google-ads' as const

export const googleAdsMeta = {
  title: 'Santa Barbara Google Ads for Phone Calls',
  description:
    'Santa Barbara Google Ads and Google advertising for hire-intent search, including AdWords queries. Management $150/mo plus ad spend. Get started.',
  h1: 'Santa Barbara Google Ads built for phone calls, not wasted clicks.',
} as const

export type VerticalId =
  | 'plumbing-hvac'
  | 'med-spa-dental'
  | 'auto-collision'
  | 'legal-remodel'

export type SearchAdPreview = {
  query: string
  displayUrl: string
  headline: string
  description: string
  callLabel: string
  location: string
  sitelinks: readonly [string, string, string, string]
  negatives: readonly string[]
  blockedQuery: string
  crmSource: string
  crmNote: string
}

export type VerticalAd = {
  id: VerticalId
  label: string
  ad: SearchAdPreview
}

export const verticalAds: readonly VerticalAd[] = [
  {
    id: 'plumbing-hvac',
    label: 'Plumbing & HVAC',
    ad: {
      query: 'emergency plumber santa barbara',
      displayUrl: 'www.example-shop.com/santa-barbara-plumber',
      headline: 'Emergency Plumber in Santa Barbara',
      description:
        'Same-day leak, drain, and water heater calls across Santa Barbara, Goleta, and Montecito. Tap to call.',
      callLabel: 'Call the shop',
      location: 'Santa Barbara, CA',
      sitelinks: ['Water heaters', 'Drain clearing', 'Goleta service', 'Hours and area'],
      negatives: ['diy', 'how to unclog', 'youtube', 'jobs', 'salary'],
      blockedQuery: 'how to unclog a drain yourself',
      crmSource: 'Google Ads call',
      crmNote:
        'Working model of call attribution. The source, the query, and the landing page land in our CRM. This is not a live client log.',
    },
  },
  {
    id: 'med-spa-dental',
    label: 'Med Spa & Dental',
    ad: {
      query: 'dental implants santa barbara',
      displayUrl: 'www.example-shop.com/santa-barbara-implants',
      headline: 'Dental Implants in Santa Barbara',
      description:
        'Consults for implants and restorative work in Santa Barbara. Call the office from the ad.',
      callLabel: 'Call the office',
      location: 'Santa Barbara, CA',
      sitelinks: ['Implant consult', 'New patients', 'Montecito', 'Office hours'],
      negatives: ['groupon', 'diy whitening', 'dental school', 'jobs', 'free'],
      blockedQuery: 'diy teeth whitening at home',
      crmSource: 'Google Ads call',
      crmNote:
        'Working model of a booked consult path. Call length and landing page sit in our CRM so a click is not treated as a patient.',
    },
  },
  {
    id: 'auto-collision',
    label: 'Auto & Collision',
    ad: {
      query: 'collision repair goleta',
      displayUrl: 'www.example-shop.com/goleta-collision',
      headline: 'Collision Repair in Goleta',
      description:
        'Insurance and customer-pay body work for Goleta and Santa Barbara drivers. Call from the ad.',
      callLabel: 'Call the shop',
      location: 'Goleta, CA',
      sitelinks: ['Insurance claims', 'Estimates', 'Santa Barbara', 'Shop hours'],
      negatives: ['diy', 'junkyard', 'parts only', 'salvage auction', 'jobs'],
      blockedQuery: 'diy bumper repair kit',
      crmSource: 'Google Ads call',
      crmNote:
        'Working model of a shop call. Our CRM records the campaign, the query, and whether the caller asked for an estimate.',
    },
  },
  {
    id: 'legal-remodel',
    label: 'Legal & Home Remodel',
    ad: {
      query: 'kitchen remodel santa barbara',
      displayUrl: 'www.example-shop.com/santa-barbara-remodel',
      headline: 'Kitchen Remodel in Santa Barbara',
      description:
        'Design-build kitchen and bath work for Santa Barbara, Montecito, and Carpinteria homes. Call to talk scope.',
      callLabel: 'Call the studio',
      location: 'Santa Barbara, CA',
      sitelinks: ['Kitchen remodels', 'Bath remodels', 'Carpinteria', 'Project process'],
      negatives: ['diy', 'ikea hack', 'jobs', 'internship', 'free plans'],
      blockedQuery: 'ikea kitchen remodel ideas',
      crmSource: 'Google Ads call',
      crmNote:
        'Working model of a remodel inquiry. Our CRM keeps the query and the page that took the call, without inventing a close rate.',
    },
  },
]

export const junkQueries = [
  {
    id: 'diy-drain',
    label: 'how to unclog a drain yourself',
    reason: 'DIY intent. The searcher wants a video, not a plumber on the way.',
  },
  {
    id: 'jobs',
    label: 'plumber jobs santa barbara',
    reason: 'Hiring intent. Job seekers click ads and never book a service call.',
  },
  {
    id: 'free',
    label: 'free dental advice',
    reason: 'Research with no appointment. The click spends budget and skips the phone.',
  },
  {
    id: 'parts',
    label: 'used bumper for sale',
    reason: 'Parts shopping. Collision shops need estimate calls, not salvage browsers.',
  },
  {
    id: 'vacation',
    label: 'santa barbara vacation rentals',
    reason: 'Visitor planning. A resident service campaign should not pay for trip research.',
  },
] as const

export const googleAdsAnswer =
  'Santa Barbara Google Ads management at Santa Barbara Marketing Co is Google advertising for hire-intent search in this city, including queries that still say AdWords. We run Search campaigns with tight geo, a negative-keyword shield, landing pages that take the call, and call attribution in our CRM. Management is $150 a month plus the ad spend you pay Google. The Local Lead Plan is $297 a month or $2,970 a year when you also need the website, local SEO, and full CRM. The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.'

export const googleAdsFaqs: FaqItem[] = [
  {
    category: 'ads',
    question: 'What does Santa Barbara Google Ads management include?',
    answer:
      'We build and manage Search campaigns for hire-intent queries in Santa Barbara, Goleta, Montecito, and Carpinteria. That includes geo targeting, negative keywords, ad copy, landing-page alignment, call tracking, and a monthly report. Google advertising is the product. AdWords is the older name many owners still type.',
  },
  {
    category: 'ads',
    question: 'How much does Santa Barbara Google Ads management cost?',
    answer:
      'White-glove Google Ads management is $150 a month plus the ad spend you pay Google. There is no percentage-of-spend tax. You own the ad account. The Local Lead Plan is $297 a month or $2,970 a year for the custom website, local SEO, full CRM, and hosting that can sit beside the campaigns.',
  },
  {
    category: 'ads',
    question: 'Do I keep ownership of the Google Ads account?',
    answer:
      'Yes. You own the Google Ads account 100 percent. Ad spend is billed by Google on your card. Our fee is for management, tracking, and the weekly search-term work.',
  },
  {
    category: 'ads',
    question: 'Why do Santa Barbara ads waste money?',
    answer:
      'The usual leak is broad match, a radius that swallows other cities, trip-planning queries, and a homepage that never asks for the call. We fence the geo, block junk searches, and send paid traffic to a page built for that query.',
  },
  {
    category: 'ads',
    question: 'Can ads replace local SEO?',
    answer:
      'Ads can put the phone in play while organic work is still catching up. They stop when spend stops. Local SEO and the Google Business Profile keep working after a campaign pauses. Many shops run both.',
  },
  {
    category: 'ads',
    question: 'How do I cancel?',
    answer:
      'Cancel anytime with 30-day written notice. Support is 24/7. Call (805) 307-7600 or email info@sbmc.io.',
  },
]

export const proofStudies = [
  {
    slug: '101-jiu-jitsu-kickboxing',
    client: '101 Jiu Jitsu & Kickboxing',
    place: 'Goleta',
    href: '/work/101-jiu-jitsu-kickboxing',
    summary:
      'A Goleta gym. Next.js rebuild, schedule and offer pages, local SEO, and a Google Ads campaign for a summer membership special.',
  },
  {
    slug: 'donahue-inspection',
    client: 'Donahue Inspection',
    place: 'Santa Barbara',
    href: '/work/donahue-inspection',
    summary:
      'Termite inspections, real estate reports, and pest service across Santa Barbara County. Site and local search built around that work.',
  },
  {
    slug: 'freds-upholstery',
    client: "Fred's Upholstery",
    place: 'Santa Barbara',
    href: '/work/freds-upholstery',
    summary:
      'A family upholstery shop at 132 Garden Street. Verified map ranks and search numbers live on the full case study.',
  },
] as const
