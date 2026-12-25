import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import {
  INBODY_BATCH1,
  industryBodyVisuals,
  locationBodyVisuals,
} from '@/data/inbodyVisuals'
import { getIndustry } from '@/data/industries'
import { getLocation } from '@/data/locations'

const ROOT = process.cwd()

const EXPECTED = [
  ['/santa-barbara-seo', 'sb-seo-mid.webp', 'sb-seo-lower.webp'],
  ['/santa-barbara-web-design', 'sb-web-mid.webp', 'sb-web-lower.webp'],
  ['/santa-barbara-digital-marketing', 'sb-dm-mid.webp', 'sb-dm-lower.webp'],
  ['/santa-barbara-google-ads', 'sb-ads-mid.webp', 'sb-ads-lower.webp'],
  ['/goleta-seo', 'goleta-seo-mid.webp', 'goleta-seo-lower.webp'],
  ['/central-coast-marketing', 'cc-mkt-mid.webp', 'cc-mkt-lower.webp'],
  ['/industries/restaurants-hospitality', 'rest-mid.webp', 'rest-lower.webp'],
  ['/industries/dentists', 'dent-mid.webp', 'dent-lower.webp'],
  ['/industries/med-spas', 'medspa-mid.webp', 'medspa-lower.webp'],
  ['/industries/lawyers', 'law-mid.webp', 'law-lower.webp'],
] as const

const FORBIDDEN = [
  /Ranking SB/i,
  /self-serve/i,
  /GoHighLevel/i,
  /\bGHL\b/,
  /HighLevel/i,
  /805 System/,
  /\$99\/mo/,
  /\u2014/,
]

const TOUCHED_FILES = [
  'data/inbodyVisuals.ts',
  'components/ui/EditorialFigure.tsx',
  'components/ui/editorial-figure.module.css',
  'components/sections/LocationPageContent.tsx',
  'components/sections/IndustryPageContent.tsx',
]

describe('in-body editorial visuals batch 1', () => {
  it('ships 20 unique 1200x800 files on disk', () => {
    assert.equal(INBODY_BATCH1.length, 10)
    assert.equal(EXPECTED.length, 10)

    const files = new Set<string>()
    for (const [path, mid, lower] of EXPECTED) {
      const page = INBODY_BATCH1.find((entry) => entry.path === path)
      assert.ok(page, path)
      assert.equal(page.mid.src, `/images/inbody/${mid}`, path)
      assert.equal(page.lower.src, `/images/inbody/${lower}`, path)
      assert.equal(page.mid.width, 1200)
      assert.equal(page.mid.height, 800)
      assert.equal(page.lower.width, 1200)
      assert.equal(page.lower.height, 800)
      assert.ok(page.mid.alt.length > 24, mid)
      assert.ok(page.lower.alt.length > 24, lower)
      assert.equal(existsSync(join(ROOT, 'public/images/inbody', mid)), true, mid)
      assert.equal(existsSync(join(ROOT, 'public/images/inbody', lower)), true, lower)
      files.add(mid)
      files.add(lower)
    }

    assert.equal(files.size, 20)
  })

  it('wires each pair to its exact route through the shared lookup', () => {
    for (const [path] of EXPECTED) {
      const page = INBODY_BATCH1.find((entry) => entry.path === path)
      assert.ok(page, path)

      if (page.kind === 'location') {
        assert.ok(getLocation(page.slug), page.slug)
        const visuals = locationBodyVisuals(page.slug)
        assert.equal(visuals?.mid?.src, page.mid.src)
        assert.equal(visuals?.lower?.src, page.lower.src)
      } else {
        assert.ok(getIndustry(page.slug), page.slug)
        const visuals = industryBodyVisuals(page.slug)
        assert.equal(visuals?.mid?.src, page.mid.src)
        assert.equal(visuals?.lower?.src, page.lower.src)
      }
    }

    assert.equal(locationBodyVisuals('santa-barbara-social-media'), undefined)
    assert.equal(industryBodyVisuals('hotels-lodging'), undefined)

    const locationContent = readFileSync(
      join(ROOT, 'components/sections/LocationPageContent.tsx'),
      'utf8',
    )
    assert.match(locationContent, /locationBodyVisuals/)
    assert.match(locationContent, /BodyVisualSection/)
    assert.match(locationContent, /bodyVisuals\?\.mid/)
    assert.match(locationContent, /bodyVisuals\?\.lower/)

    const industryContent = readFileSync(
      join(ROOT, 'components/sections/IndustryPageContent.tsx'),
      'utf8',
    )
    assert.match(industryContent, /industryBodyVisuals/)
    assert.match(industryContent, /BodyVisualSection/)
    assert.match(industryContent, /bodyVisuals\?\.mid/)
    assert.match(industryContent, /bodyVisuals\?\.lower/)

    const figure = readFileSync(
      join(ROOT, 'components/ui/EditorialFigure.tsx'),
      'utf8',
    )
    assert.match(figure, /width=\{1200\}/)
    assert.match(figure, /height=\{800\}/)
    assert.match(figure, /loading="lazy"/)
    assert.match(figure, /Reveal/)
  })

  it('does not introduce forbidden terms or em dashes in touched files', () => {
    for (const relative of TOUCHED_FILES) {
      const text = readFileSync(join(ROOT, relative), 'utf8')
      for (const pattern of FORBIDDEN) {
        assert.equal(
          pattern.test(text),
          false,
          `${relative} matched ${pattern}`,
        )
      }
    }

    for (const page of INBODY_BATCH1) {
      const text = `${page.mid.src}\n${page.mid.alt}\n${page.mid.caption ?? ''}\n${page.lower.src}\n${page.lower.alt}\n${page.lower.caption ?? ''}`
      for (const pattern of FORBIDDEN) {
        assert.equal(
          pattern.test(text),
          false,
          `${page.path} matched ${pattern}`,
        )
      }
    }
  })

  it('leaves the homepage file untouched by this batch', () => {
    const homepage = readFileSync(join(ROOT, 'app/page.tsx'), 'utf8')
    assert.equal(homepage.includes('inbodyVisuals'), false)
    assert.equal(homepage.includes('/images/inbody/'), false)
    assert.equal(homepage.includes('EditorialFigure'), false)
  })
})
