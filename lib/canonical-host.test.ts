import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import sitemap from '../app/sitemap'
import { getLocation } from '../data/locations'
import { getResource } from '../data/resources'
import { intentNotesByPath } from '../data/searchIntent'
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
    assert.equal(getService('local-seo')?.metaTitle, 'Santa Barbara Local SEO')
    assert.match(getService('local-seo')?.h1 ?? '', /Santa Barbara local SEO/)
    assert.equal(getService('seo')?.metaTitle, 'Santa Barbara SEO Company')
    assert.match(getService('seo')?.h1 ?? '', /Santa Barbara SEO/)
    assert.equal(getService('web-design')?.metaTitle, 'Web Design Santa Barbara')
    assert.match(getService('web-design')?.h1 ?? '', /Web design in Santa Barbara/)
    assert.equal(
      getLocation('santa-barbara-digital-marketing')?.metaTitle,
      'Santa Barbara Marketing Agency',
    )
    assert.match(
      getLocation('santa-barbara-digital-marketing')?.h1 ?? '',
      /Santa Barbara marketing agency/,
    )

    const downtown = getLocation('santa-barbara-seo')
    assert.notEqual(downtown?.metaTitle, 'Santa Barbara SEO Company')
    assert.equal(/santa barbara seo company/i.test(downtown?.h1 ?? ''), false)

    const phones = getLocation('santa-barbara-web-design')
    assert.notEqual(phones?.metaTitle, 'Santa Barbara Web Design')
    assert.equal(/santa barbara web design/i.test(phones?.h1 ?? ''), false)

    const guide = getResource('local-seo-santa-barbara')
    assert.ok(guide)
    assert.equal(/local seo in santa barbara/i.test(guide.title), false)
    assert.equal(/local seo in santa barbara/i.test(guide.metaTitle), false)
  })

  it('points exact-phrase anchors at the primary URL only', () => {
    const expected: Record<string, string> = {
      'santa barbara local seo': '/services/local-seo',
      'santa barbara seo': '/services/seo',
      'santa barbara seo company': '/services/seo',
      'web design in santa barbara': '/services/web-design',
      'santa barbara marketing agency': '/santa-barbara-digital-marketing',
    }
    for (const notes of Object.values(intentNotesByPath)) {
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
