import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import sitemap from '@/app/sitemap'
import {
  AI_WAVE2_INDEXABLE_PATHS,
  AI_WAVE2_PAGES,
  AI_WAVE2_PATHS,
  aiWave2ServiceSchema,
} from '@/content/ai-wave2'
import { aiReceptionistVsAnsweringService } from '@/content/ai-receptionist-vs-answering-service'
import { articleSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema'
import { SITE_URL } from '@/lib/siteUrl'
import { absoluteUrl } from '@/lib/utils'

const ROOT = process.cwd()
const TITLE_SUFFIX = ' | SBMC'
const DROPPED_PATH = '/services/ai-receptionist-vs-answering'
const RESOURCE_PATH = '/resources/ai-receptionist-vs-answering-service'
const COST_PATH = '/resources/ai-receptionist-cost'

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
]

const ROUTE_FILES = [
  'app/services/ai-receptionist-home-services/page.tsx',
  'app/services/ai-dental-med-spa/page.tsx',
  'app/services/ai-law-firm-intake/page.tsx',
  'app/services/ai-auto-repair-shops/page.tsx',
  'app/ventura-ai-automation/page.tsx',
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

  it('keeps CTAs on book-a-call and ships the art-pack photos', () => {
    const scaffold = read('components/ai-wave2/AiWave2Scaffold.tsx')
    const layouts = read('components/ai-wave2/Wave2Layouts.tsx')
    const layoutCss = read('components/ai-wave2/wave2-layouts.module.css')
    assert.match(scaffold, /Wave2Hero/)
    for (const page of [...AI_WAVE2_PAGES, aiReceptionistVsAnsweringService]) {
      assert.match(layouts, new RegExp(`case '${page.id}'`))
      assert.match(layoutCss, new RegExp(`data-ai-wave2='${page.id}'`))
    }
    assert.match(layouts, /page\.ctaHref/)
    assert.match(layouts, /page\.ctaLabel/)
    assert.match(layouts, /page\.quickAnswer/)
    assert.match(layouts, /Breadcrumbs/)
    assert.match(scaffold, /item\.href !== page\.ctaHref/)
    assert.match(layouts, /data-photo-slot|Wave2Photo/)

    const photo = read('components/ai-wave2/Wave2Photo.tsx')
    assert.match(photo, /next\/image/)
    assert.match(photo, /priority/)
    assert.equal(photo.includes('Illustrative layout'), false)
    assert.equal(existsSync(join(ROOT, 'public/images/ai-wave2')), true)
    assert.equal(
      read('content/ai-wave2/photos.ts').includes(
        'Attorney in a gray blazer and glasses talking with two clients holding folders in a wood-paneled office with bookshelves',
      ),
      true,
    )
    assert.equal(
      read('content/ai-wave2/photos.ts').includes('August de Richelieu'),
      true,
    )
    assert.equal(
      layouts.includes(
        'Ventura photos: Tuxyso, Cbl62, Mountain Mike Johans, Ken Lund via Wikimedia Commons, CC BY / CC BY-SA',
      ) || read('content/ai-wave2/photos.ts').includes(
        'Ventura photos: Tuxyso, Cbl62, Mountain Mike Johans, Ken Lund via Wikimedia Commons, CC BY / CC BY-SA',
      ),
      true,
    )
    assert.match(layouts, /<dd aria-hidden="true" \/>/)
    assert.equal(layouts.includes('<dd>{field}</dd>'), false)
    assert.equal(layouts.includes('Typical first workflow'), false)
    assert.match(layoutCss, /grid-template-columns: 1fr 48px 1fr/)
    assert.match(layouts, /ticketChips/)
    assert.match(layouts, /workOrderSteps/)

    for (const page of AI_WAVE2_PAGES) {
      assert.equal(page.photoSlots[0]?.id, 'hero')
      assert.equal(page.photoSlots.length, 6)
      const ctaSections = page.sections.filter((section) => section.ctaAfter)
      assert.equal(ctaSections.length >= 1, true, page.path)
      for (const slot of page.photoSlots) {
        assert.equal(
          existsSync(join(ROOT, `public/images/ai-wave2/${page.slug}/${slot.id}.webp`)),
          true,
          `${page.slug}/${slot.id}`,
        )
      }
    }
  })

  it('gives each page a unique interactive module wired to its content', () => {
    const kinds = AI_WAVE2_PAGES.map((page) => page.interactive?.kind)
    assert.deepEqual(kinds, [
      'home-services-call-flow',
      'dental-intake-demo',
      'law-intake-demo',
      'auto-shop-call-flow',
      'ventura-workflow-picker',
    ])

    const files = readdirSync(join(ROOT, 'components/ai-wave2'))
    assert.equal(files.includes('CallFlowSimulator.tsx'), true)
    assert.equal(files.includes('IntakeFlowDemo.tsx'), true)
    assert.equal(files.includes('VenturaWorkflowPicker.tsx'), true)
    assert.equal(files.includes('ReceptionistCompareToggle.tsx'), false)
  })

  it('wires indexable pages and drops the duplicate comparison route', () => {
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

    assert.equal(existsSync(join(ROOT, 'app/services/ai-receptionist-vs-answering/page.tsx')), false)
    assert.equal(existsSync(join(ROOT, 'content/ai-wave2/ai-receptionist-vs-answering.ts')), false)
    assert.equal(sitemapSource.includes(DROPPED_PATH), false)
    assert.equal(sitemapUrls.includes(`${SITE_URL}${DROPPED_PATH}`), false)
    assert.equal(read('public/llms.txt').includes(DROPPED_PATH), false)
    assert.equal(read('public/llms-full.txt').includes(DROPPED_PATH), false)
    assert.equal(overview.includes(DROPPED_PATH), false)
    assert.equal(
      read('components/ai-wave1/AiReceptionistPage.tsx').includes(DROPPED_PATH),
      false,
    )
    assert.equal(sitemapUrls.includes(`${SITE_URL}${RESOURCE_PATH}`), true)
    assert.match(read('public/llms.txt'), /https:\/\/www\.sbmc\.io\/resources/)
    assert.match(read('public/llms-full.txt'), /https:\/\/www\.sbmc\.io\/resources/)

    for (const relative of [
      ...CONTENT_FILES,
      'components/ai-wave2/AiWave2Chrome.tsx',
      'content/ai-wave2/index.ts',
      'components/layout/Header.tsx',
      'components/layout/StickyMobileCta.tsx',
    ]) {
      assert.equal(read(relative).includes(DROPPED_PATH), false, relative)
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
        page.internalLinks.some((link) => link.href === COST_PATH),
        false,
        page.path,
      )
      assert.equal(page.schemaKind, 'service')
      const service = aiWave2ServiceSchema(page)
      assert.equal(service['@type'], 'Service')
      const encoded = JSON.stringify(service)
      assert.equal(encoded.includes('price'), false)
      assert.equal(encoded.includes('$'), false)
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

describe('refreshed AI receptionist vs answering service resource', () => {
  it('keeps the existing URL, title, H1, FAQs, and indexable metadata', () => {
    const renderedTitle = `${aiReceptionistVsAnsweringService.title}${TITLE_SUFFIX}`
    assert.equal(aiReceptionistVsAnsweringService.path, RESOURCE_PATH)
    assert.equal(renderedTitle, "AI Receptionist vs. Answering Service: Buyer's Guide | SBMC")
    assert.equal(renderedTitle.length, 59)
    assert.equal(aiReceptionistVsAnsweringService.h1.length, 52)
    assert.equal(aiReceptionistVsAnsweringService.description.length, 157)
    assert.equal(aiReceptionistVsAnsweringService.faqs.length, 7)
    assert.equal(aiReceptionistVsAnsweringService.schemaKind, 'article')
    assert.equal(aiReceptionistVsAnsweringService.noIndex, false)
    assert.equal(aiReceptionistVsAnsweringService.ctaHref, '/book-a-call')
    assert.equal(aiReceptionistVsAnsweringService.ctaLabel, 'Schedule a call')
    assert.equal(
      aiReceptionistVsAnsweringService.sections.filter((section) => section.ctaAfter).length,
      1,
    )

    const page = read('app/resources/ai-receptionist-vs-answering-service/page.tsx')
    assert.match(page, /aiReceptionistVsAnsweringService\.path/)
    assert.equal(page.includes('noIndex'), false)
    assert.equal(page.includes(COST_PATH), false)
    assert.equal(page.includes('$'), false)
    assert.equal(page.includes('ADDONS'), false)
  })

  it('removes pricing and keeps FAQ schema identical to the visible FAQs', () => {
    const moduleText = read('content/ai-receptionist-vs-answering-service.ts')
    assert.equal(moduleText.includes('$'), false)
    assert.equal(moduleText.includes('99/mo'), false)
    assert.equal(moduleText.includes('29/mo'), false)
    assert.equal(moduleText.includes(COST_PATH), false)
    assert.equal(
      aiReceptionistVsAnsweringService.internalLinks.some((link) => link.href === COST_PATH),
      false,
    )

    for (const pattern of FORBIDDEN) {
      assert.equal(pattern.test(moduleText), false, `resource module matched ${pattern}`)
    }

    const faq = faqPageSchema([...aiReceptionistVsAnsweringService.faqs])
    assert.equal(faq['@type'], 'FAQPage')
    assert.deepEqual(
      faq.mainEntity.map((item) => item.name),
      aiReceptionistVsAnsweringService.faqs.map((item) => item.question),
    )
    assert.deepEqual(
      faq.mainEntity.map((item) => item.acceptedAnswer.text),
      aiReceptionistVsAnsweringService.faqs.map((item) => item.answer),
    )

    const article = articleSchema({
      headline: aiReceptionistVsAnsweringService.h1,
      description: aiReceptionistVsAnsweringService.description,
      url: absoluteUrl(RESOURCE_PATH),
      datePublished: '2026-12-23',
      dateModified: '2026-12-28',
    })
    assert.equal(article['@type'], 'Article')
    assert.equal(
      read('data/searchIntent.ts').includes(
        "'/resources/ai-receptionist-vs-answering-service': [\n    {\n      lead: 'AI receptionist cost",
      ),
      false,
    )
    assert.equal(
      read('data/searchIntent.ts').includes(COST_PATH) &&
        read('data/searchIntent.ts')
          .split("'/resources/ai-receptionist-vs-answering-service':")[1]
          ?.split("'/resources/ai-receptionist-cost':")[0]
          ?.includes(COST_PATH),
      false,
    )
  })
})
