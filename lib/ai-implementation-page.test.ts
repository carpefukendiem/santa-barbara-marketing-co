import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import {
  AI_IMPLEMENTATION_PATH,
  aiImplementationFaqs,
  aiImplementationMeta,
  aiImplementationServiceSchema,
  bottleneckWorkflows,
} from '@/data/aiImplementationFlagship'
import { breadcrumbSchema, faqPageSchema } from '@/lib/schema'

const ROOT = process.cwd()

const FORBIDDEN = [
  /Ranking SB/i,
  /self-serve/i,
  /GoHighLevel/i,
  /\bGHL\b/,
  /HighLevel/i,
  /805 System/,
  /\bGrok\b/,
  /\$297\/mo/,
  /\$99\/mo/,
  /\$29\/mo/,
  /\u2014/,
  /Illustrative layout/i,
]

const PAGE_FILES = [
  'app/services/ai-implementation/page.tsx',
  'data/aiImplementationFlagship.ts',
  'components/ai-implementation-flagship/AiImplementationFlagshipPage.tsx',
  'components/ai-implementation-flagship/WorkflowExplorer.tsx',
  'components/ai-implementation-flagship/WorkflowSwitcher.tsx',
  'components/ai-implementation-flagship/SystemShowcases.tsx',
  'components/ai-implementation-flagship/RoadmapRail.tsx',
  'components/ai-implementation-flagship/AiImplementationFaq.tsx',
  'components/ai-implementation-flagship/ai-implementation.module.css',
  'components/ai-implementation-flagship/AiImplementationPhotos.tsx',
  'components/site-audit/SiteAuditPhoto.tsx',
]

const TOUCHED = [
  ...PAGE_FILES,
  'components/sections/FeaturedAiImplementationBand.tsx',
  'components/sections/ServicesOverview.tsx',
  'components/sections/ServicePageContent.tsx',
  'components/layout/StickyMobileCta.tsx',
  'components/layout/Header.tsx',
  'data/navigation.ts',
  'app/sitemap.ts',
  'public/llms.txt',
  'public/llms-full.txt',
]

function read(relative: string): string {
  return readFileSync(join(ROOT, relative), 'utf8')
}

