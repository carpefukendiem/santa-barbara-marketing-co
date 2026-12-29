import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'

const ROOT = process.cwd()

function read(relative: string) {
  return readFileSync(join(ROOT, relative), 'utf8')
}

describe('batch 3 money-page photos', () => {
  it('places one hero photo and the slot body photos on each page', () => {
    const services = read('components/sections/ServicePageContent.tsx')
    const citation = read('components/a-la-carte/LocalCitationCampaignPage.tsx')
    const photos = read('components/site-audit/Batch3Photos.tsx')

    assert.match(services, /MoneyPhotoHero/)
    assert.match(services, /ecommerceBody1/)
    assert.match(services, /ecommerceBody2/)
    assert.match(services, /ecommerceBody3/)
    assert.match(services, /gbpBody1/)
    assert.match(services, /gbpBody2/)
    assert.match(services, /gbpBody3/)
    assert.match(citation, /citationHero/)
    assert.match(citation, /citationBody1/)
    assert.match(citation, /citationBody2/)
    assert.match(citation, /citationBody3/)
    assert.match(citation, /data-sticky-hero/)
    assert.equal(citation.includes('CitationProofReport'), false)
    assert.equal(citation.includes('ALaCarteVisualShowcase'), false)
    assert.match(citation, /\$300/)
    assert.match(citation, /\$49/)

    assert.match(photos, /Davide D'Amico/)
    assert.match(photos, /Ligocsicnarf89/)
    assert.match(photos, /CC BY-SA 2.0/)
    assert.match(photos, /CC BY 4.0/)
    assert.match(
      photos,
      /A potter in a gray apron shaping clay on a pottery wheel/,
    )
  })

  it('reuses the sticky CTA and shows it only after the hero leaves', () => {
    const sticky = read('components/layout/StickyMobileCta.tsx')
    assert.match(sticky, /\/services\/ecommerce-websites/)
    assert.match(sticky, /\/services\/google-business-profile/)
    assert.match(sticky, /\/services\/local-citation-campaign/)
    assert.match(sticky, /data-sticky-hero/)
    assert.match(sticky, /'\/services\/local-seo'/)
    assert.equal(sticky.includes("'/services/local-citation-campaign',\n  '/services/google-ads'"), false)
  })

  it('keeps the #104 solid navy header and enlarges inner-page targets', () => {
    const header = read('components/layout/Header.tsx')
    const globals = read('app/globals.css')
    assert.match(header, /const solidNavy = !isHome/)
    assert.match(header, /\/services\/ecommerce-websites/)
    assert.match(header, /text-\[14px\]/)
    assert.match(
      globals,
      /header\.site-header\[data-solid-navy\] \.nav-link,\nheader\.site-header\[data-solid-navy\] \.header-phone \{\n  min-width: 44px;\n  min-height: 44px;/,
    )
  })

  it('keeps the carpenter crop and the enlarged citation and resource targets', () => {
    const css = read('components/site-audit/batch3-photos.module.css')
    const citation = read('components/a-la-carte/citation-page.module.css')
    const services = read('components/sections/ServicePageContent.tsx')
    assert.match(css, /\.gbpBody2 \{\n  aspect-ratio: 4 \/ 5;\n\}/)
    assert.match(css, /\.gbpBody2Image \{\n  object-position: 50% 50%;\n\}/)
    assert.match(citation, /\.contact a \{[\s\S]*min-height: 44px;/)
    assert.match(services, /min-h-\[44px\]/)
    assert.match(services, /What this work is actually for/)
  })
})
