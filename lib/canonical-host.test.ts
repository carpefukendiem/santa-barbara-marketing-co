import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import sitemap from '../app/sitemap'
import { getIndustry, industries } from '../data/industries'
import { getLocation } from '../data/locations'
import { getResource } from '../data/resources'
import { extraIntentNotes, intentNotesByPath } from '../data/searchIntent'
import { getService } from '../data/services'
import { buildMetadata } from './seo'
import { SITE_URL } from './siteUrl'
import { isSearchExcludedUrl } from './search-exclusions'

const DEAD_HOST = 'santabarbaramarketingco.com'

const SELF_CANONICAL_PATHS = [
  '/montecito-digital-marketing',
  '/services/screen-printing',
  '/industries/chiropractors',
  '/resources/seo-vs-google-ads',
] as const

describe('canonical host', () => {
  it('lists only live, indexable, self-hosted sitemap URLs', () => {
    const urls = sitemap().map((entry) => entry.url)
    assert.ok(urls.includes(`${SITE_URL}/industries/chiropractors`))
    assert.ok(urls.includes(`${SITE_URL}/resources/seo-vs-google-ads`))
    assert.ok(urls.includes(`${SITE_URL}/montecito-digital-marketing`))
    assert.ok(urls.includes(`${SITE_URL}/services/screen-printing`))
    for (const url of urls) {
      assert.equal(url.includes(DEAD_HOST), false)
      assert.ok(url === SITE_URL || url.startsWith(`${SITE_URL}/`))
      assert.equal(isSearchExcludedUrl(url), false)
      const path = url.slice(SITE_URL.length) || '/'
      const meta = buildMetadata({
        title: 'Title',
        description: 'Description for the canonical host check.',
        path,
      })
      assert.equal(meta.alternates?.canonical, url)
      assert.equal(
        meta.openGraph && 'url' in meta.openGraph ? meta.openGraph.url : '',
        url,
      )
    }
  })

  it('self-canonicals the URLs Google had tied to the dead domain', () => {
    for (const path of SELF_CANONICAL_PATHS) {
      const meta = buildMetadata({
        title: 'Title',
        description: 'Description for the canonical host check.',
        path,
      })
      assert.equal(meta.alternates?.canonical, `${SITE_URL}${path}`)
      assert.equal(JSON.stringify(meta).includes(DEAD_HOST), false)
    }
  })
})

describe('head-term primaries', () => {
  it('gives each head term one title and keeps competitors off that title', () => {
    assert.equal(
      getLocation('santa-barbara-seo')?.metaTitle,
      'Santa Barbara SEO Agency | Local Search & Map Pack Growth',
    )
    assert.match(
      getLocation('santa-barbara-seo')?.h1 ?? '',
      /Santa Barbara SEO agency/,
    )
    assert.equal(
      getLocation('santa-barbara-web-design')?.metaTitle,
      'Santa Barbara Web Design | Custom Local Business Websites',
    )
    assert.match(
      getLocation('santa-barbara-web-design')?.h1 ?? '',
      /Santa Barbara web design/,
    )
    assert.equal(
      getLocation('santa-barbara-digital-marketing')?.metaTitle,
      'Santa Barbara Marketing Agency',
    )
    assert.match(
      getLocation('santa-barbara-digital-marketing')?.h1 ?? '',
      /Santa Barbara marketing agency/,
    )

    assert.equal(getService('local-seo')?.metaTitle, 'Local SEO Services for Maps Listings')
    assert.equal(/santa barbara local seo/i.test(getService('local-seo')?.h1 ?? ''), false)
    assert.equal(getService('seo')?.metaTitle, 'Organic SEO Services and Site Structure')
    assert.equal(/santa barbara seo/i.test(getService('seo')?.h1 ?? ''), false)
    assert.equal(getService('web-design')?.metaTitle, 'Website Design and Development Services')
    assert.equal(/santa barbara web design/i.test(getService('web-design')?.h1 ?? ''), false)
    assert.equal(getService('strategy')?.metaTitle, '90-Day Digital Marketing Strategy')

    const downtown = getLocation('santa-barbara-seo')
    assert.notEqual(downtown?.metaTitle, 'Downtown Santa Barbara Map Pack')

    const phones = getLocation('santa-barbara-web-design')
    assert.notEqual(phones?.metaTitle, 'Phone Sites for Santa Barbara Visitors')

    const guide = getResource('local-seo-santa-barbara')
    assert.ok(guide)
    assert.equal(/local seo in santa barbara/i.test(guide.title), false)
    assert.equal(/local seo in santa barbara/i.test(guide.metaTitle), false)
  })

  it('keeps industry pages on B2B marketing intent', () => {
    for (const industry of industries) {
      const page = getIndustry(industry.slug)
      assert.ok(page)
      assert.match(page.metaTitle, /marketing|web design/i)
      assert.match(page.h1, /marketing|web design/i)
      assert.equal(/near me/i.test(page.metaTitle), false)
    }
    assert.equal(
      getIndustry('plumbing')?.metaTitle,
      'Web Design & Marketing for Santa Barbara Plumbers',
    )
    assert.equal(
      getIndustry('dentists')?.metaTitle,
      'Marketing for Santa Barbara Dentists',
    )
  })

  it('keeps ecommerce and ads head terms on the new canonical pages', () => {
    assert.equal(
      getService('ecommerce-websites')?.metaTitle,
      'Ecommerce Website Design and Store Builds',
    )
    assert.equal(
      /santa barbara ecommerce web design/i.test(
        getService('ecommerce-websites')?.h1 ?? '',
      ),
      false,
    )
    assert.equal(
      getLocation('santa-barbara-google-ads')?.metaTitle,
      'Santa Barbara Google Ads Agency',
    )
    const urls = sitemap().map((entry) => entry.url)
    for (const path of [
      '/santa-barbara-ecommerce-web-design',
      '/santa-barbara-google-maps-seo',
      '/central-coast-google-ads',
      '/services/ai-search-optimization',
      '/santa-ynez-valley-seo',
      '/carpinteria-web-design',
      '/lompoc-web-design',
      '/san-luis-obispo-web-design',
      '/san-luis-obispo-digital-marketing',
      '/work/gizzmovest',
      '/walk-in-websites',
    ]) {
      assert.ok(urls.includes(`${SITE_URL}${path}`), path)
    }
  })

  it('points exact-phrase anchors at the primary URL only', () => {
    const expected: Record<string, string> = {
      'santa barbara local seo': '/santa-barbara-seo',
      'santa barbara seo': '/santa-barbara-seo',
      'santa barbara seo company': '/santa-barbara-seo',
      'santa barbara seo agency': '/santa-barbara-seo',
      'santa barbara web design': '/santa-barbara-web-design',
      'web design in santa barbara': '/santa-barbara-web-design',
      'santa barbara marketing agency': '/santa-barbara-digital-marketing',
      'santa barbara ecommerce web design': '/santa-barbara-ecommerce-web-design',
      'santa barbara google maps seo': '/santa-barbara-google-maps-seo',
    }
    for (const notes of [
      ...Object.values(intentNotesByPath),
      ...Object.values(extraIntentNotes),
    ]) {
      for (const note of notes) {
        for (const link of note.links) {
          const target = expected[link.anchor.toLowerCase()]
          if (target) assert.equal(link.href, target)
          assert.equal(link.anchor.includes('\u2014'), false)
          assert.equal(note.lead.includes('\u2014'), false)
        }
      }
    }
  })
})
