import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import sharp from 'sharp'
import {
  INBODY_BATCH1,
  INBODY_BATCH2,
  industryBodyVisuals,
} from '@/data/inbodyVisuals'
import { getIndustry } from '@/data/industries'

const ROOT = process.cwd()

const EXPECTED = [
  ['/industries/plumbing', 'plumb-mid.webp', 'plumb-lower.webp'],
  ['/industries/hvac', 'hvac-mid.webp', 'hvac-lower.webp'],
  ['/industries/roofing', 'roof-mid.webp', 'roof-lower.webp'],
  ['/industries/contractors', 'contr-mid.webp', 'contr-lower.webp'],
  ['/industries/electricians', 'elec-mid.webp', 'elec-lower.webp'],
  ['/industries/auto-repair', 'auto-mid.webp', 'auto-lower.webp'],
  ['/industries/collision-repair', 'coll-mid.webp', 'coll-lower.webp'],
  ['/industries/real-estate', 're-mid.webp', 're-lower.webp'],
  ['/industries/hotels-lodging', 'hotel-mid.webp', 'hotel-lower.webp'],
  ['/industries/wedding-event-venues', 'wed-mid.webp', 'wed-lower.webp'],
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
  'components/sections/IndustryPageContent.tsx',
]

describe('in-body editorial visuals batch 2', () => {
  it('ships 20 unique 1200x800 files on disk', async () => {
    assert.equal(INBODY_BATCH2.length, 10)
    assert.equal(EXPECTED.length, 10)

    const files = new Set<string>()
    for (const [path, mid, lower] of EXPECTED) {
      const page = INBODY_BATCH2.find((entry) => entry.path === path)
      assert.ok(page, path)
      assert.equal(page.kind, 'industry', path)
      assert.equal(page.mid.src, `/images/inbody/${mid}`, path)
      assert.equal(page.lower.src, `/images/inbody/${lower}`, path)
      assert.equal(page.mid.width, 1200)
      assert.equal(page.mid.height, 800)
      assert.equal(page.lower.width, 1200)
      assert.equal(page.lower.height, 800)
      assert.ok(page.mid.alt.length > 24, mid)
      assert.ok(page.lower.alt.length > 24, lower)
      assert.ok((page.mid.caption ?? '').length > 12, mid)
      assert.ok((page.lower.caption ?? '').length > 12, lower)
      assert.equal(existsSync(join(ROOT, 'public/images/inbody', mid)), true, mid)
      assert.equal(existsSync(join(ROOT, 'public/images/inbody', lower)), true, lower)

      const midMeta = await sharp(join(ROOT, 'public/images/inbody', mid)).metadata()
      const lowerMeta = await sharp(join(ROOT, 'public/images/inbody', lower)).metadata()
      assert.equal(midMeta.format, 'webp', mid)
      assert.equal(lowerMeta.format, 'webp', lower)
      assert.equal(midMeta.width, 1200, mid)
      assert.equal(midMeta.height, 800, mid)
      assert.equal(lowerMeta.width, 1200, lower)
      assert.equal(lowerMeta.height, 800, lower)

      files.add(mid)
      files.add(lower)
    }

    assert.equal(files.size, 20)

    const batch1Files = new Set(
      INBODY_BATCH1.flatMap((page) => [page.mid.src, page.lower.src]),
    )
    for (const file of files) {
      assert.equal(batch1Files.has(`/images/inbody/${file}`), false, file)
    }
  })

  it('wires each pair to its exact route through the shared lookup', () => {
    for (const [path] of EXPECTED) {
      const page = INBODY_BATCH2.find((entry) => entry.path === path)
      assert.ok(page, path)
      assert.ok(getIndustry(page.slug), page.slug)
      const visuals = industryBodyVisuals(page.slug)
      assert.equal(visuals?.mid?.src, page.mid.src)
      assert.equal(visuals?.lower?.src, page.lower.src)
      assert.equal(visuals?.mid?.alt, page.mid.alt)
      assert.equal(visuals?.lower?.alt, page.lower.alt)
    }

    assert.equal(industryBodyVisuals('wineries'), undefined)
    assert.equal(industryBodyVisuals('home-services'), undefined)

    const industryContent = readFileSync(
      join(ROOT, 'components/sections/IndustryPageContent.tsx'),
      'utf8',
    )
    assert.match(industryContent, /industryBodyVisuals/)
    assert.match(industryContent, /BodyVisualSection/)
    assert.match(industryContent, /bodyVisuals\?\.mid/)
    assert.match(industryContent, /bodyVisuals\?\.lower/)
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

    for (const page of INBODY_BATCH2) {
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
    assert.equal(homepage.includes('plumb-mid.webp'), false)
    assert.equal(homepage.includes('wed-lower.webp'), false)
  })
})
