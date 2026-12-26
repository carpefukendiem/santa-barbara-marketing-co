import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import {
  GOOGLE_ADS_PATH,
  googleAdsAnswer,
  googleAdsFaqs,
  googleAdsMeta,
  verticalAds,
} from '@/data/googleAdsFlagship'
import { getLocation } from '@/data/locations'

const ROOT = process.cwd()

const FORBIDDEN = [
  /Ranking SB/i,
  /self-serve/i,
  /GoHighLevel/i,
  /\bGHL\b/,
  /HighLevel/i,
  /805 System/,
  /\$99\/mo/,
  /\u2014/,
  /Illustrative layout/i,
]

const TOUCHED = [
  'app/santa-barbara-google-ads/page.tsx',
  'data/googleAdsFlagship.ts',
  'components/google-ads-flagship/GoogleAdsFlagshipPage.tsx',
  'components/google-ads-flagship/SearchAdSimulator.tsx',
  'components/google-ads-flagship/NegativeKeywordShield.tsx',
  'components/google-ads-flagship/GeoFenceCard.tsx',
  'components/google-ads-flagship/CallAttributionCard.tsx',
  'components/google-ads-flagship/CampaignAnatomySwitcher.tsx',
  'components/google-ads-flagship/ExecutionTimeline.tsx',
  'components/google-ads-flagship/GoogleAdsFaq.tsx',
  'components/google-ads-flagship/google-ads.module.css',
  'components/layout/StickyMobileCta.tsx',
  'components/layout/Header.tsx',
]

function read(relative: string): string {
  return readFileSync(join(ROOT, relative), 'utf8')
}

