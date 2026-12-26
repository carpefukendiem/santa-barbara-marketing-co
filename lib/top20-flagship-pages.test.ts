import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import {
  GOLETA_WEB_DESIGN_PATH,
  goletaWebDesignFaqs,
  goletaWebDesignMeta,
  industryPresets as goletaPresets,
} from '@/data/goletaWebDesignFlagship'
import { getLocation } from '@/data/locations'
import { getService } from '@/data/services'
import {
  STRATEGY_PATH,
  growthStages,
  strategyFaqs,
  strategyMeta,
} from '@/data/strategyFlagship'
import {
  SYV_WEB_DESIGN_PATH,
  industryPresets as syvPresets,
  syvWebDesignFaqs,
  syvWebDesignMeta,
} from '@/data/syvWebDesignFlagship'
import {
  breadcrumbSchema,
  faqPageSchema,
  serviceSchema,
} from '@/lib/schema'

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
  'app/services/strategy/page.tsx',
  'app/santa-ynez-valley-web-design/page.tsx',
  'app/goleta-web-design/page.tsx',
  'app/services/[slug]/page.tsx',
  'data/strategyFlagship.ts',
  'data/syvWebDesignFlagship.ts',
  'data/goletaWebDesignFlagship.ts',
  'components/strategy-flagship/StrategyFlagshipPage.tsx',
  'components/strategy-flagship/ChannelMixExplorer.tsx',
  'components/strategy-flagship/VendorSwitcher.tsx',
  'components/strategy-flagship/StrategyTimeline.tsx',
  'components/strategy-flagship/StrategyFaq.tsx',
  'components/strategy-flagship/strategy.module.css',
  'components/syv-web-design-flagship/SyvWebDesignFlagshipPage.tsx',
  'components/syv-web-design-flagship/ConversionPreviewer.tsx',
  'components/syv-web-design-flagship/BuildSwitcher.tsx',
  'components/syv-web-design-flagship/BuildTimeline.tsx',
  'components/syv-web-design-flagship/SpeedVitalPills.tsx',
  'components/syv-web-design-flagship/SyvWebDesignFaq.tsx',
  'components/syv-web-design-flagship/syv-web-design.module.css',
  'components/goleta-web-design-flagship/GoletaWebDesignFlagshipPage.tsx',
  'components/goleta-web-design-flagship/ConversionPreviewer.tsx',
  'components/goleta-web-design-flagship/BuildSwitcher.tsx',
  'components/goleta-web-design-flagship/BuildTimeline.tsx',
  'components/goleta-web-design-flagship/SpeedVitalPills.tsx',
  'components/goleta-web-design-flagship/GoletaWebDesignFaq.tsx',
  'components/goleta-web-design-flagship/goleta-web-design.module.css',
  'components/layout/StickyMobileCta.tsx',
  'components/layout/Header.tsx',
]

function read(relative: string): string {
  return readFileSync(join(ROOT, relative), 'utf8')
}

