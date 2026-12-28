import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import {
  AI_WAVE2_PAGES,
  AI_WAVE2_PATHS,
  aiWave2ServiceSchema,
} from '@/content/ai-wave2'
import { breadcrumbSchema, faqPageSchema } from '@/lib/schema'

const ROOT = process.cwd()
const TITLE_SUFFIX = ' | SBMC'

const FORBIDDEN = [
  /Ranking SB/i,
  /self-serve/i,
  /GoHighLevel/i,
  /\bGHL\b/,
  /HighLevel/i,
  /805 System/,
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

describe('wave 2 AI service page scaffold', () => {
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
    }
  })

  it('keeps CTAs on book-a-call and withholds photos until the art pack', () => {
    const scaffold = read('components/ai-wave2/AiWave2Scaffold.tsx')
    assert.match(scaffold, /page\.ctaHref/)
    assert.match(scaffold, /page\.ctaLabel/)
    assert.match(scaffold, /Breadcrumbs/)
    assert.match(scaffold, /data-photo-slot|PhotoSlot/)

    const photoSlot = read('components/ai-wave2/PhotoSlot.tsx')
    assert.match(photoSlot, /PHOTO_SLOT/)
    assert.equal(photoSlot.includes('Illustrative layout'), false)
    assert.equal(existsSync(join(ROOT, 'public/images/ai-wave2')), false)

    for (const page of AI_WAVE2_PAGES) {
      assert.equal(page.photoSlots[0]?.id, 'hero')
      assert.equal(page.photoSlots.length, 6)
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
    assert.match(read('components/ai-wave2/CallFlowSimulator.tsx'), /use client/)
    assert.match(read('components/ai-wave2/IntakeFlowDemo.tsx'), /useState/)
    assert.match(
      read('content/ai-wave2/ai-receptionist-vs-answering.ts'),
      /answering-service/,
    )
    assert.match(
      read('components/ai-wave2/ReceptionistCompareToggle.tsx'),
      /receptionist-compare-toggle/,
    )
  })

  it('wires sitemap, llms, services hub, and Wave 1 related links', () => {
    const sitemap = read('app/sitemap.ts')
    const overview = read('components/sections/ServicesOverview.tsx')
    const wave1Chrome = read('components/ai-wave1/AiWave1Chrome.tsx')
    assert.match(wave1Chrome, /relatedWave2Links/)

    for (const path of AI_WAVE2_PATHS) {
      assert.match(sitemap, new RegExp(path.replaceAll('/', '\\/')))
      assert.match(overview, new RegExp(path.replaceAll('/', '\\/')))
      assert.match(read('public/llms.txt'), new RegExp(`https://www\\.sbmc\\.io${path}`))
      assert.match(
        read('public/llms-full.txt'),
        new RegExp(`https://www\\.sbmc\\.io${path}`),
      )
    }
  })

  it('emits Service, FAQPage, and BreadcrumbList JSON-LD without price fields', () => {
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
      const service = aiWave2ServiceSchema(page)
      assert.equal(service['@type'], 'Service')
      const encoded = JSON.stringify(service)
      assert.equal(encoded.includes('price'), false)
      assert.equal(encoded.includes('$'), false)
      assert.equal(faqPageSchema([...page.faqs])['@type'], 'FAQPage')
      assert.equal(page.faqs.length >= 5, true)
    }
  })

  it('runs banned-word and dash checks against the content modules', () => {
    for (const relative of CONTENT_FILES) {
      const text = read(relative)
      for (const pattern of FORBIDDEN) {
        assert.equal(pattern.test(text), false, `${relative} matched ${pattern}`)
      }
      assert.equal(text.includes('$'), false, `${relative} contains a dollar sign`)
      assert.match(text, /COPY /)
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
