import type { FaqItem } from '@/data/faqs'

export const LOCAL_SEO_PATH = '/services/local-seo' as const

export const localSeoMeta = {
  title: 'Local SEO Services in Santa Barbara for the Map Pack',
  description:
    'Local SEO services from Santa Barbara Marketing Co for Santa Barbara and the Central Coast: Map Pack, Google Business Profile, citations, reviews, schema.',
  h1: 'Local SEO in Santa Barbara that puts you in the Map Pack.',
} as const

export type RankTone = 'first' | 'pack' | 'near' | 'buried'

export type NeighborhoodId =
  | 'downtown'
  | 'funk-zone'
  | 'montecito'
  | 'goleta'
  | 'mesa'

export type NeighborhoodGrid = {
  id: NeighborhoodId
  label: string
  query: string
  pinNote: string
  ranks: readonly number[]
}

export const neighborhoodGrids: readonly NeighborhoodGrid[] = [
  {
    id: 'downtown',
    label: 'Downtown',
    query: 'upholstery santa barbara',
    pinNote: 'A State Street pin usually owns the blocks around it first.',
    ranks: [
      4, 3, 2, 3, 5, 3, 2, 1, 2, 4, 2, 1, 1, 1, 3, 3, 2, 1, 2, 4, 5, 4, 3, 4, 6,
    ],
  },
  {
    id: 'funk-zone',
    label: 'Funk Zone',
    query: 'restaurant funk zone',
    pinNote: 'Waterfront searches stay tight. A few blocks can drop you out of the pack.',
    ranks: [
      6, 4, 3, 3, 4, 4, 2, 1, 2, 3, 3, 1, 1, 1, 2, 4, 2, 1, 2, 3, 7, 5, 3, 4, 5,
    ],
  },
  {
    id: 'montecito',
    label: 'Montecito',
    query: 'electrician montecito',
    pinNote: 'Coast Village Road queries reward a nearby pin and a complete listing.',
    ranks: [
      8, 6, 5, 4, 5, 6, 4, 3, 2, 3, 5, 3, 2, 1, 2, 6, 4, 3, 2, 3, 9, 7, 5, 4, 6,
    ],
  },
  {
    id: 'goleta',
    label: 'Goleta',
    query: 'hvac goleta',
    pinNote: 'Old Town Goleta is its own Map Pack. Downtown ranks do not travel west for free.',
    ranks: [
      12, 9, 7, 8, 11, 9, 6, 4, 5, 8, 7, 4, 2, 3, 6, 9, 5, 3, 4, 7, 14, 10, 8, 9,
      13,
    ],
  },
  {
    id: 'mesa',
    label: 'The Mesa',
    query: 'dentist the mesa',
    pinNote: 'Mesa searches sit south of downtown. The cliff is a real proximity line.',
    ranks: [
      5, 4, 3, 4, 6, 4, 2, 1, 2, 4, 3, 1, 1, 2, 3, 4, 2, 2, 3, 5, 7, 5, 4, 5, 8,
    ],
  },
]

export function rankTone(rank: number): RankTone {
  if (rank === 1) return 'first'
  if (rank <= 3) return 'pack'
  if (rank <= 7) return 'near'
  return 'buried'
}

export function packPosition(ranks: readonly number[]): number {
  const center = ranks[12]
  return typeof center === 'number' ? center : 20
}

export const localSeoFaqs: FaqItem[] = [
  {
    category: 'seo',
    question: 'What does local SEO include for a Santa Barbara business?',
    answer:
      'Local SEO is the work that helps Google and AI assistants trust your business for nearby searches. That includes Google Business Profile engineering, a locked Name, Address, and Phone, citations, local pages, reviews, and schema. The goal is Map Pack visibility and calls from people already looking to hire.',
  },
  {
    category: 'seo',
    question: 'Can a Goleta shop rank in the downtown Santa Barbara Map Pack?',
    answer:
      'Sometimes on the edges, rarely as a default. Google Local weighs proximity, prominence, and relevance. A pin in Old Town Goleta can own Goleta and west-side searches. Downtown State Street queries usually prefer businesses closer to that searcher. We tell you which geography is realistic before the work starts.',
  },
  {
    category: 'seo',
    question: 'How long before local SEO produces more calls?',
    answer:
      'Plan on three to six months for most categories on this coast, assuming the profile, site, citations, and reviews are worked consistently. Faster movement happens when a listing was simply neglected. We will not sell a 30-day Map Pack guarantee.',
  },
  {
    category: 'seo',
    question: 'Do I need a separate page for the Funk Zone, the Mesa, and Montecito?',
    answer:
      'Not if those pages would repeat the same paragraph with a different landmark. We mention neighborhoods as context when they change the search or the offer. Santa Barbara, Goleta, Montecito, and Carpinteria get real treatment because the search behavior is actually different.',
  },
  {
    category: 'seo',
    question: 'Is The Local Lead Plan required for local SEO?',
    answer:
      'No. The Local Lead Plan is $297 a month or $2,970 a year and includes a custom website, local SEO, Google Business Profile, a full CRM, hosting, and ongoing updates. If you only need a technical cleanup or citations, Local SEO Technical Optimization is $500 one-time and the Local Citation Campaign is $300 for the first 3 months, then $49 a month.',
  },
  {
    category: 'seo',
    question: 'How do I cancel?',
    answer:
      'Cancel anytime with 30-day written notice. Support is 24/7. Call (805) 307-7600 or email info@sbmc.io.',
  },
]

export const localSeoAnswer =
  'Local SEO from Santa Barbara Marketing Co. is white-glove work that puts a Santa Barbara or Central Coast business in front of nearby buyers. We engineer the Google Business Profile, lock one exact Name, Address, and Phone across 40+ directories, publish local pages and schema, and keep review requests moving in our CRM. The Local Lead Plan is $297 a month or $2,970 a year. Standalone options start at $300 for citations and $500 for a technical report.'

export const proofStudies = [
  {
    slug: 'freds-upholstery',
    client: "Fred's Upholstery",
    place: 'Santa Barbara',
    href: '/work/freds-upholstery',
    summary:
      'A family upholstery shop at 132 Garden Street. Verified map ranks and search numbers live on the full case study.',
  },
  {
    slug: 'enso-mma',
    client: 'Enso MMA',
    place: 'Santa Barbara',
    href: '/work/enso-mma',
    summary:
      'A Santa Barbara martial arts gym. Site, local search foundation, and follow-up on a full CRM.',
  },
  {
    slug: '101-jiu-jitsu-kickboxing',
    client: '101 Jiu Jitsu & Kickboxing',
    place: 'Goleta',
    href: '/work/101-jiu-jitsu-kickboxing',
    summary:
      'A Goleta gym. Next.js rebuild, schedule and offer pages, local SEO, and a summer membership campaign.',
  },
] as const
