import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import sitemap from '@/app/sitemap'
import {
  AI_WAVE2_INDEXABLE_PATHS,
  AI_WAVE2_PAGES,
  AI_WAVE2_PATHS,
  aiReceptionistVsAnswering,
  aiWave2ServiceSchema,
} from '@/content/ai-wave2'
import { breadcrumbSchema, faqPageSchema } from '@/lib/schema'
import { SITE_URL } from '@/lib/siteUrl'

const ROOT = process.cwd()
const TITLE_SUFFIX = ' | SBMC'
const HELD_PATH = '/services/ai-receptionist-vs-answering'

const FORBIDDEN = [
  /Ranking SB/i,
  /self-serve/i,
  /GoHighLevel/i,
  /\bGHL\b/,
  /HighLevel/i,
  /805 System/,
  /\bDIY\b/,
  /do it yourself/i,
  /\u2014/,
  /\u2013/,
]

const CONTENT_FILES = [
  'content/ai-wave2/ai-receptionist-home-services.ts',
  'content/ai-wave2/ai-dental-med-spa.ts',
  'content/ai-wave2/ai-law-firm-intake.ts',
  'content/ai-wave2/ai-auto-repair-shops.ts',
  'content/ai-wave2/ventura-ai-automation.ts',
  'content/ai-wave2/ai-receptionist-vs-answering.ts',
]

const ROUTE_FILES = [
  'app/services/ai-receptionist-home-services/page.tsx',
  'app/services/ai-dental-med-spa/page.tsx',
  'app/services/ai-law-firm-intake/page.tsx',
  'app/services/ai-auto-repair-shops/page.tsx',
  'app/ventura-ai-automation/page.tsx',
  'app/services/ai-receptionist-vs-answering/page.tsx',
]

function read(relative: string): string {
  return readFileSync(join(ROOT, relative), 'utf8')
}

function collectStrings(value: unknown, bag: string[] = []): string[] {
  if (typeof value === 'string') {
    bag.push(value)
    return bag
  }
  if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, bag)
    return bag
  }
  if (value && typeof value === 'object') {
    for (const item of Object.values(value)) collectStrings(item, bag)
  }
  return bag
}

