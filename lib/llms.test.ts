import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import { aLaCarteServices } from '@/data/a-la-carte-services'
import { pricingPlan } from '@/data/pricing'
import { ADDONS } from '@/lib/addons'
import { officialNap } from '@/lib/pageNap'
import { site } from '@/data/site'

const llms = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8')
const llmsFull = readFileSync(
  new URL('../public/llms-full.txt', import.meta.url),
  'utf8',
)

const FORBIDDEN = [
  /Ranking SB/i,
  /805 System/,
  /self-serve/i,
  /GoHighLevel/i,
  /\bGHL\b/,
  /HighLevel/i,
  /\$99\/mo cold[- ]outreach/i,
  /\u2014/,
]

const REQUIRED_NAP = [
  'Santa Barbara Marketing Co',
  'SBMC',
  'Ruben Ruiz',
  '2007',
  '2026',
  officialNap.streetAddress,
  'Santa Barbara, CA 93101',
  officialNap.telephone,
  officialNap.email,
  '24/7',
  site.url,
]

const REQUIRED_OFFER = [
  'The Local Lead Plan',
  `$${pricingPlan.monthlyAmount}/mo`,
  `$${pricingPlan.annualAmount.toLocaleString('en-US')}/yr`,
  '2 months free',
  '30-day written notice',
  'AI SEO',
  'AISEO',
  'Schema Markup',
  'GA4',
  'GSC',
  'Voice AI',
  `$${ADDONS.voice_ai.monthlyAmount}/mo`,
  'Chat AI',
  `$${ADDONS.chat_ai.monthlyAmount}/mo`,
]

const REQUIRED_ROUTES = [
  'https://www.sbmc.io/get-started',
  'https://www.sbmc.io/book-a-call',
  'https://www.sbmc.io/work',
  'https://www.sbmc.io/services',
  'https://www.sbmc.io/industries',
  'https://www.sbmc.io/resources',
  'https://www.sbmc.io/pricing',
  'https://www.sbmc.io/roi-calculator',
  'https://www.sbmc.io/compare',
  'https://www.sbmc.io/local-lead-plan',
  'https://www.sbmc.io/service-areas',
  'https://www.sbmc.io/about',
  'https://www.sbmc.io/contact',
  'https://www.sbmc.io/santa-barbara-digital-marketing',
  'https://www.sbmc.io/goleta-digital-marketing',
  'https://www.sbmc.io/montecito-digital-marketing',
  'https://www.sbmc.io/carpinteria-digital-marketing',
  'https://www.sbmc.io/santa-maria-digital-marketing',
  'https://www.sbmc.io/santa-ynez-valley-digital-marketing',
  'https://www.sbmc.io/lompoc-digital-marketing',
  'https://www.sbmc.io/san-luis-obispo-digital-marketing',
  'https://www.sbmc.io/ventura-digital-marketing',
  'https://www.sbmc.io/ventura-seo',
  'https://www.sbmc.io/ventura-web-design',
  'https://www.sbmc.io/ojai-digital-marketing',
  'https://www.sbmc.io/paso-robles-digital-marketing',
  'https://www.sbmc.io/solvang-digital-marketing',
]

function assertFresh(label: string, text: string) {
  for (const phrase of REQUIRED_NAP) {
    assert.equal(text.includes(phrase), true, `${label} missing ${phrase}`)
  }
  for (const phrase of REQUIRED_OFFER) {
    assert.equal(text.includes(phrase), true, `${label} missing ${phrase}`)
  }
  for (const route of REQUIRED_ROUTES) {
    assert.equal(text.includes(route), true, `${label} missing ${route}`)
  }
  for (const service of aLaCarteServices) {
    assert.equal(
      text.includes(service.name) || text.includes(service.shortName),
      true,
      `${label} missing ${service.name}`,
    )
    assert.equal(
      text.includes(`https://www.sbmc.io${service.href}`),
      true,
      `${label} missing ${service.href}`,
    )
    assert.equal(
      text.includes(service.priceLabel.replace(' one-time', '')) ||
        text.includes(service.priceLabel),
      true,
      `${label} missing price for ${service.name}: ${service.priceLabel}`,
    )
  }
  assert.equal(text.includes('Get started'), true, `${label} missing Get started`)
  assert.equal(
    text.includes('Schedule a call'),
    true,
    `${label} missing Schedule a call`,
  )
  for (const pattern of FORBIDDEN) {
    assert.equal(pattern.test(text), false, `${label} contains ${pattern}`)
  }
}

const AI_PAGE_PATHS = [
  '/resources/ai-receptionist-vs-answering-service',
  '/services/ai-receptionist-home-services',
  '/services/ai-dental-med-spa',
  '/services/ai-law-firm-intake',
  '/services/ai-auto-repair-shops',
  '/ventura-ai-automation',
]

function listingLines(text: string, path: string): string[] {
  const url = `https://www.sbmc.io${path}`
  return text.split('\n').filter((line) => line.includes(url))
}

describe('llms.txt freshness', () => {
  it('lists the answering-service guide and Wave 2 AI pages with no prices, and omits demos', () => {
    for (const [label, text] of [
      ['llms.txt', llms],
      ['llms-full.txt', llmsFull],
    ] as const) {
      assert.equal(text.includes('/demos/'), false, `${label} lists a demo URL`)
      assert.equal(text.includes('https://www.sbmc.io/demos'), false, `${label} lists /demos`)
      for (const path of AI_PAGE_PATHS) {
        const lines = listingLines(text, path)
        assert.ok(lines.length > 0, `${label} missing ${path}`)
        for (const line of lines) {
          assert.equal(/\$\d/.test(line), false, `${label} prices ${path}: ${line}`)
          assert.equal(/\/mo\b/.test(line), false, `${label} prices ${path}: ${line}`)
        }
      }
    }
  })

  it('keeps /llms.txt aligned with live NAP, offers, routes, and copy rules', () => {
    assertFresh('llms.txt', llms)
  })

  it('keeps /llms-full.txt aligned with live NAP, offers, routes, and copy rules', () => {
    assertFresh('llms-full.txt', llmsFull)
    assert.equal(llmsFull.includes('$300'), true)
    assert.equal(llmsFull.includes('$49/mo'), true)
    assert.equal(llmsFull.includes('$150/mo + ad spend'), true)
    assert.equal(llmsFull.includes('$200/mo + ad spend'), true)
    assert.equal(llmsFull.includes('$500'), true)
    assert.equal(llmsFull.includes('$40/mo'), true)
    assert.equal(llmsFull.includes('$400'), true)
    assert.equal(llmsFull.includes('$300/mo'), true)
  })
})