describe('top 20 flagship rebuild pages', () => {
  it('ships dedicated routes, solid navy header markers, and leaves the homepage alone', () => {
    assert.equal(existsSync(join(ROOT, 'app/services/strategy/page.tsx')), true)
    assert.equal(
      existsSync(join(ROOT, 'app/santa-ynez-valley-web-design/page.tsx')),
      true,
    )
    assert.equal(existsSync(join(ROOT, 'app/goleta-web-design/page.tsx')), true)
    assert.equal(
      existsSync(join(ROOT, 'app/(locations)/santa-ynez-valley-web-design/page.tsx')),
      false,
    )
    assert.equal(
      existsSync(join(ROOT, 'app/(locations)/goleta-web-design/page.tsx')),
      false,
    )

    assert.match(read('app/services/strategy/page.tsx'), /StrategyFlagshipPage/)
    assert.match(
      read('app/santa-ynez-valley-web-design/page.tsx'),
      /SyvWebDesignFlagshipPage/,
    )
    assert.match(
      read('app/goleta-web-design/page.tsx'),
      /GoletaWebDesignFlagshipPage/,
    )
    assert.match(read('app/services/[slug]/page.tsx'), /service\.slug !== 'strategy'/)

    const homepage = read('app/page.tsx')
    assert.equal(homepage.includes('strategy-flagship'), false)
    assert.equal(homepage.includes('syv-web-design-flagship'), false)
    assert.equal(homepage.includes('goleta-web-design-flagship'), false)
    assert.equal(homepage.includes('ChannelMixExplorer'), false)

    const sticky = read('components/layout/StickyMobileCta.tsx')
    assert.match(sticky, /'\/services\/strategy'/)
    assert.match(sticky, /'\/santa-ynez-valley-web-design'/)
    assert.match(sticky, /'\/goleta-web-design'/)

    const header = read('components/layout/Header.tsx')
    assert.match(header, /pathname === '\/services\/strategy'/)
    assert.match(header, /pathname === '\/santa-ynez-valley-web-design'/)
    assert.match(header, /pathname === '\/goleta-web-design'/)
    assert.match(header, /pathname === '\/services\/local-seo'/)
    assert.match(header, /solidNavy \|\| !scrolled/)
    assert.match(header, /bg-navy text-cream/)
    assert.match(header, /data-solid-navy/)
  })

  it('keeps metadata, H1, CTAs, NAP, and pricing on the flagship copy', () => {
    assert.equal(
      strategyMeta.h1,
      'Digital marketing strategy in Santa Barbara built for measurable leads.',
    )
    assert.ok(strategyMeta.title.length <= 60)
    assert.ok(strategyMeta.description.length >= 140)
    assert.ok(strategyMeta.description.length <= 158)
    assert.ok(syvWebDesignMeta.title.length <= 60)
    assert.ok(syvWebDesignMeta.description.length >= 140)
    assert.ok(syvWebDesignMeta.description.length <= 158)
    assert.ok(goletaWebDesignMeta.title.length <= 60)
    assert.ok(goletaWebDesignMeta.description.length >= 140)
    assert.ok(goletaWebDesignMeta.description.length <= 158)
    assert.equal(strategyFaqs.length >= 5, true)
    assert.equal(syvWebDesignFaqs.length >= 5, true)
    assert.equal(goletaWebDesignFaqs.length >= 5, true)
    assert.equal(growthStages.length, 3)
    assert.equal(syvPresets.length, 3)
    assert.equal(goletaPresets.length, 3)
    assert.equal(STRATEGY_PATH, '/services/strategy')
    assert.equal(SYV_WEB_DESIGN_PATH, '/santa-ynez-valley-web-design')
    assert.equal(GOLETA_WEB_DESIGN_PATH, '/goleta-web-design')

    for (const relative of [
      'components/strategy-flagship/StrategyFlagshipPage.tsx',
      'components/syv-web-design-flagship/SyvWebDesignFlagshipPage.tsx',
      'components/goleta-web-design-flagship/GoletaWebDesignFlagshipPage.tsx',
    ]) {
      const flagship = read(relative)
      assert.match(flagship, /Get started/)
      assert.match(flagship, /Schedule a call/)
      assert.match(flagship, /\/get-started/)
      assert.match(flagship, /\/book-a-call/)
      assert.match(flagship, /pricingPlan\.monthlyAmount/)
      assert.match(flagship, /pricingPlan\.annualAmount/)
      assert.match(flagship, /FAQPage|faqPageSchema/)
      assert.match(flagship, /breadcrumbSchema/)
      assert.match(flagship, /serviceSchema/)
      assert.match(flagship, /24\/7/)
      assert.match(flagship, /30-day written notice/)
    }

    assert.match(read('data/pricing.ts'), /monthlyAmount: 297/)
    assert.match(read('data/pricing.ts'), /annualAmount: 2970/)
    assert.match(read('data/pricing.ts'), /The Local Lead Plan/)
    assert.match(read('lib/pageNap.ts'), /10 E Yanonali St Ste 150/)
    assert.match(read('lib/pageNap.ts'), /\(805\) 307-7600/)
    assert.match(read('lib/pageNap.ts'), /info@sbmc.io/)
  })

  it('uses interactive HTML showcases instead of raster figure dumps', () => {
    assert.equal(
      readdirSync(join(ROOT, 'components/strategy-flagship')).includes(
        'ChannelMixExplorer.tsx',
      ),
      true,
    )
    const explorer = read('components/strategy-flagship/ChannelMixExplorer.tsx')
    assert.match(read('data/strategyFlagship.ts'), /New \/ Local Launch/)
    assert.match(read('data/strategyFlagship.ts'), /Stuck on Page 2/)
    assert.match(read('data/strategyFlagship.ts'), /Scaling Multi-Channel/)
    assert.match(explorer, /use client/)
    assert.match(explorer, /growthStages/)
    assert.match(
      read('components/strategy-flagship/VendorSwitcher.tsx'),
      /Scattered Vendors/,
    )
    assert.match(
      read('components/strategy-flagship/VendorSwitcher.tsx'),
      /One Santa Barbara Growth System/,
    )

    const strategy = read('components/strategy-flagship/StrategyFlagshipPage.tsx')
    assert.equal(strategy.includes('<figure'), false)
    assert.equal(strategy.includes('<img'), false)
    assert.match(strategy, /ChannelMixExplorer/)
    assert.match(strategy, /VendorSwitcher/)
    assert.match(strategy, /StrategyTimeline/)

    const syvPreview = read(
      'components/syv-web-design-flagship/ConversionPreviewer.tsx',
    )
    assert.match(syvPreview, /Mobile Phone View/)
    assert.match(syvPreview, /Desktop View/)
    assert.match(read('data/syvWebDesignFlagship.ts'), /Tasting Room & Winery/)
    assert.match(
      read('data/syvWebDesignFlagship.ts'),
      /Boutique Hotel \/ Solvang Shop/,
    )
    assert.match(read('data/syvWebDesignFlagship.ts'), /Valley Home Services/)
    assert.match(
      read('components/syv-web-design-flagship/BuildSwitcher.tsx'),
      /Slow DIY Template/,
    )
    assert.match(
      read('components/syv-web-design-flagship/BuildSwitcher.tsx'),
      /Custom SYV Build/,
    )

    const goletaPreview = read(
      'components/goleta-web-design-flagship/ConversionPreviewer.tsx',
    )
    assert.match(goletaPreview, /Mobile Phone View/)
    assert.match(read('data/goletaWebDesignFlagship.ts'), /Goleta Home Services/)
    assert.match(read('data/goletaWebDesignFlagship.ts'), /Old Town Auto & Trades/)
    assert.match(
      read('data/goletaWebDesignFlagship.ts'),
      /Goleta Dental & Wellness/,
    )
    assert.match(
      read('components/goleta-web-design-flagship/BuildSwitcher.tsx'),
      /Custom Goleta Build/,
    )

    for (const relative of [
      'components/syv-web-design-flagship/SyvWebDesignFlagshipPage.tsx',
      'components/goleta-web-design-flagship/GoletaWebDesignFlagshipPage.tsx',
    ]) {
      const flagship = read(relative)
      assert.equal(flagship.includes('<figure'), false)
      assert.equal(flagship.includes('<img'), false)
      assert.match(flagship, /ConversionPreviewer/)
      assert.match(flagship, /BuildSwitcher/)
      assert.match(flagship, /BuildTimeline/)
    }
  })

  it('emits valid Service, FAQPage, and BreadcrumbList JSON-LD helpers', () => {
    const crumbs = breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Digital Marketing Strategy', path: STRATEGY_PATH },
    ])
    assert.equal(crumbs['@type'], 'BreadcrumbList')

    const service = serviceSchema({
      name: 'Digital Marketing Strategy',
      serviceType: 'Digital marketing strategy',
      description: strategyMeta.description,
      url: 'https://www.sbmc.io/services/strategy',
    })
    assert.equal(service['@type'], 'Service')

    const faq = faqPageSchema(strategyFaqs)
    assert.equal(faq['@type'], 'FAQPage')
    assert.equal(faqPageSchema(syvWebDesignFaqs)['@type'], 'FAQPage')
    assert.equal(faqPageSchema(goletaWebDesignFaqs)['@type'], 'FAQPage')
  })

  it('does not introduce forbidden terms or em dashes in touched files', () => {
    for (const relative of TOUCHED) {
      const text = read(relative)
      for (const pattern of FORBIDDEN) {
        assert.equal(pattern.test(text), false, `${relative} matched ${pattern}`)
      }
    }
  })

  it('leaves shared service and location records available for nav and cards', () => {
    assert.equal(getService('strategy')?.slug, 'strategy')
    assert.equal(
      getLocation('santa-ynez-valley-web-design')?.slug,
      'santa-ynez-valley-web-design',
    )
    assert.equal(getLocation('goleta-web-design')?.slug, 'goleta-web-design')
  })
})
