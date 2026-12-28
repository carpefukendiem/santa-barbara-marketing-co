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

const industryPillarNote: IntentNote = {
  lead: 'This page is marketing for businesses in this industry. Citywide search and website work lives on',
  links: [
    { href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' },
    { href: '/santa-barbara-web-design', anchor: 'Santa Barbara web design' },
  ],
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
        { href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' },
        {
          href: '/santa-barbara-web-design',
          anchor: 'Santa Barbara web design',
        },
      ],
    },
  ],
  '/services': [
    {
      lead: 'Start with the page that matches the search:',
      links: [
        { href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' },
        {
          href: '/santa-barbara-web-design',
          anchor: 'Santa Barbara web design',
        },
        {
          href: '/santa-barbara-digital-marketing',
          anchor: 'Santa Barbara marketing agency',
        },
      ],
    },
  ],
  '/resources': [
    {
      lead: 'These guides support the city pages, which own the head terms:',
      links: [
        { href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' },
        {
          href: '/santa-barbara-web-design',
          anchor: 'Santa Barbara web design',
        },
        { href: '/resources/seo-vs-google-ads', anchor: 'SEO versus Google Ads' },
      ],
    },
    {
      lead: 'Advertising agency searches belong on the',
      links: [
        {
          href: '/santa-barbara-advertising-agency',
          anchor: 'Santa Barbara advertising agency',
        },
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
    {
      lead: 'Paid media, Google Ads, and Meta, live on the',
      links: [
        {
          href: '/santa-barbara-advertising-agency',
          anchor: 'Santa Barbara advertising agency',
        },
      ],
    },
  ],
  '/services/local-seo': [
    {
      lead: 'Santa Barbara city SEO, including local search and Map Pack growth, is',
      links: [{ href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' }],
    },
    {
      lead: 'Commercial Google Maps ranking work for Santa Barbara is',
      links: [
        {
          href: '/santa-barbara-google-maps-seo',
          anchor: 'Santa Barbara Google Maps SEO',
        },
      ],
    },
    {
      lead: 'Organic site and content work, separate from this listing service, is',
      links: [{ href: '/services/seo', anchor: 'organic SEO services' }],
    },
  ],
  '/services/seo': [
    {
      lead: 'Santa Barbara city SEO, including local search and Map Pack growth, is',
      links: [{ href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' }],
    },
    {
      lead: 'Maps listing work, separate from this organic service, is',
      links: [{ href: '/services/local-seo', anchor: 'local SEO services' }],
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
      lead: 'Santa Barbara city web design for custom local business websites is',
      links: [
        {
          href: '/santa-barbara-web-design',
          anchor: 'Santa Barbara web design',
        },
      ],
    },
    {
      lead: 'Santa Barbara ecommerce web design and development is',
      links: [
        {
          href: '/santa-barbara-ecommerce-web-design',
          anchor: 'Santa Barbara ecommerce web design',
        },
      ],
    },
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
      lead: 'A new Santa Barbara marketing site, rather than a rebuild, is',
      links: [
        {
          href: '/santa-barbara-web-design',
          anchor: 'Santa Barbara web design',
        },
      ],
    },
  ],
  '/services/google-business-profile': [
    {
      lead: 'Santa Barbara city SEO around the listing is',
      links: [{ href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' }],
    },
    {
      lead: 'The wider Maps program, beyond the listing itself, is',
      links: [{ href: '/services/local-seo', anchor: 'local SEO services' }],
    },
  ],
  '/services/strategy': [
    {
      lead: 'Santa Barbara search execution, separate from the 90-day plan, is',
      links: [{ href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' }],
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
    {
      lead: 'Digital marketing agency searches for Santa Barbara belong on',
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
        { href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' },
        { href: '/services/seo', anchor: 'organic SEO services' },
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
      lead: 'The Maps listing service, separate from this city SEO page, is',
      links: [{ href: '/services/local-seo', anchor: 'local SEO services' }],
    },
    {
      lead: 'If the search is specifically Google Maps ranking or the Map Pack, use',
      links: [
        {
          href: '/santa-barbara-google-maps-seo',
          anchor: 'Santa Barbara Google Maps SEO',
        },
      ],
    },
    {
      lead: 'Organic technical and content work, as a service, is',
      links: [{ href: '/services/seo', anchor: 'organic SEO services' }],
    },
  ],
  '/santa-barbara-web-design': [
    {
      lead: 'Website design as a service offering, separate from this city page, is',
      links: [
        {
          href: '/services/web-design',
          anchor: 'website design and development',
        },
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
      lead: 'Santa Barbara city SEO, separate from Goleta packs, is',
      links: [{ href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' }],
    },
  ],
  '/montecito-seo': [
    {
      lead: 'Santa Barbara city SEO, separate from Montecito packs, is',
      links: [{ href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' }],
    },
  ],
  '/carpinteria-seo': [
    {
      lead: 'Santa Barbara city SEO, separate from Carpinteria packs, is',
      links: [{ href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' }],
    },
  ],
  '/santa-maria-seo': [
    {
      lead: 'Santa Barbara city SEO, separate from Santa Maria packs, is',
      links: [{ href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' }],
    },
  ],
  '/lompoc-seo': [
    {
      lead: 'Santa Barbara city SEO, separate from Lompoc packs, is',
      links: [{ href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' }],
    },
  ],
  '/san-luis-obispo-seo': [
    {
      lead: 'Santa Barbara city SEO, separate from San Luis Obispo packs, is',
      links: [{ href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' }],
    },
  ],
  '/goleta-web-design': [
    {
      lead: 'Santa Barbara city web design, separate from Goleta pages, is',
      links: [
        {
          href: '/santa-barbara-web-design',
          anchor: 'Santa Barbara web design',
        },
      ],
    },
  ],
  '/montecito-web-design': [
    {
      lead: 'Santa Barbara city web design, separate from Montecito pages, is',
      links: [
        {
          href: '/santa-barbara-web-design',
          anchor: 'Santa Barbara web design',
        },
      ],
    },
  ],
  '/santa-maria-web-design': [
    {
      lead: 'Santa Barbara city web design, separate from Santa Maria pages, is',
      links: [
        {
          href: '/santa-barbara-web-design',
          anchor: 'Santa Barbara web design',
        },
      ],
    },
  ],
  '/santa-ynez-valley-web-design': [
    {
      lead: 'Santa Barbara city web design, separate from valley pages, is',
      links: [
        {
          href: '/santa-barbara-web-design',
          anchor: 'Santa Barbara web design',
        },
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
    {
      lead: 'Search work for this city belongs on the',
      links: [{ href: '/goleta-seo', anchor: 'Goleta SEO company' }],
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
      lead: 'The Santa Barbara SEO agency page behind this guide is',
      links: [{ href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' }],
    },
    {
      lead: 'Maps listing work, as a service, is',
      links: [{ href: '/services/local-seo', anchor: 'local SEO services' }],
    },
  ],
  '/resources/how-much-does-seo-cost-santa-barbara': [
    {
      lead: 'What the work includes, separate from the cost question, is',
      links: [
        { href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' },
        { href: '/services/seo', anchor: 'organic SEO services' },
      ],
    },
  ],
  '/resources/how-to-choose-an-seo-company-santa-barbara': [
    {
      lead: 'The Santa Barbara SEO offer, separate from this checklist, is',
      links: [{ href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' }],
    },
  ],
  '/resources/how-to-choose-a-web-designer-santa-barbara': [
    {
      lead: 'The Santa Barbara web design offer, separate from this checklist, is',
      links: [
        {
          href: '/santa-barbara-web-design',
          anchor: 'Santa Barbara web design',
        },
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

export const extraIntentNotes: Record<string, IntentNote[]> = {
  '/services/ecommerce-websites': [
    {
      lead: 'Santa Barbara ecommerce web design and development is',
      links: [
        {
          href: '/santa-barbara-ecommerce-web-design',
          anchor: 'Santa Barbara ecommerce web design',
        },
      ],
    },
  ],
  '/industries/ecommerce': [
    {
      lead: 'The Santa Barbara store-build page for ecommerce web design is',
      links: [
        {
          href: '/santa-barbara-ecommerce-web-design',
          anchor: 'Santa Barbara ecommerce web design',
        },
      ],
    },
  ],
  '/resources/how-to-rank-in-google-maps': [
    {
      lead: 'If you want this Maps work done for a Santa Barbara pin, the commercial page is',
      links: [
        {
          href: '/santa-barbara-google-maps-seo',
          anchor: 'Santa Barbara Google Maps SEO',
        },
      ],
    },
  ],
  '/resources/ai-search-visibility-local-business': [
    {
      lead: 'The done-for-you AI search service is',
      links: [
        {
          href: '/services/ai-search-optimization',
          anchor: 'AI website optimization',
        },
      ],
    },
  ],
  '/resources/how-to-get-more-google-reviews': [
    {
      lead: 'Done-for-you reputation management is',
      links: [
        {
          href: '/services/review-management',
          anchor: 'Google review management',
        },
      ],
    },
  ],
  '/resources/bilingual-marketing-guide-central-coast': [
    {
      lead: 'The commercial bilingual service is',
      links: [
        {
          href: '/services/spanish-language-marketing',
          anchor: 'Spanish-language marketing in Santa Barbara',
        },
      ],
    },
  ],
  '/santa-barbara-digital-marketing': [
    {
      lead: 'Regional coverage beyond the city is',
      links: [
        { href: '/central-coast-marketing', anchor: 'Central Coast marketing' },
      ],
    },
  ],
  '/santa-barbara-google-ads': [
    {
      lead: 'Central Coast AdWords and Google Ads, beyond Santa Barbara, are',
      links: [
        {
          href: '/central-coast-google-ads',
          anchor: 'Central Coast Google Ads',
        },
      ],
    },
  ],
  '/goleta-google-ads': [
    {
      lead: 'Santa Barbara AdWords and Google Ads agency searches belong on',
      links: [
        {
          href: '/santa-barbara-google-ads',
          anchor: 'Santa Barbara Google Ads agency',
        },
      ],
    },
  ],
  '/central-coast-google-ads': [
    {
      lead: 'Santa Maria Google Ads and PPC searches belong on',
      links: [
        { href: '/santa-maria-google-ads', anchor: 'Santa Maria Google Ads' },
      ],
    },
  ],
  '/central-coast-marketing': [
    {
      lead: 'Google AdWords Central Coast searches belong on',
      links: [
        {
          href: '/central-coast-google-ads',
          anchor: 'Central Coast Google Ads',
        },
      ],
    },
    {
      lead: '101 corridor city pages include',
      links: [
        { href: '/ventura-digital-marketing', anchor: 'Ventura digital marketing' },
        { href: '/paso-robles-digital-marketing', anchor: 'Paso Robles digital marketing' },
        { href: '/solvang-digital-marketing', anchor: 'Solvang digital marketing' },
      ],
    },
  ],
  '/ventura-digital-marketing': [
    {
      lead: 'Ventura search work lives on',
      links: [{ href: '/ventura-seo', anchor: 'Ventura SEO company' }],
    },
    {
      lead: 'The Ventura site build lives on',
      links: [{ href: '/ventura-web-design', anchor: 'Ventura web design' }],
    },
    {
      lead: 'Nearby city pages include',
      links: [
        { href: '/carpinteria-digital-marketing', anchor: 'Carpinteria digital marketing' },
        { href: '/ojai-digital-marketing', anchor: 'Ojai digital marketing' },
        { href: '/santa-barbara-digital-marketing', anchor: 'Santa Barbara digital marketing' },
      ],
    },
  ],
  '/ventura-seo': [
    {
      lead: 'The Ventura city overview is',
      links: [{ href: '/ventura-digital-marketing', anchor: 'Ventura digital marketing' }],
    },
    {
      lead: 'Santa Barbara city SEO, separate from Ventura packs, is',
      links: [{ href: '/santa-barbara-seo', anchor: 'Santa Barbara SEO' }],
    },
  ],
  '/ventura-web-design': [
    {
      lead: 'The Ventura city overview is',
      links: [{ href: '/ventura-digital-marketing', anchor: 'Ventura digital marketing' }],
    },
    {
      lead: 'Santa Barbara city web design, separate from Ventura pages, is',
      links: [{ href: '/santa-barbara-web-design', anchor: 'Santa Barbara web design' }],
    },
  ],
  '/ojai-digital-marketing': [
    {
      lead: 'Nearby 101 city pages include',
      links: [
        { href: '/ventura-digital-marketing', anchor: 'Ventura digital marketing' },
        { href: '/carpinteria-digital-marketing', anchor: 'Carpinteria digital marketing' },
      ],
    },
  ],
  '/paso-robles-digital-marketing': [
    {
      lead: 'Nearby Central Coast city pages include',
      links: [
        {
          href: '/san-luis-obispo-digital-marketing',
          anchor: 'San Luis Obispo digital marketing',
        },
        { href: '/central-coast-marketing', anchor: 'Central Coast marketing' },
      ],
    },
  ],
  '/solvang-digital-marketing': [
    {
      lead: 'The valley hub for Solvang, Buellton, Santa Ynez, and Los Olivos is',
      links: [
        {
          href: '/santa-ynez-valley-digital-marketing',
          anchor: 'Santa Ynez Valley digital marketing',
        },
      ],
    },
  ],
  '/carpinteria-digital-marketing': [
    {
      lead: 'South along the 101, the Ventura city page is',
      links: [{ href: '/ventura-digital-marketing', anchor: 'Ventura digital marketing' }],
    },
    {
      lead: 'Inland from Carpinteria, the Ojai city page is',
      links: [{ href: '/ojai-digital-marketing', anchor: 'Ojai digital marketing' }],
    },
  ],
  '/santa-ynez-valley-digital-marketing': [
    {
      lead: 'The Solvang town page is',
      links: [{ href: '/solvang-digital-marketing', anchor: 'Solvang digital marketing' }],
    },
  ],
  '/san-luis-obispo-digital-marketing': [
    {
      lead: 'North on the 101, the Paso Robles city page is',
      links: [
        { href: '/paso-robles-digital-marketing', anchor: 'Paso Robles digital marketing' },
      ],
    },
  ],
  '/santa-maria-seo': [
    {
      lead: 'Santa Maria Google Ads and PPC searches belong on',
      links: [
        { href: '/santa-maria-google-ads', anchor: 'Santa Maria Google Ads' },
      ],
    },
  ],
  '/santa-maria-web-design': [
    {
      lead: 'Santa Maria Google Ads searches belong on',
      links: [
        { href: '/santa-maria-google-ads', anchor: 'Santa Maria Google Ads' },
      ],
    },
  ],
  '/santa-maria-digital-marketing': [
    {
      lead: 'Santa Maria Google Ads and PPC searches belong on',
      links: [
        { href: '/santa-maria-google-ads', anchor: 'Santa Maria Google Ads' },
      ],
    },
  ],
  '/services/ai-receptionist': [
    {
      lead: 'The comparison of an AI receptionist and an answering service is',
      links: [
        {
          href: '/resources/ai-receptionist-vs-answering-service',
          anchor: 'AI receptionist vs answering service',
        },
      ],
    },
  ],
  '/services/website-maintenance': [
    {
      lead: 'Managed website hosting, separate from maintenance, updates, and security, is',
      links: [
        { href: '/services/website-hosting', anchor: 'website hosting' },
      ],
    },
    {
      lead: 'The pricing guide for hosting, maintenance, and care plans is',
      links: [
        {
          href: '/resources/website-maintenance-cost',
          anchor: 'website maintenance cost',
        },
      ],
    },
  ],
  '/services/website-hosting': [
    {
      lead: 'Website maintenance cost, hosting cost, and care plan pricing are on',
      links: [
        {
          href: '/resources/website-maintenance-cost',
          anchor: 'website maintenance cost',
        },
      ],
    },
  ],
  '/services/seo': [
    {
      lead: 'SEO content writing and website copywriting for Santa Barbara businesses are on',
      links: [
        { href: '/services/content-marketing', anchor: 'content marketing' },
      ],
    },
  ],
  '/industries/auto-repair': [
    {
      lead: 'Dealership lots and rental counters have a dedicated page for',
      links: [
        {
          href: '/industries/auto-dealerships-car-rentals',
          anchor: 'auto dealership and car rental marketing',
        },
      ],
    },
  ],
  '/industries/landscaping': [
    {
      lead: 'Arborists and tree crews have a dedicated page for',
      links: [
        {
          href: '/industries/tree-service',
          anchor: 'tree service SEO and marketing',
        },
      ],
    },
  ],
  '/industries/home-services': [
    {
      lead: 'Weekly pool and spa routes have a dedicated page for',
      links: [
        {
          href: '/industries/pool-service',
          anchor: 'pool service marketing in Santa Barbara',
        },
      ],
    },
  ],
  '/industries/contractors': [
    {
      lead: 'Interior and exterior painting crews have a dedicated page for',
      links: [
        {
          href: '/industries/painters',
          anchor: 'painting contractor marketing and SEO',
        },
      ],
    },
  ],
  '/industries/restaurants-hospitality': [
    {
      lead: 'Event caterers have a dedicated page for',
      links: [
        {
          href: '/industries/catering',
          anchor: 'catering marketing and event lead generation',
        },
      ],
    },
  ],
  '/industries/collision-repair': [
    {
      lead: 'Auto body shop marketing, photo-estimate forms, and SMS lead alerts are on',
      links: [
        { href: '/industries/auto-body', anchor: 'auto body shop marketing' },
      ],
    },
  ],
  '/industries/hotels-lodging': [
    {
      lead: 'Vacation rental and short-term rental marketing is on',
      links: [
        {
          href: '/industries/vacation-rentals',
          anchor: 'vacation rental marketing',
        },
      ],
    },
  ],
  '/industries/medical-wellness': [
    {
      lead: 'Physical therapy clinic marketing is on',
      links: [
        {
          href: '/industries/physical-therapy',
          anchor: 'physical therapy marketing',
        },
      ],
    },
    {
      lead: 'Veterinary clinic marketing is on',
      links: [
        { href: '/industries/veterinarians', anchor: 'veterinary marketing' },
      ],
    },
  ],
  '/industries/professional-services': [
    {
      lead: 'Financial advisor and RIA marketing is on',
      links: [
        {
          href: '/industries/financial-advisors',
          anchor: 'financial advisor marketing',
        },
      ],
    },
  ],
  '/services/ai-receptionist-home-services': [
    {
      lead: 'The general AI receptionist service is',
      links: [{ href: '/services/ai-receptionist', anchor: 'AI receptionist' }],
    },
  ],
  '/services/ai-dental-med-spa': [
    {
      lead: 'Done-for-you AI automation across industries is',
      links: [{ href: '/services/ai-automation', anchor: 'AI automation' }],
    },
  ],
  '/services/ai-law-firm-intake': [
    {
      lead: 'AI workflow automation for follow-up is',
      links: [
        { href: '/services/ai-workflow-automation', anchor: 'AI workflow automation' },
      ],
    },
  ],
  '/services/ai-auto-repair-shops': [
    {
      lead: 'The general AI receptionist service is',
      links: [{ href: '/services/ai-receptionist', anchor: 'AI receptionist' }],
    },
  ],
  '/ventura-ai-automation': [
    {
      lead: 'Santa Barbara AI automation, separate from the Ventura city page, is',
      links: [
        {
          href: '/santa-barbara-ai-automation',
          anchor: 'Santa Barbara AI automation',
        },
      ],
    },
  ],
  '/services/ai-receptionist-vs-answering': [
    {
      lead: 'The longer resource article on the same comparison is',
      links: [
        {
          href: '/resources/ai-receptionist-vs-answering-service',
          anchor: 'AI receptionist vs answering service',
        },
      ],
    },
  ],
  '/resources/ai-receptionist-vs-answering-service': [
    {
      lead: 'AI receptionist cost and virtual receptionist pricing are on',
      links: [
        { href: '/resources/ai-receptionist-cost', anchor: 'AI receptionist cost' },
      ],
    },
    {
      lead: 'The commercial AI receptionist service is',
      links: [
        { href: '/services/ai-receptionist', anchor: 'AI receptionist' },
      ],
    },
    {
      lead: 'The call-first comparison page is',
      links: [
        {
          href: '/services/ai-receptionist-vs-answering',
          anchor: 'AI receptionist vs answering',
        },
      ],
    },
  ],
  '/resources/ai-receptionist-cost': [
    {
      lead: 'The commercial AI receptionist service is',
      links: [
        { href: '/services/ai-receptionist', anchor: 'AI receptionist' },
      ],
    },
  ],
  '/santa-barbara-google-maps-seo': [
    {
      lead: 'How to show up in near me searches is on',
      links: [
        { href: '/resources/near-me-searches', anchor: 'near me searches' },
      ],
    },
  ],
  '/accessibility': [
    {
      lead: 'The California ADA website accessibility guide, which is educational and not legal advice, is',
      links: [
        {
          href: '/resources/ada-website-accessibility-california',
          anchor: 'ADA website compliance California',
        },
      ],
    },
  ],
  '/resources/marketing-agency-cost-santa-barbara': [
    {
      lead: 'The comparison of agency, freelancer, and in-house marketing is',
      links: [
        {
          href: '/resources/agency-vs-freelancer-vs-in-house',
          anchor: 'marketing agency vs freelancer vs in-house',
        },
      ],
    },
  ],
  '/services/google-ads': [
    {
      lead: 'Santa Barbara Google Ads management searches belong on',
      links: [
        {
          href: '/santa-barbara-google-ads',
          anchor: 'Santa Barbara Google Ads management',
        },
      ],
    },
    {
      lead: 'Central Coast Google Ads searches belong on',
      links: [
        {
          href: '/central-coast-google-ads',
          anchor: 'Central Coast Google Ads',
        },
      ],
    },
  ],
}

export function intentNotesFor(path: string): IntentNote[] {
  const extra = extraIntentNotes[path] ?? []
  const notes = intentNotesByPath[path] ?? []
  const industry =
    path.startsWith('/industries/') && path !== '/industries'
      ? [industryPillarNote]
      : []
  return [...extra, ...notes, ...industry]
}
