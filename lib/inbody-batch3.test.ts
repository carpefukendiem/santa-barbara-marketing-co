import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import sharp from 'sharp'
import {
  INBODY_BATCH1,
  INBODY_BATCH2,
  INBODY_BATCH3,
  inbodyVisualsForPath,
  industryBodyVisuals,
  locationBodyVisuals,
  serviceBodyVisuals,
} from '@/data/inbodyVisuals'
import { getALaCarteService } from '@/data/a-la-carte-services'
import { getIndustry } from '@/data/industries'
import { getLocation } from '@/data/locations'
import { getService } from '@/data/services'

const ROOT = process.cwd()

const EXPECTED = [
  ['/services/local-seo', 'lseo-mid.webp', 'lseo-lower.webp'],
  ['/services/web-design', 'wdes-mid.webp', 'wdes-lower.webp'],
  ['/services/google-ads', 'gads-mid.webp', 'gads-lower.webp'],
  ['/industries/chiropractors', 'chiro-mid.webp', 'chiro-lower.webp'],
  ['/industries/accountants-tax-preparers', 'acct-mid.webp', 'acct-lower.webp'],
  ['/ventura-digital-marketing', 'vent-dm-mid.webp', 'vent-dm-lower.webp'],
  ['/ventura-seo', 'vent-seo-mid.webp', 'vent-seo-lower.webp'],
  ['/ojai-digital-marketing', 'ojai-dm-mid.webp', 'ojai-dm-lower.webp'],
  ['/paso-robles-digital-marketing', 'paso-dm-mid.webp', 'paso-dm-lower.webp'],
  ['/solvang-digital-marketing', 'solv-dm-mid.webp', 'solv-dm-lower.webp'],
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
  'components/sections/LocationPageContent.tsx',
  'components/sections/IndustryPageContent.tsx',
  'components/sections/ServicePageContent.tsx',
  'components/a-la-carte/AlaCarteServicePage.tsx',
]

describe('in-body editorial visuals batch 3', () => {
  it('ships 20 unique 1200x800 files on disk', async () => {
    assert.equal(INBODY_BATCH3.length, 10)
    assert.equal(EXPECTED.length, 10)

    const files = new Set<string>()
    for (const [path, mid, lower] of EXPECTED) {
      const page = INBODY_BATCH3.find((entry) => entry.path === path)
      assert.ok(page, path)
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

    const priorFiles = new Set(
      [...INBODY_BATCH1, ...INBODY_BATCH2].flatMap((page) => [
        page.mid.src,
        page.lower.src,
      ]),
    )
    for (const file of files) {
      assert.equal(priorFiles.has(`/images/inbody/${file}`), false, file)
    }
  })

  it('wires each pair to its exact route through the shared lookup', () => {
    for (const [path] of EXPECTED) {
      const page = INBODY_BATCH3.find((entry) => entry.path === path)
      assert.ok(page, path)

      const visuals = inbodyVisualsForPath(path)
      assert.equal(visuals?.mid?.src, page.mid.src)
      assert.equal(visuals?.lower?.src, page.lower.src)
      assert.equal(visuals?.mid?.alt, page.mid.alt)
      assert.equal(visuals?.lower?.alt, page.lower.alt)

      switch (page.kind) {
        case 'location': {
          assert.ok(getLocation(page.slug), page.slug)
          const locationVisuals = locationBodyVisuals(page.slug)
          assert.equal(locationVisuals?.mid?.src, page.mid.src)
          assert.equal(locationVisuals?.lower?.src, page.lower.src)
          break
        }
        case 'industry': {
          assert.ok(getIndustry(page.slug), page.slug)
          const industryVisuals = industryBodyVisuals(page.slug)
          assert.equal(industryVisuals?.mid?.src, page.mid.src)
          assert.equal(industryVisuals?.lower?.src, page.lower.src)
          break
        }
        case 'service': {
          assert.ok(getService(page.slug), page.slug)
          if (page.slug === 'google-ads') {
            assert.ok(getALaCarteService(page.slug), page.slug)
          }
          const serviceVisuals = serviceBodyVisuals(page.slug)
          assert.equal(serviceVisuals?.mid?.src, page.mid.src)
          assert.equal(serviceVisuals?.lower?.src, page.lower.src)
          break
        }
        default: {
          const exhaustive: never = page.kind
          throw new Error(`Unhandled in-body kind: ${exhaustive}`)
        }
      }
    }

    assert.equal(serviceBodyVisuals('google-business-profile'), undefined)
    assert.equal(locationBodyVisuals('ventura-web-design'), undefined)
    assert.equal(industryBodyVisuals('wineries'), undefined)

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

    const serviceContent = readFileSync(
      join(ROOT, 'components/sections/ServicePageContent.tsx'),
      'utf8',
    )
    assert.match(serviceContent, /serviceBodyVisuals/)
    assert.match(serviceContent, /BodyVisualSection/)
    assert.match(serviceContent, /bodyVisuals\?\.mid/)
    assert.match(serviceContent, /bodyVisuals\?\.lower/)

    const alaCarteContent = readFileSync(
      join(ROOT, 'components/a-la-carte/AlaCarteServicePage.tsx'),
      'utf8',
    )
    assert.match(alaCarteContent, /serviceBodyVisuals/)
    assert.match(alaCarteContent, /BodyVisualSection/)
    assert.match(alaCarteContent, /bodyVisuals\?\.mid/)
    assert.match(alaCarteContent, /bodyVisuals\?\.lower/)

    const googleAdsRoute = readFileSync(
      join(ROOT, 'app/services/google-ads/page.tsx'),
      'utf8',
    )
    assert.match(googleAdsRoute, /AlaCarteServicePage/)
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

    for (const page of INBODY_BATCH3) {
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
    assert.equal(homepage.includes('lseo-mid.webp'), false)
    assert.equal(homepage.includes('solv-dm-lower.webp'), false)
  })
})
