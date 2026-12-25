import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { getIndustry } from '@/data/industries'
import { getService } from '@/data/services'
import {
  PAGE_THEMES,
  WAVE1_PAGES,
  wave1IndustryPage,
  wave1ServicePage,
} from '@/data/wave1PageThemes'

const ROOT = process.cwd()

const EXPECTED = [
  ['/industries/restaurants-hospitality', 'hospitality', '/images/heroes/hero-restaurants-hospitality.webp'],
  ['/industries/hotels-lodging', 'hospitality', '/images/heroes/hero-hotels-lodging.webp'],
  ['/industries/wedding-event-venues', 'hospitality', '/images/heroes/hero-wedding-event-venues.webp'],
  ['/industries/dentists', 'medical', '/images/heroes/hero-dentists.webp'],
  ['/industries/med-spas', 'medical', '/images/heroes/hero-med-spas.webp'],
  ['/industries/chiropractors', 'medical', '/images/heroes/hero-chiropractors.webp'],
  ['/industries/lawyers', 'luxury', '/images/heroes/hero-lawyers.webp'],
  ['/industries/real-estate', 'editorial', '/images/heroes/hero-real-estate.webp'],
  ['/industries/accountants-tax-preparers', 'editorial', '/images/heroes/hero-accountants-tax-preparers.webp'],
  ['/industries/plumbing', 'trades', '/images/heroes/hero-plumbing.webp'],
  ['/industries/hvac', 'trades', '/images/heroes/hero-hvac.webp'],
  ['/industries/roofing', 'trades', '/images/heroes/hero-roofing.webp'],
  ['/industries/contractors', 'trades', '/images/heroes/hero-contractors.webp'],
  ['/industries/electricians', 'trades', '/images/heroes/hero-electricians.webp'],
  ['/industries/auto-repair', 'automotive', '/images/heroes/hero-auto-repair.webp'],
  ['/industries/collision-repair', 'automotive', '/images/heroes/hero-collision-repair.webp'],
  ['/services/local-seo', 'coastal', '/images/heroes/hero-service-local-seo.webp'],
  ['/services/web-design', 'coastal', '/images/heroes/hero-service-web-design.webp'],
  ['/services/google-ads', 'coastal', '/images/heroes/hero-service-google-ads.webp'],
] as const

const TOUCHED_FILES = [
  'data/wave1PageThemes.ts',
  'app/page-themes.css',
  'components/pages/ThemedPage.tsx',
  'components/ui/PageHero.tsx',
  'components/ui/ProofHeroVisual.tsx',
  'components/ui/Chip.tsx',
  'components/sections/IndustryPageContent.tsx',
  'components/sections/ServicePageContent.tsx',
  'components/a-la-carte/AlaCarteServicePage.tsx',
  'components/a-la-carte/ala-carte-page.module.css',
  'app/industries/[slug]/page.tsx',
  'app/services/[slug]/page.tsx',
  'app/services/google-ads/page.tsx',
]

const FORBIDDEN = [
  /Ranking SB/i,
  /self-serve/i,
  /GoHighLevel/i,
  /\bGHL\b/,
  /HighLevel/i,
  /805 System/,
  /\$99\/mo/,
  /\u2014/,
]

describe('wave 1 custom page theming', () => {
  it('maps all 19 routes to a theme and 1200x900 hero file', () => {
    assert.equal(WAVE1_PAGES.length, 19)
    assert.equal(EXPECTED.length, 19)

    for (const [path, theme, src] of EXPECTED) {
      const page = WAVE1_PAGES.find((entry) => entry.path === path)
      assert.ok(page, path)
      assert.equal(page.theme, theme, path)
      assert.equal(page.image.src, src, path)
      assert.equal(page.image.width, 1200, src)
      assert.equal(page.image.height, 900, src)
      assert.ok(page.image.alt.length > 24, src)
      assert.equal(existsSync(join(ROOT, 'public', src)), true, src)
      assert.equal(PAGE_THEMES.includes(page.theme), true, page.theme)
    }
  })

  it('wires each industry and service route through the shared lookup', () => {
    for (const [path] of EXPECTED) {
      if (path.startsWith('/industries/')) {
        const slug = path.slice('/industries/'.length)
        assert.ok(getIndustry(slug), slug)
        assert.equal(wave1IndustryPage(slug)?.path, path)
      } else {
        const slug = path.slice('/services/'.length)
        if (slug !== 'google-ads') {
          assert.ok(getService(slug), slug)
        }
        assert.equal(wave1ServicePage(slug)?.path, path)
      }
    }

    const industryContent = readFileSync(
      join(ROOT, 'components/sections/IndustryPageContent.tsx'),
      'utf8',
    )
    assert.match(industryContent, /wave1IndustryPage/)
    assert.match(industryContent, /proof=\{Boolean\(wave1\)\}/)
    assert.match(industryContent, /theme=\{wave1\?\.theme\}/)

    const serviceContent = readFileSync(
      join(ROOT, 'components/sections/ServicePageContent.tsx'),
      'utf8',
    )
    assert.match(serviceContent, /wave1ServicePage/)
    assert.match(serviceContent, /proof=\{Boolean\(wave1\)\}/)

    const googleAdsPage = readFileSync(
      join(ROOT, 'components/a-la-carte/AlaCarteServicePage.tsx'),
      'utf8',
    )
    assert.match(googleAdsPage, /wave1ServicePage/)
    assert.match(googleAdsPage, /ProofHeroVisual/)
    assert.match(googleAdsPage, /data-page-theme=\{wave1\?\.theme\}/)
  })

  it('keeps pages without a theme on the default lookup miss', () => {
    assert.equal(wave1IndustryPage('home-services'), undefined)
    assert.equal(wave1IndustryPage('wineries'), undefined)
    assert.equal(wave1ServicePage('google-business-profile'), undefined)
    assert.equal(wave1ServicePage('meta-ads'), undefined)
  })

  it('does not introduce forbidden terms or em dashes in touched files', () => {
    for (const relative of TOUCHED_FILES) {
      const text = readFileSync(join(ROOT, relative), 'utf8')
      for (const pattern of FORBIDDEN) {
        assert.equal(
          pattern.test(text),
          false,
          `${relative} matched ${pattern}`,
        )
      }
    }

    for (const page of WAVE1_PAGES) {
      const text = `${page.image.src}\n${page.image.alt}`
      for (const pattern of FORBIDDEN) {
        assert.equal(
          pattern.test(text),
          false,
          `${page.path} matched ${pattern}`,
        )
      }
    }
  })

  it('leaves the homepage file untouched by this wave', () => {
    const homepage = readFileSync(join(ROOT, 'app/page.tsx'), 'utf8')
    assert.equal(homepage.includes('wave1PageThemes'), false)
    assert.equal(homepage.includes('data-page-theme'), false)
  })
})
