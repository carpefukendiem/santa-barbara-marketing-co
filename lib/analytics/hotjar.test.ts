import assert from 'node:assert/strict'
import { afterEach, describe, it } from 'node:test'
import { hotjarBootstrapScript, hotjarSiteId } from './hotjar'

const ORIGINAL = process.env.NEXT_PUBLIC_HOTJAR_ID

afterEach(() => {
  if (ORIGINAL === undefined) delete process.env.NEXT_PUBLIC_HOTJAR_ID
  else process.env.NEXT_PUBLIC_HOTJAR_ID = ORIGINAL
})

describe('hotjarSiteId', () => {
  it('loads only a numeric site id and never invents one', () => {
    delete process.env.NEXT_PUBLIC_HOTJAR_ID
    assert.equal(hotjarSiteId(), null)
    process.env.NEXT_PUBLIC_HOTJAR_ID = 'abc'
    assert.equal(hotjarSiteId(), null)
    process.env.NEXT_PUBLIC_HOTJAR_ID = '123'
    assert.equal(hotjarSiteId(), null)
    process.env.NEXT_PUBLIC_HOTJAR_ID = ' 758186 '
    assert.equal(hotjarSiteId(), '758186')
  })

  it('rejects a non-numeric id in the bootstrap snippet', () => {
    assert.throws(() => hotjarBootstrapScript('not-an-id'))
    assert.match(hotjarBootstrapScript('123456'), /hjid:123456/)
  })
})