describe('wave 2 AI service pages', () => {
  it('ships dedicated routes and content modules, and leaves the homepage alone', () => {
    for (const path of ROUTE_FILES) {
      assert.equal(existsSync(join(ROOT, path)), true, path)
    }
    for (const path of CONTENT_FILES) {
      assert.equal(existsSync(join(ROOT, path)), true, path)
    }

    const homepage = read('app/page.tsx')
    assert.equal(homepage.includes('ai-wave2'), false)
    assert.equal(homepage.includes('AiWave2Scaffold'), false)

    const header = read('components/layout/Header.tsx')
    for (const path of AI_WAVE2_PATHS) {
      assert.match(header, new RegExp(`pathname === '${path}'`))
    }
    assert.match(header, /bg-navy text-cream/)
  })

  it('keeps content-module titles and H1s at 60 characters or fewer', () => {
    for (const page of AI_WAVE2_PAGES) {
      const renderedTitle = `${page.title}${TITLE_SUFFIX}`
      assert.ok(
        renderedTitle.length <= 60,
        `${renderedTitle} is ${renderedTitle.length} characters`,
      )
      assert.ok(page.h1.length <= 60, `${page.h1} is ${page.h1.length} characters`)
      assert.equal(page.ctaHref, '/book-a-call')
      assert.equal(page.ctaLabel, 'Schedule a call')
      assert.equal(page.faqs.length, 7)
      assert.equal(page.quickAnswer.length > 40, true)
    }
  })

  it('keeps CTAs on book-a-call and withholds photos until the art pack', () => {
    const scaffold = read('components/ai-wave2/AiWave2Scaffold.tsx')
    assert.match(scaffold, /page\.ctaHref/)
    assert.match(scaffold, /page\.ctaLabel/)
    assert.match(scaffold, /page\.quickAnswer/)
    assert.match(scaffold, /Breadcrumbs/)
    assert.match(scaffold, /item\.href !== page\.ctaHref/)
    assert.match(scaffold, /data-photo-slot|PhotoSlot/)

    const photoSlot = read('components/ai-wave2/PhotoSlot.tsx')
    assert.match(photoSlot, /PHOTO_SLOT/)
    assert.equal(photoSlot.includes('Illustrative layout'), false)
    assert.equal(existsSync(join(ROOT, 'public/images/ai-wave2')), false)

    for (const page of AI_WAVE2_PAGES) {
      assert.equal(page.photoSlots[0]?.id, 'hero')
      assert.equal(page.photoSlots.length, 6)
      const ctaSections = page.sections.filter((section) => section.ctaAfter)
      assert.equal(ctaSections.length >= 1, true, page.path)
    }
  })

  it('gives each page a unique interactive module wired to its content', () => {
    const kinds = AI_WAVE2_PAGES.map((page) => page.interactive.kind)
    assert.deepEqual(kinds, [
      'home-services-call-flow',
      'dental-intake-demo',
      'law-intake-demo',
      'auto-shop-call-flow',
      'ventura-workflow-picker',
      'receptionist-compare-toggle',
    ])

    const files = readdirSync(join(ROOT, 'components/ai-wave2'))
    assert.equal(files.includes('CallFlowSimulator.tsx'), true)
    assert.equal(files.includes('IntakeFlowDemo.tsx'), true)
    assert.equal(files.includes('VenturaWorkflowPicker.tsx'), true)
    assert.equal(files.includes('ReceptionistCompareToggle.tsx'), true)
  })

  it('wires indexable pages and holds the comparison route out of discovery', () => {
    const sitemapSource = read('app/sitemap.ts')
    const overview = read('components/sections/ServicesOverview.tsx')
    const wave1Chrome = read('components/ai-wave1/AiWave1Chrome.tsx')
    const sitemapUrls = sitemap().map((entry) => entry.url)
    assert.match(wave1Chrome, /relatedWave2Links/)

    for (const path of AI_WAVE2_INDEXABLE_PATHS) {
      assert.match(sitemapSource, new RegExp(path.replaceAll('/', '\\/')))
      assert.match(overview, new RegExp(path.replaceAll('/', '\\/')))
      assert.match(read('public/llms.txt'), new RegExp(`https://www\\.sbmc\\.io${path}`))
      assert.match(
        read('public/llms-full.txt'),
        new RegExp(`https://www\\.sbmc\\.io${path}`),
      )
      assert.equal(sitemapUrls.includes(`${SITE_URL}${path}`), true, path)
    }

    assert.equal(aiReceptionistVsAnswering.noIndex, true)
    assert.equal(sitemapSource.includes(HELD_PATH), false)
    assert.equal(sitemapUrls.includes(`${SITE_URL}${HELD_PATH}`), false)
    assert.equal(read('public/llms.txt').includes(HELD_PATH), false)
    assert.equal(read('public/llms-full.txt').includes(HELD_PATH), false)
    assert.equal(overview.includes(HELD_PATH), false)
    assert.equal(
      read('components/ai-wave1/AiReceptionistPage.tsx').includes(HELD_PATH),
      false,
    )
    assert.equal(
      read('app/resources/ai-receptionist-vs-answering-service/page.tsx').includes(
        HELD_PATH,
      ),
      false,
    )
    assert.match(
      read('app/services/ai-receptionist-vs-answering/page.tsx'),
      /noIndex:\s*true/,
    )
    assert.match(
      read('app/services/ai-receptionist-vs-answering/page.tsx'),
      /robotsFollow:\s*true/,
    )

    for (const relative of [
      ...CONTENT_FILES.filter(
        (file) => file !== 'content/ai-wave2/ai-receptionist-vs-answering.ts',
      ),
      'components/ai-wave2/AiWave2Chrome.tsx',
      'content/ai-wave2/index.ts',
    ]) {
      assert.equal(read(relative).includes(HELD_PATH), false, relative)
    }
  })

  it('emits the required JSON-LD without price fields or cost-page links', () => {
    const crumbs = breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      {
        name: AI_WAVE2_PAGES[0].breadcrumb,
        path: AI_WAVE2_PAGES[0].path,
      },
    ])
    assert.equal(crumbs['@type'], 'BreadcrumbList')

    for (const page of AI_WAVE2_PAGES) {
      assert.equal(faqPageSchema([...page.faqs])['@type'], 'FAQPage')
      assert.equal(
        page.internalLinks.some((link) => link.href === '/resources/ai-receptionist-cost'),
        false,
        page.path,
      )
      if (page.schemaKind === 'service') {
        const service = aiWave2ServiceSchema(page)
        assert.equal(service['@type'], 'Service')
        const encoded = JSON.stringify(service)
        assert.equal(encoded.includes('price'), false)
        assert.equal(encoded.includes('$'), false)
      } else {
        assert.equal(page.schemaKind, 'article')
      }
    }

    const scaffold = read('components/ai-wave2/AiWave2Scaffold.tsx')
    assert.match(scaffold, /webPageSchema/)
    assert.match(scaffold, /articleSchema/)
    assert.match(scaffold, /faqPageSchema/)
  })

  it('runs banned-word and dash checks against the content modules', () => {
    for (const relative of CONTENT_FILES) {
      const text = read(relative)
      for (const pattern of FORBIDDEN) {
        assert.equal(pattern.test(text), false, `${relative} matched ${pattern}`)
      }
      assert.equal(text.includes('$'), false, `${relative} contains a dollar sign`)
      assert.equal(text.includes('COPY '), false, `${relative} still has COPY placeholders`)
    }

    for (const page of AI_WAVE2_PAGES) {
      for (const value of collectStrings(page)) {
        for (const pattern of FORBIDDEN) {
          assert.equal(
            pattern.test(value),
            false,
            `${page.path} matched ${pattern} in: ${value}`,
          )
        }
      }
    }
  })
})
