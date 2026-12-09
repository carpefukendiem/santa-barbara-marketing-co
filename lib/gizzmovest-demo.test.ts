import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { gizzmovestAssetCandidates } from './gizzmovest-demo'

describe('gizzmovest asset paths', () => {
  it('serves the homepage from index.html', () => {
    assert.deepEqual(gizzmovestAssetCandidates('/demos/gizzmovest'), [
      '/demos-static/gizzmovest/index.html',
    ])
    assert.deepEqual(gizzmovestAssetCandidates('/demos/gizzmovest/'), [
      '/demos-static/gizzmovest/index.html',
    ])
  })

  it('maps an extensionless page to its html file', () => {
    assert.deepEqual(gizzmovestAssetCandidates('/demos/gizzmovest/about'), [
      '/demos-static/gizzmovest/about.html',
      '/demos-static/gizzmovest/about/index.html',
    ])
    assert.deepEqual(gizzmovestAssetCandidates('/demos/gizzmovest/products/'), [
      '/demos-static/gizzmovest/products.html',
      '/demos-static/gizzmovest/products/index.html',
    ])
  })

  it('maps the owner questions page like the other demo pages', () => {
    assert.deepEqual(gizzmovestAssetCandidates('/demos/gizzmovest/owner-questions'), [
      '/demos-static/gizzmovest/owner-questions.html',
      '/demos-static/gizzmovest/owner-questions/index.html',
    ])
  })

  it('keeps asset file names', () => {
    assert.deepEqual(gizzmovestAssetCandidates('/demos/gizzmovest/img/logo-full.webp'), [
      '/demos-static/gizzmovest/img/logo-full.webp',
    ])
  })

  it('ignores other demos and traversal', () => {
    assert.equal(gizzmovestAssetCandidates('/demos/qf-and-supplies'), null)
    assert.equal(gizzmovestAssetCandidates('/demos/gizzmovest/../secret'), null)
    assert.equal(gizzmovestAssetCandidates('/pricing'), null)
  })
})
