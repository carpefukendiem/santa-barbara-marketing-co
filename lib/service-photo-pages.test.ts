import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { heroes } from '@/data/images'

const ROOT = process.cwd()

function read(relative: string) {
  return readFileSync(join(ROOT, relative), 'utf8')
}

describe('local seo and ai search photo pages', () => {
  it('ships the local-seo and ai-search photo files', () => {
    for (const file of [
      'local-seo/hero.webp',
      'local-seo/body-1.webp',
      'local-seo/body-2.webp',
      'local-seo/body-3.webp',
      'ai-search-optimization/hero.webp',
      'ai-search-optimization/body-1.webp',
      'ai-search-optimization/body-2.webp',
      'ai-search-optimization/body-3.webp',
    ]) {
      assert.equal(
        existsSync(join(ROOT, 'public/images/site-audit', file)),
        true,
        file,
      )
    }
  })

  it('uses the slot alt text and Wikimedia credits', () => {
    const localPhotos = read('components/local-seo/LocalSeoPhotos.tsx')
    const aiPhotos = read('components/ai-search/AiSearchPhotos.tsx')
    const credit = read('components/photos/PhotoCredit.tsx')
    const flagship = read('components/local-seo/LocalSeoFlagshipPage.tsx')
    const aiPage = read('app/services/ai-search-optimization/page.tsx')

    assert.match(
      localPhotos,
      /State Street in downtown Santa Barbara, lined with palm trees, pedestrians, and storefronts on a sunny day\./,
    )
    assert.match(
      localPhotos,
      /Three people talking in a woodworking shop, with a cutting machine and sawdust-covered wooden panels in the foreground\./,
    )
    assert.match(
      localPhotos,
      /A staff member in light blue scrubs talking with a smiling customer at a reception counter while holding a tablet with its back to the camera\./,
    )
    assert.match(
      localPhotos,
      /Red and green apples in wooden baskets at a farmers market stand\./,
    )
    assert.match(localPhotos, /Thomas Camargo/)
    assert.match(localPhotos, /CC BY 3.0/)
    assert.match(
      localPhotos,
      /https:\/\/creativecommons.org\/licenses\/by\/3.0\//,
    )
    assert.match(
      localPhotos,
      /https:\/\/commons.wikimedia.org\/wiki\/File:State_Street,_Santa_Barbara_-_panoramio_\(1\).jpg/,
    )

    assert.equal(
      heroes.aiSearchOptimization.src,
      '/images/site-audit/ai-search-optimization/hero.webp',
    )
    assert.equal(
      heroes.aiSearchOptimization.alt,
      'A smiling shop owner in an apron standing in the open blue doorway of her shop.',
    )
    assert.match(
      aiPhotos,
      /A smiling shop owner typing on a laptop behind a wooden counter, with jars of bulk goods around her\./,
    )
    assert.match(
      aiPhotos,
      /Palm trees and pedestrians along State Street in Santa Barbara, with shops and a blue awning on the right\./,
    )
    assert.match(
      aiPhotos,
      /A man in a green jacket looking at his phone while standing in front of a blue truck\./,
    )
    assert.match(aiPhotos, /feverblue/)
    assert.match(aiPhotos, /CC BY-SA 2.0/)
    assert.match(
      aiPhotos,
      /https:\/\/creativecommons.org\/licenses\/by-sa\/2.0\//,
    )
    assert.match(
      aiPhotos,
      /https:\/\/commons.wikimedia.org\/wiki\/File:State_Street,_Santa_Barbara,_CA.jpg/,
    )
    assert.match(credit, /via\{' '\}/)
    assert.match(credit, /Wikimedia Commons/)
    assert.match(credit, /text-\[14px\]/)

    assert.match(flagship, /LocalSeoHeroPhoto/)
    assert.match(flagship, /localSeoPhotos.body1/)
    assert.match(flagship, /localSeoPhotos.body2/)
    assert.match(flagship, /localSeoPhotos.body3/)
    assert.match(aiPage, /AiSearchHero/)
    assert.match(aiPage, /aiSearchBodyPhotos.body1/)
    assert.match(aiPage, /aiSearchBodyPhotos.body2/)
    assert.match(aiPage, /aiSearchBodyPhotos.body3/)
    assert.match(aiPage, /AiSearchBodyTwoCredit/)
  })

  it('keeps prices off the AI search page and leaves local-seo pricing', () => {
    const aiPage = read('app/services/ai-search-optimization/page.tsx')
    const aiPhotos = read('components/ai-search/AiSearchPhotos.tsx')
    const flagship = read('components/local-seo/LocalSeoFlagshipPage.tsx')
    assert.equal(/\$\d/.test(`${aiPage}\n${aiPhotos}`), false)
    assert.equal(/illustrative/i.test(`${aiPage}\n${aiPhotos}`), false)
    assert.match(flagship, /pricingPlan\.monthlyAmount/)
    assert.match(flagship, /Transparent pricing/)
  })

  it('hides the sticky bar on the AI photo pages and records ai-chat licenses', () => {
    const sticky = read('components/layout/StickyMobileCta.tsx')
    const log = read('docs/photo-packs/photo-log.csv')
    assert.match(sticky, /'\/services\/ai-chat'/)
    assert.match(sticky, /'\/services\/ai-search-optimization'/)
    assert.match(sticky, /'\/services\/local-seo'/)
    assert.match(sticky, /data-sticky-hero/)
    const scheduleCallOnly = sticky.slice(sticky.indexOf('const scheduleCallOnly'))
    assert.equal(scheduleCallOnly.includes("pathname === '/services/local-seo'"), false)
    const header = read('components/layout/Header.tsx')
    assert.match(header, /pathname === '\/services\/ai-chat'/)
    assert.match(header, /pathname === '\/services\/ai-search-optimization'/)
    assert.match(header, /text-\[14px\]/)
    const css = read('app/globals.css')
    assert.match(
      css,
      /header\.site-header\[data-solid-navy\]\[data-scrolled\] \.header-logo \{\n  display: flex;\n  align-items: center;\n  min-height: 44px;\n\}/,
    )
    assert.match(sticky, /IntersectionObserver/)
    assert.match(sticky, /prefers-reduced-motion/)
    assert.equal(sticky.includes('data-local-seo-hero'), false)
    for (const file of [
      'ai-chat/hero.webp',
      'ai-chat/body-1.webp',
      'ai-chat/body-2.webp',
      'ai-chat/body-3.webp',
    ]) {
      const row = log.split('\n').find((line) => line.startsWith(`${file},`))
      assert.ok(row, file)
      assert.match(row, /,n$/)
    }
  })
})
