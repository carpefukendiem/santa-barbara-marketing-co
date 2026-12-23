import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { homepageVariants } from '../data/homepage-variants'

const REQUIRED_STACK_NAMES = [
  'SEO',
  'Local SEO',
  'AI SEO',
  'Schema Markup',
  'AI Voice',
  'AI Chat',
  'Google Analytics (GA4)',
  'Google Search Console (GSC)',
  'Conversion tracking',
] as const

const FORBIDDEN = [
  /ranking sb/i,
  /self-serve/i,
  /gohighlevel/i,
  /\bGHL\b/,
  /highlevel/i,
  /805 System/,
  /\u2014/,
  /\u2013/,
]

describe('homepage technical stack copy', () => {
  for (const variant of ['a', 'b'] as const) {
    it(`variant ${variant} lists the full done-for-you stack`, () => {
      const copy = homepageVariants[variant]
      const names = copy.trim.stackGroups.flatMap((group) =>
        group.items.map((item) => item.name),
      )
      assert.deepEqual(names, [...REQUIRED_STACK_NAMES])
      assert.equal(copy.trim.stackGroups.length, 3)
      const serialized = JSON.stringify(copy)
      for (const pattern of FORBIDDEN) {
        assert.equal(pattern.test(serialized), false, pattern.source)
      }
    })
  }
})