describe('ai implementation flagship page', () => {
  it('ships a dedicated route, solid-navy header, and leaves the homepage alone', () => {
    assert.equal(
      existsSync(join(ROOT, 'app/services/ai-implementation/page.tsx')),
      true,
    )
    const page = read('app/services/ai-implementation/page.tsx')
    assert.match(page, /AiImplementationFlagshipPage/)
    assert.match(page, /aiImplementationMeta/)
    assert.equal(AI_IMPLEMENTATION_PATH, '/services/ai-implementation')

    const flagship = read(
      'components/ai-implementation-flagship/AiImplementationFlagshipPage.tsx',
    )
    assert.match(flagship, /data-ai-implementation-flagship/)
    assert.match(flagship, /WorkflowExplorer/)
    assert.match(flagship, /WorkflowSwitcher/)
    assert.match(flagship, /AiImplementationFaq/)
    assert.match(flagship, /Home/)
    assert.match(flagship, /Services/)
    assert.match(flagship, /AI Implementation/)

    const homepage = read('app/page.tsx')
    assert.equal(homepage.includes('ai-implementation-flagship'), false)
    assert.equal(homepage.includes('WorkflowExplorer'), false)
    assert.equal(homepage.includes('/services/ai-implementation'), false)

    const sticky = read('components/layout/StickyMobileCta.tsx')
    assert.match(sticky, /'\/services\/ai-implementation'/)

    const header = read('components/layout/Header.tsx')
    assert.match(header, /const isHome = isHomepagePath\(pathname\)/)
    assert.match(header, /const solidNavy = !isHome/)
    assert.match(header, /solidNavy \|\| !scrolled/)
    assert.match(header, /bg-navy text-cream/)
    assert.match(header, /data-solid-navy/)
  })

  it('keeps metadata, H1, book-a-call CTAs, NAP, and zero pricing on the page', () => {
    assert.equal(
      aiImplementationMeta.h1,
      'AI implementation for Santa Barbara that books work.',
    )
    assert.ok(aiImplementationMeta.title.length <= 60)
    assert.ok(aiImplementationMeta.description.length >= 140)
    assert.ok(aiImplementationMeta.description.length <= 158)
    assert.equal(aiImplementationFaqs.length >= 5, true)
    assert.equal(bottleneckWorkflows.length, 4)

    const flagship = read(
      'components/ai-implementation-flagship/AiImplementationFlagshipPage.tsx',
    )
    assert.match(flagship, /Schedule a call/)
    assert.match(flagship, /\/book-a-call/)
    assert.match(flagship, /Santa Barbara based/)
    assert.match(flagship, /Human-in-the-loop control/)
    assert.match(flagship, /You own everything we build/)
    assert.match(flagship, /24\/7/)
    assert.match(read('data/aiImplementationFlagship.ts'), /24\/7/)
    assert.match(read('lib/pageNap.ts'), /10 E Yanonali St Ste 150/)
    assert.match(read('lib/pageNap.ts'), /\(805\) 307-7600/)
    assert.match(read('lib/pageNap.ts'), /info@sbmc.io/)
    assert.match(read('lib/seo.ts'), /canonical/)
    assert.match(read('app/services/ai-implementation/page.tsx'), /buildMetadata/)

    for (const relative of PAGE_FILES) {
      const text = read(relative).replaceAll('${', '')
      assert.equal(text.includes('$'), false, `${relative} contains a dollar sign`)
      assert.equal(text.includes('/pricing'), false, `${relative} links to /pricing`)
      assert.equal(
        text.includes('/services/ai-receptionist'),
        false,
        `${relative} links to ai-receptionist`,
      )
      assert.equal(
        text.includes('/services/ai-chat'),
        false,
        `${relative} links to ai-chat`,
      )
      assert.equal(text.includes('/get-started'), false, `${relative} uses get-started`)
    }

    const band = read('components/sections/FeaturedAiImplementationBand.tsx').replaceAll(
      '${',
      '',
    )
    assert.equal(band.includes('$'), false)
    assert.match(band, /Explore AI Implementation/)
    assert.match(band, /Schedule a call/)
    assert.match(band, /24\/7 Missed-Call Booking/)
    assert.match(band, /Instant Lead Follow-Up/)
    assert.match(band, /Custom Ops Agents/)
  })

  it('features AI Implementation on /services, nav, sitemap, and llms files', () => {
    const overview = read('components/sections/ServicesOverview.tsx')
    assert.match(overview, /FeaturedAiImplementationBand/)
    const band = read('components/sections/FeaturedAiImplementationBand.tsx')
    assert.match(band, /\/services\/ai-implementation/)
    assert.match(band, /\/book-a-call/)

    const nav = read('data/navigation.ts')
    assert.match(nav, /AI Implementation/)
    assert.match(nav, /\/services\/ai-implementation/)

    const sitemap = read('app/sitemap.ts')
    assert.match(sitemap, /\/services\/ai-implementation/)

    assert.match(read('public/llms.txt'), /https:\/\/www\.sbmc\.io\/services\/ai-implementation/)
    assert.match(
      read('public/llms-full.txt'),
      /https:\/\/www\.sbmc\.io\/services\/ai-implementation/,
    )

    const automation = read('components/sections/ServicePageContent.tsx')
    assert.match(automation, /service\.slug === 'ai-automation'/)
    assert.match(automation, /\/services\/ai-implementation/)
    assert.match(read('data/services.ts'), /slug: 'ai-automation'/)
  })

  it('uses interactive HTML showcases instead of raster figure dumps', () => {
    const files = readdirSync(join(ROOT, 'components/ai-implementation-flagship'))
    assert.equal(files.includes('WorkflowExplorer.tsx'), true)
    const explorer = read(
      'components/ai-implementation-flagship/WorkflowExplorer.tsx',
    )
    assert.match(explorer, /use client/)
    assert.match(explorer, /After-Hours Missed Calls|bottleneckWorkflows/)
    assert.match(explorer, /Our CRM/)

    const data = read('data/aiImplementationFlagship.ts')
    assert.match(data, /After-Hours Missed Calls/)
    assert.match(data, /Slow Quote Follow-Up/)
    assert.match(data, /Manual Admin & Scheduling/)
    assert.match(data, /Repeating the Same Answers/)

    const flagship = read(
      'components/ai-implementation-flagship/AiImplementationFlagshipPage.tsx',
    )
    assert.equal(flagship.includes('<figure'), false)
    assert.equal(flagship.includes('<img'), false)
    assert.match(flagship, /AiImplementationHeroPhoto/)
    assert.match(flagship, /slot="body1"/)
    assert.match(flagship, /slot="body2"/)
    assert.match(flagship, /slot="body3"/)
    const hero = flagship.slice(
      flagship.indexOf('styles.hero'),
      flagship.indexOf('<WorkflowExplorer'),
    )
    assert.match(hero, /AiImplementationHeroPhoto/)
    assert.equal(hero.includes('WorkflowExplorer'), false)

    const photos = read(
      'components/ai-implementation-flagship/AiImplementationPhotos.tsx',
    )
    assert.match(photos, /\/images\/site-audit\/ai-implementation\/hero\.webp/)
    assert.match(
      photos,
      /Two people packing orders into a cardboard box at a wooden worktable, with a laptop and stacked shipping boxes nearby\./,
    )
    assert.match(photos, /priority/)
    assert.match(read('components/site-audit/SiteAuditPhoto.tsx'), /loading=\{priority \? undefined : 'lazy'\}/)
    assert.equal(photos.includes('Photo:'), false)

    const switcher = read(
      'components/ai-implementation-flagship/WorkflowSwitcher.tsx',
    )
    assert.match(switcher, /Before: Voicemail, Sticky Notes & Dropped Quotes/)
    assert.match(
      switcher,
      /After: Instant Response, Tracked CRM & Human Approval/,
    )
  })

  it('emits Service, FAQPage, and BreadcrumbList JSON-LD without price fields', () => {
    const crumbs = breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'AI Implementation', path: AI_IMPLEMENTATION_PATH },
    ])
    assert.equal(crumbs['@type'], 'BreadcrumbList')

    const service = aiImplementationServiceSchema()
    assert.equal(service['@type'], 'Service')
    assert.equal('price' in service, false)
    assert.equal('priceRange' in service, false)
    assert.equal('offers' in service, false)
    const encoded = JSON.stringify(service)
    assert.equal(encoded.includes('price'), false)
    assert.equal(encoded.includes('priceRange'), false)
    assert.equal(encoded.includes('$'), false)

    const faq = faqPageSchema(aiImplementationFaqs)
    assert.equal(faq['@type'], 'FAQPage')
  })

  it('does not introduce forbidden terms, em dashes, or illustrative stamps', () => {
    const pageScoped = [
      ...PAGE_FILES,
      'components/sections/FeaturedAiImplementationBand.tsx',
      'components/layout/StickyMobileCta.tsx',
      'components/layout/Header.tsx',
    ]
    for (const relative of pageScoped) {
      const text = read(relative)
      for (const pattern of FORBIDDEN) {
        assert.equal(pattern.test(text), false, `${relative} matched ${pattern}`)
      }
    }

    const shared = [
      'components/sections/ServicesOverview.tsx',
      'components/sections/ServicePageContent.tsx',
      'data/navigation.ts',
      'app/sitemap.ts',
      'public/llms.txt',
      'public/llms-full.txt',
    ]
    const sharedForbidden = [
      /Ranking SB/i,
      /self-serve/i,
      /GoHighLevel/i,
      /\bGHL\b/,
      /HighLevel/i,
      /805 System/,
      /\bGrok\b/,
      /\u2014/,
      /Illustrative layout/i,
    ]
    for (const relative of shared) {
      const text = read(relative)
      for (const pattern of sharedForbidden) {
        assert.equal(pattern.test(text), false, `${relative} matched ${pattern}`)
      }
    }
  })
})
