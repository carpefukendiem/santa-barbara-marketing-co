import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import sitemap from '../app/sitemap'
import { aLaCarteServices } from '@/data/a-la-carte-services'
import { caseStudies } from '@/data/caseStudies'
import { industries } from '@/data/industries'
import { locations } from '@/data/locations'
import { printServices } from '@/data/printServices'
import { publishedResources } from '@/data/resources'
import { services } from '@/data/services'
import { sitewideGraph } from '@/lib/schema'
import { SITE_URL } from '@/lib/siteUrl'

const ROOT = process.cwd()
const BANNED = [
  /Ranking SB/i,
  /self-serve/i,
  /GoHighLevel/i,
  /\bGHL\b/,
  /HighLevel/i,
  /805 System/,
]
const DASHES = /[\u2013\u2014]/

function walkPages(dir: string, files: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) {
      if (name === 'demos' || name === 'admin' || name === 'hp' || name === 'api') {
        continue
      }
      walkPages(path, files)
    } else if (name === 'page.tsx' && path !== join(ROOT, 'app/page.tsx')) {
      files.push(path)
    }
  }
  return files
}

function sitemapPath(url: string): string {
  if (url === SITE_URL || url === `${SITE_URL}/`) return '/'
  return url.slice(SITE_URL.length)
}

function routeExists(path: string): boolean {
  if (path === '/') return existsSync(join(ROOT, 'app/page.tsx'))
  const direct = join(ROOT, 'app', path, 'page.tsx')
  if (existsSync(direct)) return true
  const grouped = join(ROOT, 'app/(locations)', path, 'page.tsx')
  if (existsSync(grouped)) return true

  if (path.startsWith('/services/')) {
    const slug = path.slice('/services/'.length)
    return (
      services.some((item) => item.slug === slug) ||
      printServices.some((item) => item.slug === slug) ||
      aLaCarteServices.some((item) => item.slug === slug)
    )
  }
  if (path.startsWith('/industries/')) {
    const slug = path.slice('/industries/'.length)
    return industries.some((item) => item.slug === slug)
  }
  if (path.startsWith('/work/')) {
    const slug = path.slice('/work/'.length)
    return caseStudies.some((item) => item.slug === slug && !item.isPlaceholder)
  }
  if (path.startsWith('/resources/')) {
    const slug = path.slice('/resources/'.length)
    return publishedResources.some((item) => item.slug === slug)
  }
  return locations.some((item) => `/${item.slug}` === path)
}

describe('technical SEO regression', () => {
  it('keeps every sitemap URL on a real indexable route', () => {
    const urls = sitemap().map((entry) => entry.url)
    assert.ok(urls.length > 50)
    for (const url of urls) {
      assert.equal(url.startsWith(SITE_URL), true, url)
      const path = sitemapPath(url)
      assert.equal(routeExists(path), true, `sitemap path has no route: ${path}`)
      assert.equal(path.includes('/demos'), false, path)
      assert.equal(path.startsWith('/admin'), false, path)
      assert.equal(path.startsWith('/hp'), false, path)
    }
  })

  it('lists every sitemap URL in llms.txt and llms-full.txt', () => {
    const llms = readFileSync(join(ROOT, 'public/llms.txt'), 'utf8')
    const full = readFileSync(join(ROOT, 'public/llms-full.txt'), 'utf8')
    for (const entry of sitemap()) {
      const path = sitemapPath(entry.url)
      const absolute = path === '/' ? SITE_URL : `${SITE_URL}${path}`
      const withSlash = path === '/' ? `${SITE_URL}/` : absolute
      assert.equal(
        llms.includes(absolute) || llms.includes(withSlash),
        true,
        `llms.txt missing ${absolute}`,
      )
      assert.equal(
        full.includes(absolute) || full.includes(withSlash),
        true,
        `llms-full.txt missing ${absolute}`,
      )
    }
  })

  it('parses sitewide JSON-LD and keeps one LocalBusiness id', () => {
    const graph = sitewideGraph()
    const parsed = JSON.parse(JSON.stringify(graph)) as {
      '@graph': Array<Record<string, unknown>>
    }
    const business = parsed['@graph'].filter((node) => {
      const id = String(node['@id'] ?? '')
      return id.endsWith('#business') || id.endsWith('#localbusiness')
    })
    assert.equal(business.length, 1)
    assert.equal(String(business[0]?.['@id']).endsWith('#business'), true)
    const blob = JSON.stringify(parsed)
    assert.equal(blob.includes('aggregateRating'), false)
    assert.equal(blob.includes('#localbusiness'), false)
  })

  it('does not emit a second page-level LocalBusiness id', () => {
    const files = [
      'components/pages/MoneyPage.tsx',
      'components/sections/LocationPageContent.tsx',
      'app/compare/page.tsx',
      'app/roi-calculator/page.tsx',
      'app/work/gizzmovest/page.tsx',
    ]
    for (const relative of files) {
      const text = readFileSync(join(ROOT, relative), 'utf8')
      assert.equal(text.includes('pageBusinessSchema'), false, relative)
      assert.equal(text.includes('#localbusiness'), false, relative)
    }
  })

  it('keeps banned words and dashes out of public llms files and conversion metadata', () => {
    const files = [
      'public/llms.txt',
      'public/llms-full.txt',
      'app/contact/page.tsx',
      'app/get-started/page.tsx',
      'app/book-a-call/page.tsx',
    ]
    for (const relative of files) {
      const text = readFileSync(join(ROOT, relative), 'utf8')
      for (const pattern of BANNED) {
        assert.equal(pattern.test(text), false, `${relative} matched ${pattern}`)
      }
      assert.equal(DASHES.test(text), false, `${relative} contains an em or en dash`)
    }
    const booking = readFileSync(join(ROOT, 'app/book-a-call/page.tsx'), 'utf8')
    assert.match(booking, /20-minute call/)
    assert.equal(booking.includes('30-minute call'), false)
  })

  it('keeps in-scope page titles within the rendered 60 character ceiling', () => {
    for (const file of walkPages(join(ROOT, 'app'))) {
      const source = readFileSync(file, 'utf8')
      const relative = file.slice(ROOT.length + 1)
      const absolute =
        /absoluteTitle:\s*true/.test(source) ||
        /title:\s*\{\s*absolute:/.test(source)
      for (const match of source.matchAll(
        /(?:title:\s*|title:\s*\{\s*absolute:\s*)['"]([^'"]+)['"]/g,
      )) {
        const title = match[1]
        if (!title || title === 'Service not found') continue
        const rendered =
          absolute || title.endsWith('| SBMC') ? title : `${title} | SBMC`
        assert.ok(
          rendered.length <= 60,
          `${relative} title is ${rendered.length}: ${rendered}`,
        )
      }
    }
  })
})
