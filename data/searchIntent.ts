/**
 * One primary URL per head term. Competing pages link here with the phrase
 * as anchor text, and their own titles describe a different intent.
 */
export type IntentLink = {
  href: string
  anchor: string
}

export type IntentNote = {
  lead: string
  links: IntentLink[]
}

export const intentNotesByPath: Record<string, IntentNote[]> = {
  '/': [
    {
      lead: 'Head terms have their own pages:',
      links: [
        {
          href: '/santa-barbara-digital-marketing',
          anchor: 'Santa Barbara marketing agency',
        },
        { href: '/services/local-seo', anchor: 'Santa Barbara local SEO' },
        { href: '/services/seo', anchor: 'Santa Barbara SEO' },
        { href: '/services/web-design', anchor: 'web design in Santa Barbara' },
      ],
    },
  ],
  '/services': [
    {
      lead: 'Start with the page that matches the search:',
      links: [
        { href: '/services/local-seo', anchor: 'Santa Barbara local SEO' },
        { href: '/services/seo', anchor: 'Santa Barbara SEO company' },
        { href: '/services/web-design', anchor: 'web design in Santa Barbara' },
        {
          href: '/santa-barbara-digital-marketing',
          anchor: 'Santa Barbara marketing agency',
        },
      ],
    },
  ],
  '/resources': [
    {
      lead: 'These guides support the service pages, which own the head terms:',
      links: [
        { href: '/services/local-seo', anchor: 'Santa Barbara local SEO' },
        { href: '/services/seo', anchor: 'Santa Barbara SEO' },
        { href: '/resources/seo-vs-google-ads', anchor: 'SEO versus Google Ads' },
      ],
    },
  ],
  '/about': [
    {
      lead: 'The city overview for this work is our',
      links: [
        {
          href: '/santa-barbara-digital-marketing',
          anchor: 'Santa Barbara marketing agency',
        },
      ],
    },
  ],
  '/services/local-seo': [
    {
      lead: 'Site structure and pages under the Map Pack are a separate service:',
      links: [{ href: '/services/seo', anchor: 'Santa Barbara SEO' }],
    },
  ],
  '/services/seo': [
    {
      lead: 'Map Pack and listing work, separate from this page, is',
      links: [{ href: '/services/local-seo', anchor: 'Santa Barbara local SEO' }],
    },
    {
      lead: 'If you are choosing a channel first, read',
      links: [
        { href: '/resources/seo-vs-google-ads', anchor: 'SEO versus Google Ads' },
      ],
    },
  ],
  '/services/web-design': [
    {
      lead: 'A rebuild of a site you already have is',
      links: [
        {
          href: '/services/website-redesign',
          anchor: 'website redesign for an aging site',
        },
      ],
    },
  ],
  '/services/website-redesign': [
    {
      lead: 'A new marketing site, rather than a rebuild, is',
      links: [
        { href: '/services/web-design', anchor: 'web design in Santa Barbara' },
      ],
    },
  ],
  '/services/google-business-profile': [
    {
      lead: 'The wider Maps program, beyond the listing itself, is',
      links: [{ href: '/services/local-seo', anchor: 'Santa Barbara local SEO' }],
    },
  ],
  '/services/strategy': [
    {
      lead: 'Search execution, separate from the 90-day plan, is',
      links: [{ href: '/services/seo', anchor: 'Santa Barbara SEO company' }],
    },
    {
      lead: 'The city overview is our',
      links: [
        {
          href: '/santa-barbara-digital-marketing',
          anchor: 'Santa Barbara marketing agency',
        },
      ],
    },
  ],
  '/services/conversion-optimization': [
    {
      lead: 'Search programs, separate from conversion work, are',
      links: [
        { href: '/services/local-seo', anchor: 'Santa Barbara local SEO' },
        { href: '/services/seo', anchor: 'Santa Barbara SEO' },
      ],
    },
  ],
  '/services/email-sms-marketing': [
    {
      lead: 'The city overview for the agency relationship is our',
      links: [
        {
          href: '/santa-barbara-digital-marketing',
          anchor: 'Santa Barbara marketing agency',
        },
      ],
    },
  ],
  '/santa-barbara-seo': [
    {
      lead: 'Countywide site and content search, separate from these neighborhood packs, is',
      links: [{ href: '/services/seo', anchor: 'Santa Barbara SEO company' }],
    },
    {
      lead: 'Map Pack work across the county is',
      links: [{ href: '/services/local-seo', anchor: 'Santa Barbara local SEO' }],
    },
  ],
  '/santa-barbara-web-design': [
    {
      lead: 'Countywide website builds, separate from waterfront phone pages, are',
      links: [
        { href: '/services/web-design', anchor: 'web design in Santa Barbara' },
      ],
    },
  ],
  '/santa-barbara-social-media': [
    {
      lead: 'The city overview for the rest of the engagement is our',
      links: [
        {
          href: '/santa-barbara-digital-marketing',
          anchor: 'Santa Barbara marketing agency',
        },
      ],
    },
  ],
  '/goleta-seo': [
    {
      lead: 'Countywide programs, separate from Goleta packs, are',
      links: [
        { href: '/services/local-seo', anchor: 'Santa Barbara local SEO' },
        { href: '/services/seo', anchor: 'Santa Barbara SEO' },
      ],
    },
  ],
  '/montecito-seo': [
    {
      lead: 'Countywide programs, separate from Montecito packs, are',
      links: [
        { href: '/services/local-seo', anchor: 'Santa Barbara local SEO' },
        { href: '/services/seo', anchor: 'Santa Barbara SEO' },
      ],
    },
  ],
  '/carpinteria-seo': [
    {
      lead: 'Countywide programs, separate from Carpinteria packs, are',
      links: [
        { href: '/services/local-seo', anchor: 'Santa Barbara local SEO' },
        { href: '/services/seo', anchor: 'Santa Barbara SEO' },
      ],
    },
  ],
  '/santa-maria-seo': [
    {
      lead: 'South Coast programs, separate from Santa Maria packs, are',
      links: [
        { href: '/services/local-seo', anchor: 'Santa Barbara local SEO' },
        { href: '/services/seo', anchor: 'Santa Barbara SEO' },
      ],
    },
  ],
  '/goleta-web-design': [
    {
      lead: 'Countywide website builds, separate from Goleta pages, are',
      links: [
        { href: '/services/web-design', anchor: 'web design in Santa Barbara' },
      ],
    },
  ],
  '/montecito-web-design': [
    {
      lead: 'Countywide website builds, separate from Montecito pages, are',
      links: [
        { href: '/services/web-design', anchor: 'web design in Santa Barbara' },
      ],
    },
  ],
  '/santa-maria-web-design': [
    {
      lead: 'South Coast website builds, separate from Santa Maria pages, are',
      links: [
        { href: '/services/web-design', anchor: 'web design in Santa Barbara' },
      ],
    },
  ],
  '/goleta-digital-marketing': [
    {
      lead: 'The Santa Barbara city page, separate from Goleta, is our',
      links: [
        {
          href: '/santa-barbara-digital-marketing',
          anchor: 'Santa Barbara marketing agency',
        },
      ],
    },
  ],
  '/lompoc-digital-marketing': [
    {
      lead: 'The Santa Barbara city page, separate from Lompoc, is our',
      links: [
        {
          href: '/santa-barbara-digital-marketing',
          anchor: 'Santa Barbara marketing agency',
        },
      ],
    },
  ],
  '/santa-maria-digital-marketing': [
    {
      lead: 'The Santa Barbara city page, separate from Santa Maria, is our',
      links: [
        {
          href: '/santa-barbara-digital-marketing',
          anchor: 'Santa Barbara marketing agency',
        },
      ],
    },
  ],
  '/resources/local-seo-santa-barbara': [
    {
      lead: 'The ongoing service behind this guide is',
      links: [{ href: '/services/local-seo', anchor: 'Santa Barbara local SEO' }],
    },
    {
      lead: 'Site and content search, separate from Maps, is',
      links: [{ href: '/services/seo', anchor: 'Santa Barbara SEO company' }],
    },
  ],
  '/resources/how-much-does-seo-cost-santa-barbara': [
    {
      lead: 'What the work includes, separate from the cost question, is',
      links: [
        { href: '/services/local-seo', anchor: 'Santa Barbara local SEO' },
        { href: '/services/seo', anchor: 'Santa Barbara SEO' },
      ],
    },
  ],
  '/resources/marketing-agency-cost-santa-barbara': [
    {
      lead: 'The city page for that search, separate from the cost guide, is our',
      links: [
        {
          href: '/santa-barbara-digital-marketing',
          anchor: 'Santa Barbara marketing agency',
        },
      ],
    },
  ],
}

export function intentNotesFor(path: string): IntentNote[] {
  return intentNotesByPath[path] ?? []
}
