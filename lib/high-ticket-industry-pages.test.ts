import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import sitemap from '../app/sitemap'
import { heroes } from '@/data/images'
import { getIndustry } from '@/data/industries'
import { dedupeMarketingServiceName, serviceSchema } from '@/lib/schema'
import { SITE_URL } from '@/lib/siteUrl'

const ROOT = process.cwd()

const PAGES = [
  {
    slug: 'auto-dealerships-car-rentals',
    path: '/industries/auto-dealerships-car-rentals',
    file: 'app/industries/auto-dealerships-car-rentals/page.tsx',
    h1: 'Auto dealership and car rental marketing',
    serviceName: 'Auto dealership and car rental marketing',
    hero: heroes.industriesAutoDealershipsCarRentals,
    heroFile: 'public/images/heroes/hero-industry-auto-dealerships-car-rentals.webp',
    cities: ['Santa Ynez Valley', 'Buellton'],
  },
  {
    slug: 'tree-service',
    path: '/industries/tree-service',
    file: 'app/industries/tree-service/page.tsx',
    h1: 'Tree service SEO and marketing',
    serviceName: 'Tree service SEO and marketing',
    hero: heroes.industriesTreeService,
    heroFile: 'public/images/heroes/hero-industry-tree-service.webp',
    cities: ['Goleta', 'Santa Barbara', 'Carpinteria'],
  },
  {
    slug: 'pool-service',
    path: '/industries/pool-service',
    file: 'app/industries/pool-service/page.tsx',
    h1: 'Pool service marketing in Santa Barbara',
    serviceName: 'Pool service marketing',
    hero: heroes.industriesPoolService,
    heroFile: 'public/images/heroes/hero-industry-pool-service.webp',
    cities: ['Montecito', 'Santa Barbara'],
  },
  {
    slug: 'painters',
    path: '/industries/painters',
    file: 'app/industries/painters/page.tsx',
    h1: 'Painting contractor marketing and SEO',
    serviceName: 'Painting contractor marketing and SEO',
    hero: heroes.industriesPainters,
    heroFile: 'public/images/heroes/hero-industry-painters.webp',
    cities: ['Goleta', 'Santa Barbara', 'Carpinteria'],
  },
  {
    slug: 'catering',
    path: '/industries/catering',
    file: 'app/industries/catering/page.tsx',
    h1: 'Catering marketing and event lead generation',
    serviceName: 'Catering marketing and event lead generation',
    hero: heroes.industriesCatering,
    heroFile: 'public/images/heroes/hero-industry-catering.webp',
    cities: ['Montecito', 'Santa Barbara'],
  },
] as const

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

const TOUCHED_FILES = [
  ...PAGES.map((page) => page.file),
  'data/_batch8_industries.ts',
]

describe('high-ticket industry pages', () => {
  it('registers all 5 routes on the hub data, sitemap, and llms files', () => {
    const urls = sitemap().map((entry) => entry.url)
    const llms = readFileSync(join(ROOT, 'public/llms.txt'), 'utf8')
    const llmsFull = readFileSync(join(ROOT, 'public/llms-full.txt'), 'utf8')
    const hub = readFileSync(join(ROOT, 'app/industries/page.tsx'), 'utf8')
    const dedicated = readFileSync(
      join(ROOT, 'app/industries/[slug]/page.tsx'),
      'utf8',
    )

    assert.match(hub, /industries\.map/)

    for (const page of PAGES) {
      assert.equal(existsSync(join(ROOT, page.file)), true, page.file)
      assert.ok(getIndustry(page.slug), page.slug)
      assert.equal(getIndustry(page.slug)?.h1, page.h1)
      assert.ok(urls.includes(`${SITE_URL}${page.path}`), page.path)
      assert.equal(llms.includes(`${SITE_URL}${page.path}`), true, page.path)
      assert.equal(llmsFull.includes(`${SITE_URL}${page.path}`), true, page.path)
      assert.equal(dedicated.includes(`'${page.slug}'`), true, page.slug)
    }
  })

  it('ships the five 1200x900 hero files with matching alt text', () => {
    for (const page of PAGES) {
      assert.equal(page.hero.width, 1200)
      assert.equal(page.hero.height, 900)
      assert.equal(existsSync(join(ROOT, page.heroFile)), true, page.heroFile)
      assert.equal(page.hero.src, page.heroFile.replace(/^public/, ''))
      assert.ok(page.hero.alt.length > 40, page.slug)
      const source = readFileSync(join(ROOT, page.file), 'utf8')
      assert.match(source, /width: 1200|imageWidth:/)
      assert.match(source, /image=\{heroes\./)
    }
  })

  it('keeps Service.name free of doubled marketing', () => {
    for (const page of PAGES) {
      const source = readFileSync(join(ROOT, page.file), 'utf8')
      assert.match(source, new RegExp(`serviceName="${page.serviceName}"`))
      assert.equal(/marketing marketing/i.test(page.serviceName), false)
      const schema = serviceSchema({
        name: page.serviceName,
        serviceType: page.serviceName,
        description: page.h1,
        url: `${SITE_URL}${page.path}`,
      })
      assert.equal(schema.name, dedupeMarketingServiceName(page.serviceName))
      assert.equal(/marketing marketing/i.test(String(schema.name)), false)
      assert.equal(/marketing marketing/i.test(JSON.stringify(schema)), false)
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

  it('puts exact-target H1s, pricing, CTAs, and local cities on each page', () => {
    for (const page of PAGES) {
      const source = readFileSync(join(ROOT, page.file), 'utf8')
      assert.match(source, new RegExp(`h1="${page.h1}"`))
      assert.match(source, /The Local Lead Plan is \$297\/mo/)
      assert.match(source, /Get started/)
      assert.match(source, /Schedule a call/)
      assert.match(source, /Santa Barbara/)
      assert.match(source, /Montecito/)
      assert.match(source, /Goleta/)
      assert.match(source, /Carpinteria/)
      assert.match(source, /Santa Ynez Valley/)
      assert.match(source, /Central Coast/)
      for (const city of page.cities) {
        assert.match(source, new RegExp(city))
      }
    }
  })
})
