import { aLaCarteServices } from '@/data/a-la-carte-services'
import { pricingPlan } from '@/data/pricing'
import { ADDONS } from '@/lib/addons'

export type CompareFocus = 'all' | 'sbmc' | 'agency' | 'diy'

export type CompareColumnId = 'sbmc' | 'agency' | 'diy'

export const COMPARE_COLUMNS: Array<{
  id: CompareColumnId
  name: string
  price: string
  note: string
}> = [
  {
    id: 'sbmc',
    name: 'Santa Barbara Marketing Co',
    price: `$${pricingPlan.monthlyAmount}/mo`,
    note: 'The Local Lead Plan. No setup fee. Cancel anytime with 30-day written notice.',
  },
  {
    id: 'agency',
    name: 'Typical local marketing agency',
    price: '$1,500 to $3,500+/mo',
    note: 'Often plus $3,000 to $8,000 setup and a 6 to 12 month contract.',
  },
  {
    id: 'diy',
    name: 'DIY website builders',
    price: 'Low sticker price',
    note: 'Wix, Squarespace, or GoDaddy. You spend nights and weekends fixing it.',
  },
]

export const COMPARE_ROWS: Array<{
  label: string
  sbmc: string
  agency: string
  diy: string
}> = [
  {
    label: 'Custom website build',
    sbmc: 'Included. A custom site built to take the call on a phone, typically live in about 30 days.',
    agency: 'Usually a separate project fee on top of the monthly retainer.',
    diy: 'A template you assemble yourself. Fine for a brochure. Weak as a lead system.',
  },
  {
    label: 'Local SEO and Google Business Profile optimization',
    sbmc: 'Included. Listing work, local pages, and on-site SEO aimed at searches you can win in this county.',
    agency: 'Often sold as its own retainer, or bundled into a larger monthly fee.',
    diy: 'Not included. The builder hosts a site. Maps ranking is still your job.',
  },
  {
    label: 'AI Search (GEO) and JSON-LD schema',
    sbmc: 'Included. Schema markup and pages written so search and AI answers can cite a real local business.',
    agency: 'Sometimes offered as an extra. Often missing from older retainers.',
    diy: 'Rarely included. Most templates ship thin markup, if any.',
  },
  {
    label: 'Full CRM and missed-call text-back',
    sbmc: 'Included. Leads land in our CRM. A missed call gets a text, not a voicemail they will not return.',
    agency: 'Usually a third-party tool you buy, or a spreadsheet the account manager updates.',
    diy: 'Not included. Forms go to an inbox. Missed calls stay missed.',
  },
  {
    label: 'Hosting and ongoing updates',
    sbmc: 'Included on The Local Lead Plan. Hosting, SSL, and updates stay with the local team.',
    agency: 'Sometimes included, sometimes billed as hosting plus hourly changes.',
    diy: 'You pay the builder, then you still make every edit yourself.',
  },
  {
    label: 'Contract terms',
    sbmc: `$${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount.toLocaleString('en-US')}/yr. No setup fee. Cancel anytime with 30-day written notice.`,
    agency: 'Commonly a 6 to 12 month contract, plus a setup invoice before work starts.',
    diy: 'Month to month on the builder. The hidden cost is your time.',
  },
  {
    label: 'Turnaround time',
    sbmc: 'Website typically live in about 30 days after logins, photos, and content are in.',
    agency: 'Often 6 to 12 weeks, depending on the retainer and how many vendors are involved.',
    diy: 'As fast as your evenings allow. Many sites stall half finished.',
  },
  {
    label: 'Local Santa Barbara white-glove support',
    sbmc: 'A Santa Barbara team. Call (805) 307-7600. Office at 10 E Yanonali St Ste 150. Hours 24/7.',
    agency: 'Varies. Some shops are local. Many route you through a remote account manager.',
    diy: 'Help docs and a chat queue. Nobody comes to the shop.',
  },
]

export const COMPARE_DELIVERABLES: Array<{
  label: string
  sbmc: boolean
  agency: boolean
  diy: boolean
}> = [
  { label: 'Custom website', sbmc: true, agency: true, diy: false },
  { label: 'Local SEO and Maps work', sbmc: true, agency: true, diy: false },
  { label: 'AI Search and schema', sbmc: true, agency: false, diy: false },
  { label: 'Full CRM and missed-call text-back', sbmc: true, agency: false, diy: false },
  { label: 'Hosting and updates', sbmc: true, agency: true, diy: false },
  { label: 'No long contract', sbmc: true, agency: false, diy: true },
  { label: 'Local white-glove support', sbmc: true, agency: false, diy: false },
]

export const COMPARE_COST_BARS = [
  {
    id: 'sbmc' as const,
    label: 'SBMC',
    monthly: pricingPlan.monthlyAmount,
    display: `$${pricingPlan.monthlyAmount}/mo`,
  },
  {
    id: 'agency' as const,
    label: 'Typical agency',
    monthly: 2500,
    display: '$1,500 to $3,500+/mo',
  },
  {
    id: 'diy' as const,
    label: 'DIY builder',
    monthly: 40,
    display: 'Low sticker, high owner time',
  },
]

export const COMPARE_ALACARTE = aLaCarteServices.map((service) => ({
  name: service.name,
  href: service.href,
  priceLabel: service.priceLabel,
  blurb: service.cardBlurb,
}))

export const COMPARE_ADDONS = [
  {
    name: ADDONS.voice_ai.name,
    price: `$${ADDONS.voice_ai.monthlyAmount}/mo`,
    href: '/pricing',
    blurb: ADDONS.voice_ai.blurb,
  },
  {
    name: ADDONS.chat_ai.name,
    price: `$${ADDONS.chat_ai.monthlyAmount}/mo`,
    href: '/pricing',
    blurb: ADDONS.chat_ai.blurb,
  },
] as const
