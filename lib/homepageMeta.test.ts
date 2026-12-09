import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  HOMEPAGE_DESCRIPTION,
  HOMEPAGE_TITLE,
  homepageMetadata,
} from './homepageMeta'

const FORBIDDEN = [/gohighlevel/i, /\bGHL\b/, /highlevel/i, /\u2014/, /\u2013/]

describe('homepage metadata', () => {
  it('uses the approved title as an absolute title', () => {
    assert.deepEqual(homepageMetadata.title, { absolute: HOMEPAGE_TITLE })
    assert.equal(
      HOMEPAGE_TITLE,
      'Santa Barbara Marketing Co. | SEO, Ads, Sites & AI Automation',
    )
    assert.equal(HOMEPAGE_TITLE.endsWith('| SBMC'), false)
  })

  it('describes the services in 150 to 160 characters and mirrors them on social tags', () => {
    assert.equal(homepageMetadata.description, HOMEPAGE_DESCRIPTION)
    assert.ok(HOMEPAGE_DESCRIPTION.length >= 150)
    assert.ok(HOMEPAGE_DESCRIPTION.length <= 160)
    for (const phrase of [
      'Websites',
      'local SEO',
      'Google Ads',
      'full CRM',
      'AI automation',
      'automated follow-up',
      'Santa Barbara businesses',
    ]) {
      assert.equal(HOMEPAGE_DESCRIPTION.includes(phrase), true, phrase)
    }
    assert.equal(homepageMetadata.openGraph?.title, HOMEPAGE_TITLE)
    assert.equal(
      homepageMetadata.openGraph?.description,
      HOMEPAGE_DESCRIPTION,
    )
    assert.equal(homepageMetadata.twitter?.title, HOMEPAGE_TITLE)
    assert.equal(homepageMetadata.twitter?.description, HOMEPAGE_DESCRIPTION)
    const serialized = JSON.stringify(homepageMetadata)
    for (const pattern of FORBIDDEN) {
      assert.equal(pattern.test(serialized), false, pattern.source)
    }
  })
})
