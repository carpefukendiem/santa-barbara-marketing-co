import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { heroes } from '@/data/images'
import { getLocation } from '@/data/locations'
import { locationServiceName } from '@/lib/schema'

const ROOT = process.cwd()

const PAGES = [
  {
    slug: 'ventura-digital-marketing',
    h1: 'Ventura digital marketing',
    ownerH2: 'Ventura digital marketing',
    serviceName: 'Ventura digital marketing',
    hero: heroes.venturaDigitalMarketing,
    heroFile: 'hero-ventura-digital-marketing.webp',
  },
  {
    slug: 'ventura-seo',
    h1: 'Ventura SEO company for Map Pack and organic search',
    ownerH2: 'Ventura SEO company',
    serviceName: 'Ventura SEO company',
    hero: heroes.venturaSeo,
    heroFile: 'hero-ventura-seo.webp',
  },
  {
    slug: 'ventura-web-design',
    h1: 'Ventura web design for local businesses',
    ownerH2: 'Ventura web design',
    serviceName: 'Ventura web design',
    hero: heroes.venturaWebDesign,
    heroFile: 'hero-ventura-web-design.webp',
  },
  {
    slug: 'ojai-digital-marketing',
    h1: 'Ojai digital marketing for local businesses',
    ownerH2: 'Ojai digital marketing',
    serviceName: 'Ojai digital marketing',
    hero: heroes.ojaiDigitalMarketing,
    heroFile: 'hero-ojai-digital-marketing.webp',
  },
  {
    slug: 'paso-robles-digital-marketing',
    h1: 'Paso Robles digital marketing for local businesses',
    ownerH2: 'Paso Robles digital marketing',
    serviceName: 'Paso Robles digital marketing',
    hero: heroes.pasoRoblesDigitalMarketing,
    heroFile: 'hero-paso-robles-digital-marketing.webp',
  },
  {
    slug: 'solvang-digital-marketing',
    h1: 'Solvang digital marketing for local businesses',
    ownerH2: 'Solvang digital marketing',
    serviceName: 'Solvang digital marketing',
    hero: heroes.solvangDigitalMarketing,
    heroFile: 'hero-solvang-digital-marketing.webp',
  },
] as const

const TOUCHED_FILES = [
  'data/_batch8_locations.ts',
  ...PAGES.map((page) => `app/(locations)/${page.slug}/page.tsx`),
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

describe('101 corridor city money pages', () => {
  it('ships all six routes with exact-target headings and quality-bar fields', () => {
    for (const page of PAGES) {
      const routeFile = join(ROOT, 'app/(locations)', page.slug, 'page.tsx')
      assert.equal(existsSync(routeFile), true, routeFile)

      const location = getLocation(page.slug)
      assert.ok(location, page.slug)
      assert.equal(location.h1, page.h1)
      assert.equal(location.ownerH2, page.ownerH2)
      assert.ok(location.answerFirst)
      assert.ok(location.comparison)
      assert.ok(location.pricingTitle)
      assert.ok(location.pricingBody?.includes('$297/mo'))
      assert.ok(location.faqs.length >= 4)
      assert.ok(location.workSlugs && location.workSlugs.length > 0)
    }
  })

  it('ships the six 1200x900 hero files and wires them on the matching pages', () => {
    for (const page of PAGES) {
      assert.equal(page.hero.width, 1200)
      assert.equal(page.hero.height, 900)
      assert.equal(page.hero.src, `/images/heroes/${page.heroFile}`)
      assert.equal(
        existsSync(join(ROOT, 'public', page.hero.src)),
        true,
        page.hero.src,
      )
      const location = getLocation(page.slug)
      assert.equal(location?.heroImage.src, page.hero.src)
      assert.ok(location?.heroImage.alt)
      for (const pattern of FORBIDDEN) {
        assert.equal(
          pattern.test(page.hero.alt),
          false,
          `${page.heroFile} alt matched ${pattern}`,
        )
      }
    }
  })

  it('names Service schema after the exact city and service', () => {
    for (const page of PAGES) {
      const location = getLocation(page.slug)
      assert.ok(location)
      assert.equal(
        locationServiceName({
          slug: location.slug,
          city: location.city,
          pageType: location.pageType,
          h1: location.h1,
        }),
        page.serviceName,
      )
      assert.notEqual(
        locationServiceName({
          slug: location.slug,
          city: location.city,
          pageType: location.pageType,
          h1: location.h1,
        }),
        `Website design and local SEO in ${location.city}`,
      )
    }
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

  it('lists the six routes in llms files', () => {
    const llms = readFileSync(join(ROOT, 'public/llms.txt'), 'utf8')
    const llmsFull = readFileSync(join(ROOT, 'public/llms-full.txt'), 'utf8')
    for (const page of PAGES) {
      const url = `https://www.sbmc.io/${page.slug}`
      assert.equal(llms.includes(url), true, `llms.txt missing ${url}`)
      assert.equal(llmsFull.includes(url), true, `llms-full.txt missing ${url}`)
    }
  })
})
