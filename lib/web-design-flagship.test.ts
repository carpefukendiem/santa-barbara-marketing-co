import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import {
  WEB_DESIGN_PATH,
  industryPresets,
  webDesignFaqs,
  webDesignMeta,
} from '@/data/webDesignFlagship'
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
  'app/santa-barbara-web-design/page.tsx',
  'data/webDesignFlagship.ts',
  'components/web-design-flagship/WebDesignFlagshipPage.tsx',
  'components/web-design-flagship/ConversionPreviewer.tsx',
  'components/web-design-flagship/SpeedVitalPills.tsx',
  'components/web-design-flagship/BuildSwitcher.tsx',
  'components/web-design-flagship/BuildTimeline.tsx',
  'components/web-design-flagship/WebDesignFaq.tsx',
  'components/web-design-flagship/web-design.module.css',
  'components/layout/StickyMobileCta.tsx',
  'components/layout/Header.tsx',
]

function read(relative: string): string {
  return readFileSync(join(ROOT, relative), 'utf8')
}

describe('santa barbara web design flagship page', () => {
  it('ships a dedicated route and keeps the homepage file out of this work', () => {
    assert.equal(
      existsSync(join(ROOT, 'app/santa-barbara-web-design/page.tsx')),
      true,
    )
    assert.equal(
      existsSync(join(ROOT, 'app/(locations)/santa-barbara-web-design/page.tsx')),
      false,
    )
    const page = read('app/santa-barbara-web-design/page.tsx')
    assert.match(page, /WebDesignFlagshipPage/)
    assert.match(page, /webDesignMeta/)
    assert.equal(WEB_DESIGN_PATH, '/santa-barbara-web-design')

    const homepage = read('app/page.tsx')
    assert.equal(homepage.includes('web-design-flagship'), false)
    assert.equal(homepage.includes('ConversionPreviewer'), false)

    const sticky = read('components/layout/StickyMobileCta.tsx')
    assert.match(sticky, /'\/santa-barbara-web-design'/)

    const header = read('components/layout/Header.tsx')
    assert.match(header, /pathname === '\/santa-barbara-web-design'/)
    assert.match(header, /pathname === '\/services\/local-seo'/)
    assert.match(header, /solidNavy \|\| !scrolled/)
    assert.match(header, /bg-navy text-cream/)
    assert.match(header, /data-solid-navy/)
  })

  it('keeps metadata, H1, CTAs, NAP, and pricing on the flagship copy', () => {
    assert.equal(
      webDesignMeta.h1,
      'Santa Barbara web design built to turn local searches into calls.',
    )
    assert.ok(webDesignMeta.title.length <= 60)
    assert.ok(webDesignMeta.description.length >= 140)
    assert.ok(webDesignMeta.description.length <= 158)
    assert.equal(webDesignFaqs.length >= 5, true)
    assert.equal(industryPresets.length, 3)

    const flagship = read(
      'components/web-design-flagship/WebDesignFlagshipPage.tsx',
    )
    assert.match(flagship, /Get started/)
    assert.match(flagship, /Schedule a call/)
    assert.match(flagship, /\/get-started/)
    assert.match(flagship, /\/book-a-call/)
    assert.match(flagship, /pricingPlan\.monthlyAmount/)
    assert.match(flagship, /pricingPlan\.annualAmount/)
    assert.match(flagship, /\$40\/mo/)
    assert.match(flagship, /\$400/)
    assert.match(flagship, /\$500/)
    assert.match(flagship, /pricingPlan\.name/)
    assert.match(read('data/pricing.ts'), /monthlyAmount: 297/)
    assert.match(read('data/pricing.ts'), /annualAmount: 2970/)
    assert.match(read('data/pricing.ts'), /The Local Lead Plan/)
    assert.match(flagship, /FAQPage|faqPageSchema/)
    assert.match(flagship, /breadcrumbSchema/)
    assert.match(flagship, /serviceSchema/)
    assert.match(flagship, /Home/)
    assert.match(flagship, /Locations/)
    assert.match(flagship, /Santa Barbara Web Design/)
    assert.match(flagship, /24\/7/)
    assert.match(flagship, /30-day written notice/)
    assert.match(read('lib/pageNap.ts'), /10 E Yanonali St Ste 150/)
    assert.match(read('lib/pageNap.ts'), /\(805\) 307-7600/)
    assert.match(read('lib/pageNap.ts'), /info@sbmc.io/)
    assert.match(pageCanonical(), /https:\/\/www\.sbmc\.io/)
  })

  it('uses interactive HTML showcases instead of raster figure dumps', () => {
    const files = readdirSync(join(ROOT, 'components/web-design-flagship'))
    assert.equal(files.includes('ConversionPreviewer.tsx'), true)
    const previewer = read(
      'components/web-design-flagship/ConversionPreviewer.tsx',
    )
    const data = read('data/webDesignFlagship.ts')
    assert.match(data, /Home Services/)
    assert.match(data, /Hospitality/)
    assert.match(data, /Medical & Wellness/)
    assert.match(previewer, /Mobile Phone View/)
    assert.match(previewer, /Desktop View/)
    assert.match(previewer, /our CRM/)
    assert.match(previewer, /use client/)

    const flagship = read(
      'components/web-design-flagship/WebDesignFlagshipPage.tsx',
    )
    assert.equal(flagship.includes('<figure'), false)
    assert.equal(flagship.includes('<img'), false)
    assert.match(flagship, /ConversionPreviewer/)
    assert.match(flagship, /BuildSwitcher/)
    assert.match(flagship, /BuildTimeline/)
    assert.match(flagship, /SpeedVitalPills/)
    assert.match(
      read('components/web-design-flagship/BuildSwitcher.tsx'),
      /Before: Bloated DIY \/ Old WordPress/,
    )
    assert.match(
      read('components/web-design-flagship/BuildSwitcher.tsx'),
      /After: Custom Next.js \+ Local SEO \+ Our CRM/,
    )
  })

  it('does not introduce forbidden terms or em dashes in touched files', () => {
    for (const relative of TOUCHED) {
      const text = read(relative)
      for (const pattern of FORBIDDEN) {
        assert.equal(pattern.test(text), false, `${relative} matched ${pattern}`)
      }
    }
  })

  it('leaves the shared location record available for nav and cards', () => {
    assert.equal(getLocation('santa-barbara-web-design')?.slug, 'santa-barbara-web-design')
    assert.equal(
      getLocation('santa-barbara-web-design')?.metaTitle,
      'Santa Barbara Web Design | Custom Local Business Websites',
    )
  })
})

function pageCanonical(): string {
  return read('lib/siteUrl.ts')
}
