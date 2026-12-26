import type { FaqItem } from '@/data/faqs'

export const STRATEGY_PATH = '/services/strategy' as const

export const strategyMeta = {
  title: 'Santa Barbara Digital Marketing Strategy',
  description:
    'Digital marketing strategy in Santa Barbara: website, Local SEO, Google Ads, and our CRM in one 90-day plan. The Local Lead Plan is $297 a month.',
  h1: 'Digital marketing strategy in Santa Barbara built for measurable leads.',
} as const

export type StageId = 'launch' | 'page-two' | 'scaling'

export type ChannelWeight = {
  id: 'website' | 'local-seo' | 'google-ads' | 'crm'
  label: string
  weight: number
  note: string
}

export type GrowthStage = {
  id: StageId
  label: string
  summary: string
  mix: readonly ChannelWeight[]
  sequence: readonly string[]
  pricing: string
}

export const growthStages: readonly GrowthStage[] = [
  {
    id: 'launch',
    label: 'New / Local Launch',
    summary:
      'The business is new, or the current site cannot take a call. First job: a site and a listing that agree, then a CRM path so the first inquiries are not lost.',
    mix: [
      {
        id: 'website',
        label: 'Website',
        weight: 40,
        note: 'First screen names the offer, hours, and a tap to call.',
      },
      {
        id: 'local-seo',
        label: 'Local SEO',
        weight: 30,
        note: 'Google Business Profile, NAP, and the pages Maps can trust.',
      },
      {
        id: 'google-ads',
        label: 'Google Ads',
        weight: 10,
        note: 'Hold spend until the site and the phone path can convert.',
      },
      {
        id: 'crm',
        label: 'Our CRM',
        weight: 20,
        note: 'Forms and missed calls land in one full CRM from day one.',
      },
    ],
    sequence: [
      'Week 1 to 2: lock NAP, offer, and the first phone screen.',
      'Week 3 to 6: ship the site, listing, and CRM routing.',
      'Week 7 to 12: measure calls and forms before adding paid search.',
    ],
    pricing:
      'The Local Lead Plan is $297/mo or $2,970/yr. Google Ads stays off until the site can take the call.',
  },
  {
    id: 'page-two',
    label: 'Stuck on Page 2',
    summary:
      'The business already exists. Searchers find competitors first. The plan sequences Local SEO and the site before more scattered spend.',
    mix: [
      {
        id: 'website',
        label: 'Website',
        weight: 25,
        note: 'Fix the pages that stall on a phone and hide the number.',
      },
      {
        id: 'local-seo',
        label: 'Local SEO',
        weight: 40,
        note: 'Map Pack work, citations, reviews, and local pages.',
      },
      {
        id: 'google-ads',
        label: 'Google Ads',
        weight: 15,
        note: 'A tight Search campaign can cover the gap while Maps catch up.',
      },
      {
        id: 'crm',
        label: 'Our CRM',
        weight: 20,
        note: 'Attribute every call and form so the sequence can be judged.',
      },
    ],
    sequence: [
      'Days 1 to 30: audit the listing, the site, and the leak in follow-up.',
      'Days 31 to 60: ship Local SEO and the conversion fixes.',
      'Days 61 to 90: add Search ads only for the jobs the phone can take.',
    ],
    pricing:
      'Start on The Local Lead Plan at $297/mo. Standalone Google Ads management is $150/mo plus ad spend when the site is ready.',
  },
  {
    id: 'scaling',
    label: 'Scaling Multi-Channel',
    summary:
      'The site and the listing already produce calls. Growth now means sequenced channels, one CRM, and a 90-day scoreboard.',
    mix: [
      {
        id: 'website',
        label: 'Website',
        weight: 20,
        note: 'Keep conversion pages current as offers and cities change.',
      },
      {
        id: 'local-seo',
        label: 'Local SEO',
        weight: 25,
        note: 'Defend the Map Pack and expand the cities you can actually serve.',
      },
      {
        id: 'google-ads',
        label: 'Google Ads',
        weight: 30,
        note: 'Buy hire-intent search without sending it to a weak page.',
      },
      {
        id: 'crm',
        label: 'Our CRM',
        weight: 25,
        note: 'One record for ads, forms, missed calls, and the next step.',
      },
    ],
    sequence: [
      'Month 1: confirm attribution in our CRM and pause channels that cannot be measured.',
      'Month 2: scale the channel that produces booked work, not vanity traffic.',
      'Month 3: review the mix, the spend, and the next 90 days in writing.',
    ],
    pricing:
      'The Local Lead Plan remains $297/mo or $2,970/yr. Add Google Ads at $150/mo plus ad spend, or social ads at $200/mo plus ad spend.',
  },
]

export const strategyAnswer =
  'Digital marketing strategy in Santa Barbara from Santa Barbara Marketing Co. is a written 90-day sequence for website, Local SEO, Google Ads, and our CRM. It is for owners searching for a digital marketing agency in Santa Barbara, internet marketing, web marketing, or online advertising who need a plan before more vendors. The Local Lead Plan is $297 a month or $2,970 a year and includes the custom site, local SEO, Google Business Profile, a full CRM, managed hosting, and ongoing updates, with no setup fee. Standalone Google Ads management is $150 a month plus ad spend.'

export const strategyFaqs: FaqItem[] = [
  {
    category: 'strategy',
    question: 'What does a Santa Barbara digital marketing agency actually plan?',
    answer:
      'We write the sequence: what to run first, what to wait on, and how we will know in 90 days. Website, Local SEO, Google Ads, and our CRM are named as separate jobs. The plan is a working document, not a binder.',
  },
  {
    category: 'strategy',
    question: 'How is this different from hiring scattered vendors?',
    answer:
      'Scattered vendors each own one channel and none own the lead. One Santa Barbara growth system keeps the site, the listing, the ads, and our CRM on the same NAP, the same offer, and the same 90-day scoreboard.',
  },
  {
    category: 'strategy',
    question: 'What does digital marketing strategy cost?',
    answer:
      'The Local Lead Plan is $297 a month or $2,970 a year. It includes custom website design, local SEO, Google Business Profile, a full CRM, managed hosting, and ongoing updates. There is no setup fee. Standalone Google Ads management is $150 a month plus ad spend. You own the ads account.',
  },
  {
    category: 'strategy',
    question: 'Do you cover internet marketing, web marketing, and online advertising?',
    answer:
      'Yes. Those searches usually mean the same job: get found, take the call, and follow up. We sequence the website, local search, and paid search instead of buying every channel at once.',
  },
  {
    category: 'strategy',
    question: 'Is strategic branding part of the plan?',
    answer:
      'The plan names the offer, the cities, and the first screen a customer sees. That is the brand work a local business can staff. We do not sell a separate brand film as a substitute for a site that takes the call.',
  },
  {
    category: 'working-together',
    question: 'How do I cancel?',
    answer:
      'Cancel anytime with 30-day written notice. Support is 24/7. Call (805) 307-7600 or email info@sbmc.io. The office is 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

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
