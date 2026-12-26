import type { FaqItem } from '@/data/faqs'

export const WEB_DESIGN_PATH = '/santa-barbara-web-design' as const

export const webDesignMeta = {
  title: 'Santa Barbara Web Design | Custom Local Business Websites',
  description:
    'Santa Barbara web design for custom mobile-first sites, local SEO, and CRM lead routing. The Local Lead Plan is $297 a month. Get started today.',
  h1: 'Santa Barbara web design built to turn local searches into calls.',
} as const

export type IndustryId = 'home-services' | 'hospitality' | 'medical'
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
    id: 'home-services',
    label: 'Home Services',
    business: 'Harbor Plumbing',
    place: 'Santa Barbara',
    query: 'plumber santa barbara',
    headline: 'Same-day repair, with a tap to call.',
    offer: 'Leaks, water heaters, and drain work across the South Coast.',
    hours: 'Open 24/7 for emergency calls',
    schemaType: 'Plumber',
    formPrompt: 'What needs fixing?',
  },
  {
    id: 'hospitality',
    label: 'Hospitality',
    business: 'Funk Zone Kitchen',
    place: 'Santa Barbara',
    query: 'restaurant funk zone',
    headline: 'Hours, the room, and a table request.',
    offer: 'Dinner on the waterfront. Walk-ins welcome when the board allows.',
    hours: 'Dinner from 5:00 pm',
    schemaType: 'Restaurant',
    formPrompt: 'Party size and time?',
  },
  {
    id: 'medical',
    label: 'Medical & Wellness',
    business: 'Mesa Family Clinic',
    place: 'Santa Barbara',
    query: 'clinic the mesa',
    headline: 'A calm first screen and a visit request.',
    offer: 'Primary care on the Mesa. New patients can request a visit here.',
    hours: 'Weekday visits, phones answered 24/7',
    schemaType: 'MedicalClinic',
    formPrompt: 'What visit do you need?',
  },
]

export const speedTargets = [
  {
    id: 'lcp',
    label: 'LCP',
    value: '0.9s',
    detail:
      'Largest Contentful Paint stays under one second on this build target. The first screen is type, a call action, and a compressed photo, not a video wall.',
  },
  {
    id: 'cls',
    label: 'CLS',
    value: '0.02',
    detail:
      'Layout stays still while fonts and images arrive. Buttons do not jump under a thumb that is already reaching for Call.',
  },
  {
    id: 'tap',
    label: 'Mobile Tap Targets',
    value: '44px+',
    detail:
      'Call, directions, and the quote form sit in thumb range. Targets stay at least 44 pixels, including on a 390 pixel phone.',
  },
  {
    id: 'edge',
    label: 'Edge Hosting',
    value: 'Global',
    detail:
      'The site is served from the edge, with SSL, backups, and monitoring. Hosting is included on The Local Lead Plan.',
  },
] as const

export const webDesignFaqs: FaqItem[] = [
  {
    category: 'websites',
    question: 'What does Santa Barbara web design cost?',
    answer:
      'The Local Lead Plan is $297 a month or $2,970 a year. It includes custom website design and build, local SEO, Google Business Profile, a full CRM, managed hosting, and ongoing updates. There is no setup fee. Standalone options include managed hosting at $40 a month, Technical Setup at $400, and Local SEO Technical Optimization at $500.',
  },
  {
    category: 'websites',
    question: 'How long does a Santa Barbara business website take to build?',
    answer:
      'A marketing site is typically live in 30 days once we have your logins, photos, and content. Booking tools, bilingual pages, or a large original photo library add time. We give a dated outline and say so if we are waiting on assets.',
  },
  {
    category: 'websites',
    question: 'What is included in a custom SBMC website?',
    answer:
      'Custom mobile-first design, copy for the pages that take the call, local SEO architecture, schema, a quote form routed to our CRM, managed hosting, and ongoing updates on The Local Lead Plan. We do not swap a logo onto a cloned theme.',
  },
  {
    category: 'websites',
    question: 'Will the site work on a phone on State Street or in Goleta?',
    answer:
      'That is the design target. Readable type, compressed images, a tap target that actually calls you, and no popover covering the number. We check the 390 pixel layout before we sign off the laptop view.',
  },
  {
    category: 'websites',
    question: 'Do forms and missed calls go into our CRM?',
    answer:
      'Yes. Quote forms and missed-call follow-up route into our CRM so a lead does not sit in an inbox. You see the inquiry, the next step, and the history in one place.',
  },
  {
    category: 'working-together',
    question: 'How do I cancel?',
    answer:
      'Cancel anytime with 30-day written notice. Support is 24/7. Call (805) 307-7600 or email info@sbmc.io. The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export const webDesignAnswer =
  'Santa Barbara web design from Santa Barbara Marketing Co. is a custom mobile-first website with local SEO architecture and CRM lead routing. A marketing site is typically live in 30 days once we have logins, photos, and content. The Local Lead Plan is $297 a month or $2,970 a year and includes the custom site, local SEO, Google Business Profile, a full CRM, managed hosting, and ongoing updates, with no setup fee. Standalone options are managed hosting at $40 a month, Technical Setup at $400, and Local SEO Technical Optimization at $500.'

export const proofStudies = [
  {
    slug: 'freds-upholstery',
    client: "Fred's Upholstery",
    place: 'Santa Barbara',
    href: '/work/freds-upholstery',
    summary:
      'A family upholstery shop at 132 Garden Street. The live site and the full case study are on the work page.',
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
      'A Goleta gym. Next.js rebuild, schedule and offer pages, local SEO, and a membership campaign.',
  },
] as const
