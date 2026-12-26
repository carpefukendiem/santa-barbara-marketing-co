import type { FaqItem } from '@/data/faqs'

export const SYV_WEB_DESIGN_PATH = '/santa-ynez-valley-web-design' as const

export const syvWebDesignMeta = {
  title: 'Santa Ynez Valley Web Design | Solvang',
  description:
    'Santa Ynez Valley web design for Solvang, Santa Ynez, Los Olivos, Buellton, and Ballard. Custom sites that take the call. The Local Lead Plan is $297/mo.',
  h1: 'Santa Ynez Valley web design for Solvang, Los Olivos, and wine country.',
} as const

export type IndustryId = 'tasting-room' | 'boutique-hotel' | 'home-services'
export type ViewportMode = 'mobile' | 'desktop'

export type IndustryPreset = {
  id: IndustryId
  label: string
  business: string
  place: string
  query: string
  headline: string
  offer: string
  hours: string
  schemaType: string
  formPrompt: string
}

export const industryPresets: readonly IndustryPreset[] = [
  {
    id: 'tasting-room',
    label: 'Tasting Room & Winery',
    business: 'Valley Oak Tasting Room',
    place: 'Los Olivos',
    query: 'los olivos wine tasting',
    headline: 'Hours, the tasting, and a visit request.',
    offer: 'Walk-in tastings on Grand Avenue. Club details stay in plain language.',
    hours: 'Tastings Thursday to Monday',
    schemaType: 'Winery',
    formPrompt: 'Party size and day?',
  },
  {
    id: 'boutique-hotel',
    label: 'Boutique Hotel / Solvang Shop',
    business: 'Copenhagen House',
    place: 'Solvang',
    query: 'solvang web design',
    headline: 'The room, the hours, and a tap to book.',
    offer: 'A Solvang stay or shop visit. Visitors already parked need the next step.',
    hours: 'Front desk answered 24/7',
    schemaType: 'LodgingBusiness',
    formPrompt: 'Arrival date?',
  },
  {
    id: 'home-services',
    label: 'Valley Home Services',
    business: 'Buellton Home Repair',
    place: 'Buellton',
    query: 'santa ynez web design',
    headline: 'Same-day help, with a tap to call.',
    offer: 'Trades serving Buellton, Santa Ynez, Ballard, and the ranch roads.',
    hours: 'Open 24/7 for emergency calls',
    schemaType: 'GeneralContractor',
    formPrompt: 'What needs fixing?',
  },
]

export const speedTargets = [
  {
    id: 'lcp',
    label: 'LCP',
    value: '0.9s',
    detail:
      'Largest Contentful Paint stays under one second on this build target. Highway 246 on a phone is the test, not a studio laptop.',
  },
  {
    id: 'cls',
    label: 'CLS',
    value: '0.02',
    detail:
      'Layout stays still while fonts and photos arrive. Call and tasting buttons do not jump under a thumb.',
  },
  {
    id: 'tap',
    label: 'Mobile Tap Targets',
    value: '44px+',
    detail:
      'Call, directions, and the visit form sit in thumb range on a 390 pixel phone in Solvang or Santa Ynez.',
  },
  {
    id: 'edge',
    label: 'Edge Hosting',
    value: 'Global',
    detail:
      'The site is served from the edge, with SSL, backups, and monitoring. Hosting is included on The Local Lead Plan.',
  },
] as const

export const syvWebDesignFaqs: FaqItem[] = [
  {
    category: 'websites',
    question: 'What does Santa Ynez Valley web design cost?',
    answer:
      'The Local Lead Plan is $297 a month or $2,970 a year. It includes custom website design and build, local SEO, Google Business Profile, a full CRM, managed hosting, and ongoing updates. There is no setup fee. Standalone options include managed hosting at $40 a month, Technical Setup at $400, and Local SEO Technical Optimization at $500.',
  },
  {
    category: 'websites',
    question: 'Do you design sites for Solvang, Santa Ynez, and Los Olivos?',
    answer:
      'Yes. Solvang visitor pages, Los Olivos tasting rooms, Buellton trades, Santa Ynez residents, and Ballard properties do not share a first screen. We name the town and the next step before the phone signal drops.',
  },
  {
    category: 'websites',
    question: 'How long does a valley website take to build?',
    answer:
      'A marketing site is typically live in 30 days once we have your logins, photos, and content. Booking tools, bilingual pages, or a large original photo library add time.',
  },
  {
    category: 'websites',
    question: 'Will the site work on a phone in wine country?',
    answer:
      'That is the design target. Readable type, compressed images, hours on the first screen, and a tap that actually calls you. We check the 390 pixel layout before we sign off the laptop view.',
  },
  {
    category: 'websites',
    question: 'Do tasting requests and missed calls go into our CRM?',
    answer:
      'Yes. Visit forms, shop inquiries, and missed-call follow-up route into our CRM so a lead does not sit in an inbox.',
  },
  {
    category: 'working-together',
    question: 'How do I cancel?',
    answer:
      'Cancel anytime with 30-day written notice. Support is 24/7. Call (805) 307-7600 or email info@sbmc.io. The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export const syvWebDesignAnswer =
  'Santa Ynez Valley web design from Santa Barbara Marketing Co. is a custom mobile-first website for Solvang, Santa Ynez, Los Olivos, Buellton, and Ballard businesses. Tasting rooms, boutique hotels, shops, and valley trades get a first screen that names the town, the hours, and the next step. A marketing site is typically live in 30 days once we have logins, photos, and content. The Local Lead Plan is $297 a month or $2,970 a year and includes the custom site, local SEO, Google Business Profile, a full CRM, managed hosting, and ongoing updates, with no setup fee.'

export const proofStudies = [
  {
    slug: 'mission-sanitation',
    client: 'Mission Sanitation',
    place: 'Solvang',
    href: '/work/mission-sanitation',
    summary:
      'Portable restroom rentals in the Santa Ynez Valley. Chat leads on the site reach the owner by text the moment they come in.',
  },
] as const
