import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import sitemap from '../app/sitemap'
import { COMPARE_ALACARTE } from '../data/compare'
import { SITE_URL } from './siteUrl'
import {
  breadcrumbSchema,
  faqPageSchema,
  webApplicationSchema,
  webPageSchema,
} from './schema'

const ROOT = process.cwd()

const PAGE_FILES = [
  'app/roi-calculator/page.tsx',
  'app/compare/page.tsx',
  'components/roi/LocalLeadRoiCalculator.tsx',
  'components/compare/CompareExperience.tsx',
  'data/compare.ts',
  'lib/roi-calculator.ts',
]

const FORBIDDEN = [
  /Ranking SB/i,
  /self-serve/i,
  /GoHighLevel/i,
  /\bGHL\b/,
  /HighLevel/i,
  /805 System/,
  /\$99\/mo cold[- ]outreach/i,
  /\u2014/,
]

function read(relative: string): string {
  return readFileSync(join(ROOT, relative), 'utf8')
}

describe('ROI calculator and compare pages', () => {
  it('adds both routes to the sitemap', () => {
    const urls = sitemap().map((entry) => entry.url)
    assert.equal(urls.includes(`${SITE_URL}/roi-calculator`), true)
    assert.equal(urls.includes(`${SITE_URL}/compare`), true)
  })

  it('keeps forbidden terms and em dashes off the new public copy', () => {
    for (const relative of PAGE_FILES) {
      const text = read(relative)
      for (const pattern of FORBIDDEN) {
        assert.equal(pattern.test(text), false, `${relative} matched ${pattern}`)
      }
    }
  })

  it('puts exact-target headings, CTAs, and estimate labels on the ROI page', () => {
    const page = read('app/roi-calculator/page.tsx')
    const calculator = read('components/roi/LocalLeadRoiCalculator.tsx')
    assert.match(page, /Local marketing ROI calculator for Santa Barbara businesses/)
    assert.match(
      page,
      /How many jobs does it take to pay for local SEO and a custom website\?/,
    )
    assert.match(page, /Get started/)
    assert.match(page, /Schedule a call/)
    assert.match(page, /webApplicationSchema/)
    assert.match(page, /faqPageSchema/)
    assert.match(page, /breadcrumbSchema/)
    assert.match(calculator, /interactive estimate/)
    assert.match(calculator, /Get started/)
    assert.match(calculator, /Schedule a call/)
    assert.match(calculator, /The Local Lead Plan/)
  })

  it('puts exact-target headings, comparison rows, and a la carte links on the compare page', () => {
    const page = read('app/compare/page.tsx')
    const data = read('data/compare.ts')
    assert.match(page, /Santa Barbara marketing agency comparison/)
    assert.match(page, /Why local businesses switch from retainers and DIY builders/)
    assert.match(page, /webPageSchema/)
    assert.match(page, /faqPageSchema/)
    assert.match(page, /breadcrumbSchema/)
    assert.match(page, /\/pricing/)
    assert.match(data, /Custom website build/)
    assert.match(data, /Local SEO and Google Business Profile optimization/)
    assert.match(data, /AI Search \(GEO\) and JSON-LD schema/)
    assert.match(data, /Full CRM and missed-call text-back/)
    assert.match(data, /Hosting and ongoing updates/)
    assert.match(data, /Contract terms/)
    assert.match(data, /Turnaround time/)
    assert.match(data, /Local Santa Barbara white-glove support/)
    assert.equal(
      COMPARE_ALACARTE.some((item) => item.href === '/services/local-citation-campaign'),
      true,
    )
    assert.match(data, /pricingPlan\.monthlyAmount/)
  })

  it('emits WebApplication, WebPage, FAQPage, and BreadcrumbList schema', () => {
    const app = webApplicationSchema({
      path: '/roi-calculator',
      name: 'Local Lead and Missed-Call ROI Calculator',
      description: 'Interactive estimate from visitor inputs.',
    })
    assert.equal(app['@type'], 'WebApplication')
    assert.equal(String(app.url).endsWith('/roi-calculator'), true)

    const page = webPageSchema({
      path: '/compare',
      name: 'SBMC vs Agencies vs DIY Website Builders',
    })
    assert.equal(page['@type'], 'WebPage')

    const crumbs = breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Compare', path: '/compare' },
    ])
    assert.equal(crumbs['@type'], 'BreadcrumbList')

    const faq = faqPageSchema([
      { question: 'Is there a long-term contract?', answer: 'No.' },
    ])
    assert.equal(faq['@type'], 'FAQPage')
  })

  it('links both tools from pricing and the footer, and leaves the homepage file alone', () => {
    const pricing = read('components/pricing/PricingPage.tsx')
    const nav = read('data/navigation.ts')
    const home = read('app/page.tsx')
    assert.match(pricing, /href="\/roi-calculator"/)
    assert.match(pricing, /href="\/compare"/)
    assert.match(nav, /href: '\/roi-calculator'/)
    assert.match(nav, /href: '\/compare'/)
    assert.equal(home.includes('/roi-calculator'), false)
    assert.equal(home.includes('/compare'), false)
  })
})
