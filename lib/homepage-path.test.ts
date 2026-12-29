import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { isHomepagePath } from './homepagePath'

const ROOT = process.cwd()

describe('homepage path detection', () => {
  it('treats /, /hp, and every /hp/* variant as the homepage', () => {
    assert.equal(isHomepagePath('/'), true)
    assert.equal(isHomepagePath('/hp'), true)
    assert.equal(isHomepagePath('/hp/a'), true)
    assert.equal(isHomepagePath('/hp/b'), true)
    assert.equal(isHomepagePath('/hp/c'), true)
    assert.equal(isHomepagePath('/services/ai-chat'), false)
    assert.equal(isHomepagePath('/pricing'), false)
    assert.equal(isHomepagePath('/hp-extra'), false)
    assert.equal(isHomepagePath(null), false)
  })

  it('uses the shared homepage helper in the header during render', () => {
    const header = readFileSync(join(ROOT, 'components/layout/Header.tsx'), 'utf8')
    assert.match(header, /isHomepagePath\(pathname\)/)
    assert.match(header, /const solidNavy = !isHome/)
    assert.equal(header.includes("pathname === '/'"), false)
    assert.match(header, /isHomepagePath/)
  })

  it('keeps the header phone on one line only on non-home routes', () => {
    const css = readFileSync(join(ROOT, 'app/globals.css'), 'utf8')
    assert.match(
      css,
      /header\.site-header\[data-solid-navy\] \.header-phone \{\n  white-space: nowrap;\n\}/,
    )
    assert.equal(css.includes('header.site-header .header-phone {\n  white-space: nowrap;'), false)
  })

  it('keeps homepage chrome markup free of inner-page tap classes', () => {
    const footer = readFileSync(join(ROOT, 'components/layout/Footer.tsx'), 'utf8')
    const strip = readFileSync(join(ROOT, 'components/sections/PastClientsStrip.tsx'), 'utf8')
    const nap = readFileSync(join(ROOT, 'components/layout/NapBlock.tsx'), 'utf8')
    const accordion = readFileSync(join(ROOT, 'components/ui/Accordion.tsx'), 'utf8')
    const css = readFileSync(join(ROOT, 'app/globals.css'), 'utf8')
    assert.equal(footer.includes('tap-link'), false)
    assert.equal(strip.includes('tap-link'), false)
    assert.equal(nap.includes('tap-link'), false)
    assert.equal(accordion.includes('faq-toggle'), false)
    assert.equal(accordion.includes('faq-row'), false)
    assert.match(css, /body:has\(header\.site-header\[data-solid-navy\]\) footer ul a/)
    assert.match(
      css,
      /body:has\(header\.site-header\[data-solid-navy\]\) aside\[aria-label="Businesses we've worked with"\] a/,
    )
  })
})