describe('google ads flagship page', () => {
  it('ships a dedicated route, renders the flagship page, and leaves the homepage alone', () => {
    assert.equal(
      existsSync(join(ROOT, 'app/santa-barbara-google-ads/page.tsx')),
      true,
    )
    assert.equal(
      existsSync(join(ROOT, 'app/(locations)/santa-barbara-google-ads/page.tsx')),
      false,
    )

    const page = read('app/santa-barbara-google-ads/page.tsx')
    assert.match(page, /GoogleAdsFlagshipPage/)
    assert.match(page, /googleAdsMeta/)
    assert.match(page, /GOOGLE_ADS_PATH/)
    assert.equal(GOOGLE_ADS_PATH, '/santa-barbara-google-ads')

    const flagship = read('components/google-ads-flagship/GoogleAdsFlagshipPage.tsx')
    assert.match(flagship, /data-google-ads-flagship/)
    assert.match(flagship, /SearchAdSimulator/)
    assert.match(flagship, /CampaignAnatomySwitcher/)
    assert.match(flagship, /ExecutionTimeline/)
    assert.match(flagship, /GoogleAdsFaq/)

    const homepage = read('app/page.tsx')
    assert.equal(homepage.includes('google-ads-flagship'), false)
    assert.equal(homepage.includes('SearchAdSimulator'), false)

    const sticky = read('components/layout/StickyMobileCta.tsx')
    assert.match(sticky, /'\/santa-barbara-google-ads'/)

    const header = read('components/layout/Header.tsx')
    assert.match(header, /pathname === '\/santa-barbara-google-ads'/)
    assert.match(header, /pathname === '\/services\/local-seo'/)
    assert.match(header, /solidNavy \|\| !scrolled/)
    assert.match(header, /bg-navy text-cream/)
    assert.match(header, /data-solid-navy/)
  })

  it('keeps metadata, H1, CTAs, NAP, SEO terms, and pricing on the flagship copy', () => {
    assert.equal(
      googleAdsMeta.h1,
      'Santa Barbara Google Ads built for phone calls, not wasted clicks.',
    )
    assert.ok(googleAdsMeta.title.length <= 60)
    assert.ok(googleAdsMeta.description.length >= 140)
    assert.ok(googleAdsMeta.description.length <= 158)
    assert.match(googleAdsMeta.description, /Google advertising/)
    assert.match(googleAdsMeta.description, /AdWords/)
    assert.equal(googleAdsFaqs.length >= 5, true)
    assert.equal(verticalAds.length, 4)
    assert.match(googleAdsAnswer, /Google advertising/)
    assert.match(googleAdsAnswer, /AdWords/)
    assert.match(googleAdsAnswer, /\$150/)
    assert.match(googleAdsAnswer, /\$297/)
    assert.match(googleAdsAnswer, /\$2,970/)

    const flagship = read('components/google-ads-flagship/GoogleAdsFlagshipPage.tsx')
    assert.match(flagship, /Get started/)
    assert.match(flagship, /Schedule a call/)
    assert.match(flagship, /\/get-started/)
    assert.match(flagship, /\/book-a-call/)
    assert.match(flagship, /Google advertising/)
    assert.match(flagship, /AdWords/)
    assert.match(flagship, /pricingPlan\.monthlyAmount/)
    assert.match(flagship, /pricingPlan\.annualAmount/)
    assert.match(flagship, /ppcManagement\.monthlyAmount/)
    assert.match(flagship, /pricingPlan\.name/)
    assert.match(flagship, /FAQPage|faqPageSchema/)
    assert.match(flagship, /breadcrumbSchema/)
    assert.match(flagship, /serviceSchema/)
    assert.match(flagship, /Home/)
    assert.match(flagship, /Locations/)
    assert.match(flagship, /Santa Barbara Google Ads/)
    assert.match(flagship, /You own your ad account/)
    assert.match(flagship, /30-day notice/)
    assert.match(read('data/pricing.ts'), /monthlyAmount: 297/)
    assert.match(read('data/pricing.ts'), /annualAmount: 2970/)
    assert.match(read('data/pricing.ts'), /The Local Lead Plan/)
    assert.match(read('data/ppc-management.ts'), /MONTHLY_AMOUNT = 150/)
    assert.match(read('lib/pageNap.ts'), /10 E Yanonali St Ste 150/)
    assert.match(read('lib/pageNap.ts'), /\(805\) 307-7600/)
    assert.match(read('lib/pageNap.ts'), /info@sbmc.io/)
    assert.match(read('lib/seo.ts'), /canonical/)
    assert.match(read('app/santa-barbara-google-ads/page.tsx'), /buildMetadata/)
  })

  it('uses interactive HTML showcases instead of raster figure dumps', () => {
    const files = readdirSync(join(ROOT, 'components/google-ads-flagship'))
    assert.equal(files.includes('SearchAdSimulator.tsx'), true)
    const simulator = read('components/google-ads-flagship/SearchAdSimulator.tsx')
    const data = read('data/googleAdsFlagship.ts')
    assert.match(data, /Plumbing & HVAC/)
    assert.match(data, /Med Spa & Dental/)
    assert.match(data, /Auto & Collision/)
    assert.match(data, /Legal & Home Remodel/)
    assert.match(simulator, /verticalAds/)
    assert.match(simulator, /use client/)
    assert.match(simulator, /Our CRM/)
    assert.match(simulator, /Negative-keyword shield/)

    const flagship = read('components/google-ads-flagship/GoogleAdsFlagshipPage.tsx')
    assert.equal(flagship.includes('<figure'), false)
    assert.equal(flagship.includes('<img'), false)
    assert.match(flagship, /NegativeKeywordShield/)
    assert.match(flagship, /GeoFenceCard/)
    assert.match(flagship, /CallAttributionCard/)
    assert.match(flagship, /\/work/)

    const anatomy = read(
      'components/google-ads-flagship/CampaignAnatomySwitcher.tsx',
    )
    assert.match(anatomy, /Before: Broad Match & Homepage Dump/)
    assert.match(anatomy, /After: Exact-Intent Search \+ Tracked Landing Page/)
  })

  it('does not introduce forbidden terms, em dashes, or illustrative stamps', () => {
    for (const relative of TOUCHED) {
      const text = read(relative)
      for (const pattern of FORBIDDEN) {
        assert.equal(pattern.test(text), false, `${relative} matched ${pattern}`)
      }
    }
  })

  it('leaves the shared location record available for nav, sitemap, and cards', () => {
    assert.equal(getLocation('santa-barbara-google-ads')?.slug, 'santa-barbara-google-ads')
    assert.equal(
      getLocation('santa-barbara-google-ads')?.metaTitle,
      'Santa Barbara Google Ads Agency',
    )
  })
})
