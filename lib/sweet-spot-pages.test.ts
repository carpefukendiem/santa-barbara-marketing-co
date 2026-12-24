import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { heroes } from '@/data/images'
import { getLocation } from '@/data/locations'
import { intentNotesFor } from '@/data/searchIntent'
import { locationServiceName } from '@/lib/schema'

const ROOT = process.cwd()

const TOUCHED_FILES = [
  'app/services/conversion-optimization/page.tsx',
  'app/services/review-management/page.tsx',
  'app/services/spanish-language-marketing/page.tsx',
  'app/services/ai-search-optimization/page.tsx',
  'app/industries/wineries/page.tsx',
  'data/locations.ts',
  'data/_batch1_locations.ts',
  'data/_batch4_locations.ts',
  'components/sections/LocationPageContent.tsx',
]

const FORBIDDEN = [
  /Ranking SB/i,
  /self-serve/i,
  /GoHighLevel/i,
  /\bGHL\b/,
  /HighLevel/i,
  /805 System/,
  /\$99\/mo/,
  /Book a 20-Minute Call/,
  /\u2014/,
]

describe('sweet-spot money pages', () => {
  it('keeps Central Coast Service.name on the regional phrase', () => {
    const location = getLocation('central-coast-marketing')
    assert.ok(location)
    assert.equal(
      locationServiceName({
        slug: location.slug,
        city: location.city,
        pageType: location.pageType,
        h1: location.h1,
      }),
      'Central Coast marketing',
    )
  })

  it('ships the four new 1200x900 hero files', () => {
    const expected = [
      heroes.conversionOptimization,
      heroes.reviewManagement,
      heroes.spanishLanguageMarketing,
      heroes.industriesWineries,
    ]
    for (const image of expected) {
      assert.equal(image.width, 1200)
      assert.equal(image.height, 900)
      assert.equal(existsSync(join(ROOT, 'public', image.src)), true, image.src)
    }
    assert.equal(
      heroes.conversionOptimization.src,
      '/images/heroes/hero-conversion-optimization.webp',
    )
    assert.equal(
      heroes.reviewManagement.src,
      '/images/heroes/hero-review-management.webp',
    )
    assert.equal(
      heroes.spanishLanguageMarketing.src,
      '/images/heroes/hero-spanish-language-marketing.webp',
    )
    assert.equal(
      heroes.industriesWineries.src,
      '/images/heroes/hero-wineries-santa-ynez.webp',
    )
  })

  it('keeps forbidden terms and em dashes off touched public copy', () => {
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
  })

  it('puts exact-target phrases on the owner pages', () => {
    const googleAds = getLocation('santa-barbara-google-ads')
    assert.ok(googleAds?.ownerH2?.includes('Google advertising'))
    assert.ok(googleAds?.ownerH2?.includes('AdWords'))
    assert.ok(googleAds?.intro.includes('Google advertising'))
    assert.ok(googleAds?.intro.includes('AdWords'))

    const goleta = getLocation('goleta-seo')
    assert.equal(goleta?.ownerH2, 'Goleta SEO company')

    const coast = getLocation('central-coast-marketing')
    assert.equal(coast?.ownerH2, 'Central Coast marketing')

    const review = readFileSync(
      join(ROOT, 'app/services/review-management/page.tsx'),
      'utf8',
    )
    assert.match(review, /Reputation management/)
    assert.match(review, /Google review management/)

    const ai = readFileSync(
      join(ROOT, 'app/services/ai-search-optimization/page.tsx'),
      'utf8',
    )
    assert.match(ai, /AI website optimization/)

    const wineries = readFileSync(
      join(ROOT, 'app/industries/wineries/page.tsx'),
      'utf8',
    )
    assert.match(wineries, /Santa Ynez Valley winery SEO/)
    assert.match(wineries, /Solvang/)
    assert.match(wineries, /Los Olivos/)
    assert.match(wineries, /Buellton/)
  })

  it('links Google Ads management to the Santa Barbara owner page', () => {
    const notes = intentNotesFor('/services/google-ads')
    const anchors = notes.flatMap((note) => note.links)
    assert.ok(
      anchors.some(
        (link) =>
          link.href === '/santa-barbara-google-ads' &&
          link.anchor === 'Santa Barbara Google Ads management',
      ),
    )
  })
})
