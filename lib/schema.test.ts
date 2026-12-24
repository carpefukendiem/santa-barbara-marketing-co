import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { ADDONS } from '@/lib/addons'
import { localCitationCampaign } from '@/data/a-la-carte-services'
import { industries } from '@/data/industries'
import { pricingPlan } from '@/data/pricing'
import { ppcManagement } from '@/data/ppc-management'
import {
  articleSchema,
  businessSchema,
  dedupeMarketingServiceName,
  industryServiceName,
  locationServiceName,
  localCitationCampaignServiceSchema,
  localLeadPlanSchema,
  organizationSchema,
  personSchema,
  ppcManagementServiceSchema,
  serviceSchema,
  sitewideGraph,
  websiteSchema,
} from '@/lib/schema'
import {
  founderSameAsLinks,
  organizationSameAsLinks,
} from '@/data/site'

function collect(value: unknown, out: unknown[] = []): unknown[] {
  out.push(value)
  if (Array.isArray(value)) {
    for (const item of value) collect(item, out)
    return out
  }
  if (value && typeof value === 'object') {
    for (const child of Object.values(value as Record<string, unknown>)) {
      collect(child, out)
    }
  }
  return out
}

function json(value: unknown): string {
  return JSON.stringify(value)
}

describe('schema hard rules', () => {
  it('emits one business @id and no streetAddress or aggregateRating', () => {
    const graph = sitewideGraph()
    const blob = json(graph)
    assert.equal(blob.includes('streetAddress'), false)
    assert.equal(blob.includes('aggregateRating'), false)
    assert.equal(blob.includes('Suite 150'), false)
    assert.equal(blob.includes('Yanonali'), false)

    const nodes = (graph['@graph'] as Array<Record<string, unknown>>) ?? []
    const businessNodes = nodes.filter((node) => {
      const id = String(node['@id'] ?? '')
      return id.endsWith('#business') || id.endsWith('#localbusiness')
    })
    assert.equal(businessNodes.length, 1)
    assert.equal(String(businessNodes[0]['@id']).endsWith('#business'), true)
  })

  it('uses approved Organization and Person sameAs only', () => {
    const org = organizationSchema()
    assert.deepEqual(org.sameAs, organizationSameAsLinks())
    assert.equal(
      (org.sameAs as string[]).some((url) => /instagram|tiktok|yelp|maps\.google|x\.com|twitter/i.test(url)),
      false,
    )

    const business = businessSchema()
    assert.deepEqual(business.sameAs, organizationSameAsLinks())
    assert.deepEqual(business.sameAs, org.sameAs)

    const person = personSchema()
    assert.deepEqual(person.sameAs, founderSameAsLinks())
    assert.deepEqual(person.sameAs, ['https://www.linkedin.com/in/rubenruiz/'])
  })

  it('prices Offers from pricing.ts and addons only', () => {
    const offer = localLeadPlanSchema()
    const blob = json(offer)
    const allowed = [
      pricingPlan.monthlyAmount.toFixed(2),
      pricingPlan.annualAmount.toFixed(2),
      ADDONS.voice_ai.monthlyAmount.toFixed(2),
      ADDONS.chat_ai.monthlyAmount.toFixed(2),
      ppcManagement.monthlyAmount.toFixed(2),
    ]
    const priceMatches = blob.match(/"price":"(\d+\.\d{2})"/g) ?? []
    assert.ok(priceMatches.length >= 5)
    for (const match of priceMatches) {
      const amount = match.replace('"price":"', '').replace('"', '')
      assert.ok(allowed.includes(amount), `unexpected price ${amount}`)
    }
  })

  it('PPC management Service Offer uses $150/mo and unitCode MON', () => {
    const schema = ppcManagementServiceSchema()
    const offer = schema.offers as Record<string, unknown>
    assert.equal(offer.price, ppcManagement.monthlyAmount.toFixed(2))
    assert.equal(offer.priceCurrency, 'USD')
    const spec = offer.priceSpecification as Record<string, unknown>
    assert.equal(spec.unitCode, 'MON')
    assert.equal(spec.unitText, 'month')
    const blob = json(schema)
    assert.match(blob, /Ad spend is paid directly to Google/)
    assert.match(
      blob,
      new RegExp(`\\$${ppcManagement.minAdBudgetMonthly} per month minimum`),
    )
    assert.equal(blob.includes(ppcManagement.goLivePromise), false)
  })

  it('Local Citation Campaign Service Offers use $300 and $49', () => {
    const schema = localCitationCampaignServiceSchema()
    const offers = schema.offers as Array<Record<string, unknown>>
    assert.equal(schema['@type'], 'Service')
    assert.equal(offers.length, 2)
    assert.equal(offers[0]?.price, localCitationCampaign.initialAmount.toFixed(2))
    assert.equal(
      offers[1]?.price,
      localCitationCampaign.maintenanceAmount.toFixed(2),
    )
    const maintenanceSpec = offers[1]?.priceSpecification as Record<
      string,
      unknown
    >
    assert.equal(maintenanceSpec.unitCode, 'MON')
    const blob = json(schema)
    assert.match(blob, /\$300 today/)
    assert.equal(blob.includes('streetAddress'), false)
    assert.equal(blob.includes('aggregateRating'), false)
    assert.equal(blob.includes('Yanonali'), false)
  })

  it('articles author Ruben Person @id', () => {
    const article = articleSchema({
      headline: 'Test',
      description: 'Test description',
      url: 'https://www.sbmc.io/resources/test',
      datePublished: '2026-01-01',
      dateModified: '2026-01-01',
    })
    assert.deepEqual(article.author, {
      '@id': 'https://www.sbmc.io/about#ruben-ruiz',
    })
  })

  it('business schema is ProfessionalService service-area shape', () => {
    const business = businessSchema()
    const types = business['@type']
    assert.ok(Array.isArray(types))
    assert.ok(types.includes('ProfessionalService'))
    assert.ok(types.includes('LocalBusiness'))
    assert.equal('geo' in business, false)
    assert.equal('serviceArea' in business, false)
    const address = business.address as Record<string, unknown>
    assert.equal('streetAddress' in address, false)
    assert.equal(address.addressLocality, 'Santa Barbara')
  })

  it('website schema references organization', () => {
    const website = websiteSchema()
    assert.deepEqual(website.publisher, {
      '@id': 'https://www.sbmc.io/#organization',
    })
  })

  it('uses Schedule a call for ReserveAction and 24/7 hours on LocalBusiness', () => {
    const orgAction = organizationSchema().potentialAction as Record<
      string,
      unknown
    >
    const business = businessSchema()
    const businessAction = business.potentialAction as Record<string, unknown>
    assert.equal(orgAction.name, 'Schedule a call')
    assert.equal(businessAction.name, 'Schedule a call')
    const orgTarget = orgAction.target as Record<string, unknown>
    const businessTarget = businessAction.target as Record<string, unknown>
    assert.equal(orgTarget.urlTemplate, 'https://www.sbmc.io/book-a-call')
    assert.equal(businessTarget.urlTemplate, 'https://www.sbmc.io/book-a-call')

    const hours = business.openingHoursSpecification as Record<string, unknown>
    assert.equal(hours['@type'], 'OpeningHoursSpecification')
    assert.deepEqual(hours.dayOfWeek, [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ])
    assert.equal(hours.opens, '00:00')
    assert.equal(hours.closes, '23:59')

    const graph = sitewideGraph()
    const blob = json(graph)
    assert.equal(blob.includes('Book a 20-Minute Call'), false)
    assert.match(blob, /"name":"Schedule a call"/)
    assert.match(blob, /"opens":"00:00"/)
    assert.match(blob, /"closes":"23:59"/)
  })

  it('names Central Coast marketing without the overview website formula', () => {
    assert.equal(
      locationServiceName({
        slug: 'central-coast-marketing',
        city: 'Central Coast',
        pageType: 'overview',
        h1: 'Central Coast marketing',
      }),
      'Central Coast marketing',
    )
    assert.equal(
      locationServiceName({
        slug: 'santa-barbara-digital-marketing',
        city: 'Santa Barbara',
        pageType: 'overview',
        h1: 'Santa Barbara marketing agency for residents and visitors',
      }),
      'Website design and local SEO in Santa Barbara',
    )
    assert.equal(
      locationServiceName({
        slug: 'goleta-digital-marketing',
        city: 'Goleta',
        pageType: 'overview',
        h1: 'Digital Marketing in Goleta',
      }),
      'Website design and local SEO in Goleta',
    )
    assert.equal(
      locationServiceName({
        slug: 'goleta-seo',
        city: 'Goleta',
        pageType: 'seo',
        h1: 'Goleta SEO Company',
      }),
      'Goleta SEO Company',
    )
  })

  it('never doubles marketing in industry Service schema names', () => {
    const doubled = industries.filter((industry) =>
      /marketing$/i.test(industry.name),
    )
    assert.equal(doubled.length, 30)
    assert.equal(industryServiceName('HVAC Marketing'), 'HVAC Marketing')
    assert.equal(industryServiceName('Plumbing Marketing'), 'Plumbing Marketing')
    assert.equal(industryServiceName('Home Services'), 'Home Services marketing')
    assert.equal(
      dedupeMarketingServiceName('HVAC Marketing marketing'),
      'HVAC Marketing',
    )

    for (const industry of industries) {
      const name = industryServiceName(industry.name)
      const schema = serviceSchema({
        name,
        serviceType: industry.name,
        description: industry.metaDescription,
        url: `https://www.sbmc.io/industries/${industry.slug}`,
      })
      const blob = json(schema)
      assert.equal(
        /marketing marketing/i.test(blob),
        false,
        `${industry.slug}: ${String(schema.name)}`,
      )
      assert.equal(/marketing marketing/i.test(name), false, industry.slug)
    }
  })

  it('JSON-LD round-trips through JSON.parse', () => {
    for (const node of collect(sitewideGraph())) {
      if (node && typeof node === 'object' && !Array.isArray(node)) {
        const parsed = JSON.parse(JSON.stringify(node))
        assert.equal(typeof parsed, 'object')
      }
    }
  })
})
