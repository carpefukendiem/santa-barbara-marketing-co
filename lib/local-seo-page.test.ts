import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import {
  LOCAL_SEO_PATH,
  localSeoFaqs,
  localSeoMeta,
  neighborhoodGrids,
} from '@/data/localSeoFlagship'
import { getService } from '@/data/services'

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
  'app/services/local-seo/page.tsx',
  'app/services/[slug]/page.tsx',
  'data/localSeoFlagship.ts',
  'components/local-seo/LocalSeoFlagshipPage.tsx',
  'components/local-seo/RankGridExplorer.tsx',
  'components/local-seo/NapLockPills.tsx',
  'components/local-seo/ReviewVelocityCard.tsx',
  'components/local-seo/SearchAnatomySwitcher.tsx',
  'components/local-seo/ExecutionTimeline.tsx',
  'components/local-seo/LocalSeoFaq.tsx',
  'components/local-seo/local-seo.module.css',
  'components/layout/StickyMobileCta.tsx',
  'components/layout/Header.tsx',
]

function read(relative: string): string {
  return readFileSync(join(ROOT, relative), 'utf8')
}

describe('local seo flagship page', () => {
  it('ships a dedicated route and keeps the homepage file out of this work', () => {
    assert.equal(existsSync(join(ROOT, 'app/services/local-seo/page.tsx')), true)
    const page = read('app/services/local-seo/page.tsx')
    assert.match(page, /LocalSeoFlagshipPage/)
    assert.match(page, /localSeoMeta/)
    assert.equal(LOCAL_SEO_PATH, '/services/local-seo')

    const slugRoute = read('app/services/[slug]/page.tsx')
    assert.match(slugRoute, /service\.slug !== 'local-seo'/)

    const homepage = read('app/page.tsx')
    assert.equal(homepage.includes('local-seo/LocalSeoFlagshipPage'), false)
    assert.equal(homepage.includes('RankGridExplorer'), false)

    const sticky = read('components/layout/StickyMobileCta.tsx')
    const hero = read('components/local-seo/LocalSeoFlagshipPage.tsx')
    assert.match(sticky, /DEFER_HERO_PATHS/)
    assert.match(sticky, /'\/services\/local-seo'/)
    assert.match(sticky, /data-sticky-hero/)
    const scheduleCallOnly = sticky.slice(sticky.indexOf('const scheduleCallOnly'))
    assert.equal(scheduleCallOnly.includes("pathname === '/services/local-seo'"), false)
    assert.match(scheduleCallOnly, /pathname === '\/services\/ai-chat'/)
    assert.match(scheduleCallOnly, /pathname === '\/services\/ai-search-optimization'/)
    assert.match(hero, /data-sticky-hero/)
    assert.equal(sticky.includes('data-local-seo-hero'), false)
    assert.equal(hero.includes('data-local-seo-hero'), false)

    const header = read('components/layout/Header.tsx')
    assert.match(header, /const isHome = isHomepagePath\(pathname\)/)
    assert.match(header, /pathname === '\/services\/local-seo'/)
    assert.match(header, /const solidNavy = !isHome/)
    assert.match(header, /solidNavy \|\| !scrolled/)
    assert.match(header, /bg-navy text-cream/)

    const css = read('components/local-seo/local-seo.module.css')
    assert.match(css, /\.splitLeft \.timeline \{\n    grid-template-columns: 1fr;\n  \}/)
  })

  it('keeps metadata, H1, CTAs, NAP, and pricing on the flagship copy', () => {
    assert.equal(localSeoMeta.h1, 'Local SEO in Santa Barbara that puts you in the Map Pack.')
    assert.ok(localSeoMeta.title.length <= 60)
    assert.ok(localSeoMeta.description.length >= 140)
    assert.ok(localSeoMeta.description.length <= 158)
    assert.equal(localSeoFaqs.length >= 5, true)
    assert.equal(neighborhoodGrids.length, 5)
    for (const grid of neighborhoodGrids) {
      assert.equal(grid.ranks.length, 25, grid.id)
    }

    const flagship = read('components/local-seo/LocalSeoFlagshipPage.tsx')
    assert.match(flagship, /Get started/)
    assert.match(flagship, /Schedule a call/)
    assert.match(flagship, /\/get-started/)
    assert.match(flagship, /\/book-a-call/)
    assert.match(flagship, /pricingPlan\.monthlyAmount/)
    assert.match(flagship, /pricingPlan\.annualAmount/)
    assert.match(flagship, /\$500/)
    assert.match(flagship, /\$300/)
    assert.match(flagship, /\$49/)
    assert.match(flagship, /pricingPlan\.name/)
    assert.match(read('data/pricing.ts'), /monthlyAmount: 297/)
    assert.match(read('data/pricing.ts'), /annualAmount: 2970/)
    assert.match(read('data/pricing.ts'), /The Local Lead Plan/)
    assert.match(flagship, /FAQPage|faqPageSchema/)
    assert.match(flagship, /breadcrumbSchema/)
    assert.match(flagship, /serviceSchema/)
    assert.match(flagship, /Home/)
    assert.match(flagship, /Services/)
    assert.match(flagship, /Local SEO/)
    assert.match(flagship, /24\/7/)
    assert.match(flagship, /30-day written notice/)
    assert.match(read('lib/pageNap.ts'), /10 E Yanonali St Ste 150/)
    assert.match(read('lib/pageNap.ts'), /\(805\) 307-7600/)
    assert.match(read('lib/pageNap.ts'), /info@sbmc.io/)
  })

  it('uses interactive HTML showcases instead of raster figure dumps', () => {
    const files = readdirSync(join(ROOT, 'components/local-seo'))
    assert.equal(files.includes('RankGridExplorer.tsx'), true)
    const explorer = read('components/local-seo/RankGridExplorer.tsx')
    const data = read('data/localSeoFlagship.ts')
    assert.match(data, /Downtown/)
    assert.match(data, /Funk Zone/)
    assert.match(data, /Montecito/)
    assert.match(data, /Goleta/)
    assert.match(data, /The Mesa/)
    assert.match(explorer, /neighborhoodGrids/)
    assert.match(explorer, /use client/)

    const flagship = read('components/local-seo/LocalSeoFlagshipPage.tsx')
    assert.equal(flagship.includes('<figure'), false)
    assert.equal(flagship.includes('<img'), false)
    assert.match(flagship, /RankGridExplorer/)
    assert.match(flagship, /SearchAnatomySwitcher/)
    assert.match(flagship, /ExecutionTimeline/)
    assert.match(flagship, /NapLockPills/)
    assert.match(flagship, /ReviewVelocityCard/)
  })

  it('does not introduce forbidden terms or em dashes in touched files', () => {
    for (const relative of TOUCHED) {
      const text = read(relative)
      for (const pattern of FORBIDDEN) {
        assert.equal(pattern.test(text), false, `${relative} matched ${pattern}`)
      }
    }
  })

  it('leaves the shared service record available for nav and cards', () => {
    assert.equal(getService('local-seo')?.slug, 'local-seo')
    assert.equal(getService('local-seo')?.metaTitle, 'Local SEO Services for Maps Listings')
  })
})
