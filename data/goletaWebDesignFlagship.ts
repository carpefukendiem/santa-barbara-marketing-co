import type { FaqItem } from '@/data/faqs'

export const GOLETA_WEB_DESIGN_PATH = '/goleta-web-design' as const

export const goletaWebDesignMeta = {
  title: 'Goleta Web Design for Local Businesses',
  description:
    'Goleta web design for Old Town, Hollister, Calle Real, UCSB, and Isla Vista. Custom sites built to take the call. The Local Lead Plan is $297 a month.',
  h1: 'Goleta web design for Old Town, Hollister, and the UCSB corridor.',
} as const

export type IndustryId = 'home-services' | 'auto-trades' | 'dental-wellness'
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
    label: 'Goleta Home Services',
    business: 'Hollister Home Repair',
    place: 'Goleta',
    query: 'goleta web design',
    headline: 'Same-day repair, with a tap to call.',
    offer: 'Home services for Old Town, Goleta Valley, and the Hollister corridor.',
    hours: 'Open 24/7 for emergency calls',
    schemaType: 'GeneralContractor',
    formPrompt: 'What needs fixing?',
  },
  {
    id: 'auto-trades',
    label: 'Old Town Auto & Trades',
    business: 'Old Town Auto Care',
    place: 'Old Town Goleta',
    query: 'web designers in goleta',
    headline: 'The bay, the hours, and a service request.',
    offer: 'Auto and trade work on Hollister. Clear services beat a brand film.',
    hours: 'Weekday bays, phones answered 24/7',
    schemaType: 'AutoRepair',
    formPrompt: 'Year, make, and need?',
  },
  {
    id: 'dental-wellness',
    label: 'Goleta Dental & Wellness',
    business: 'Calle Real Dental',
    place: 'Goleta',
    query: 'dentist calle real goleta',
    headline: 'A calm first screen and a visit request.',
    offer: 'Dental and wellness visits near Calle Real. New patients can request a time here.',
    hours: 'Weekday visits, phones answered 24/7',
    schemaType: 'Dentist',
    formPrompt: 'What visit do you need?',
  },
]

export const speedTargets = [
  {
    id: 'lcp',
    label: 'LCP',
    value: '0.9s',
    detail:
      'Largest Contentful Paint stays under one second on this build target. A student on a phone in Isla Vista is the test, not a campus lab laptop.',
  },
  {
    id: 'cls',
    label: 'CLS',
    value: '0.02',
    detail:
      'Layout stays still while fonts and photos arrive. Call and booking buttons do not jump under a thumb.',
  },
  {
    id: 'tap',
    label: 'Mobile Tap Targets',
    value: '44px+',
    detail:
      'Call, directions, and the request form sit in thumb range on a 390 pixel phone on Hollister or in Old Town.',
  },
  {
    id: 'edge',
    label: 'Edge Hosting',
    value: 'Global',
    detail:
      'The site is served from the edge, with SSL, backups, and monitoring. Hosting is included on The Local Lead Plan.',
  },
] as const

export const goletaWebDesignFaqs: FaqItem[] = [
  {
    category: 'websites',
    question: 'What does Goleta web design cost?',
    answer:
      'The Local Lead Plan is $297 a month or $2,970 a year. It includes custom website design and build, local SEO, Google Business Profile, a full CRM, managed hosting, and ongoing updates. There is no setup fee. Standalone options include managed hosting at $40 a month, Technical Setup at $400, and Local SEO Technical Optimization at $500.',
  },
  {
    category: 'websites',
    question: 'Do you work with web designers in Goleta as a local studio?',
    answer:
      'Santa Barbara Marketing Co. designs and builds Goleta sites from the Santa Barbara office at 10 E Yanonali St Ste 150. The first screen names Goleta, Old Town, Hollister, Calle Real, UCSB, or Isla Vista when that is the market.',
  },
  {
    category: 'websites',
    question: 'How long does a Goleta business website take to build?',
    answer:
      'A marketing site is typically live in 30 days once we have your logins, photos, and content. Booking tools or a large original photo library add time.',
  },
  {
    category: 'websites',
    question: 'Will the site work on a phone in Isla Vista or Old Town?',
    answer:
      'That is the design target. Readable type, compressed images, hours on the first screen, and a tap that actually calls you. Deep links from Maps have to stand alone at 11 p.m.',
  },
  {
    category: 'websites',
    question: 'Do forms and missed calls go into our CRM?',
    answer:
      'Yes. Quote forms, visit requests, and missed-call follow-up route into our CRM so a lead does not sit in an inbox.',
  },
  {
    category: 'working-together',
    question: 'How do I cancel?',
    answer:
      'Cancel anytime with 30-day written notice. Support is 24/7. Call (805) 307-7600 or email info@sbmc.io. The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export const goletaWebDesignAnswer =
  'Goleta web design from Santa Barbara Marketing Co. is a custom mobile-first website for Old Town Goleta, Hollister Ave, Calle Real, the UCSB and Isla Vista corridor, and Goleta Valley trades and clinics. The first screen names Goleta, the hours, and a tap to call. A marketing site is typically live in 30 days once we have logins, photos, and content. The Local Lead Plan is $297 a month or $2,970 a year and includes the custom site, local SEO, Google Business Profile, a full CRM, managed hosting, and ongoing updates, with no setup fee.'

export const proofStudies = [
  {
    slug: '101-jiu-jitsu-kickboxing',
    client: '101 Jiu Jitsu & Kickboxing',
    place: 'Goleta',
    href: '/work/101-jiu-jitsu-kickboxing',
    summary:
      'A Goleta gym. Next.js rebuild, schedule and offer pages, local SEO, and a membership campaign.',
  },
] as const
