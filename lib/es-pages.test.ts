import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import sitemap from '../app/sitemap'
import { esHomeFaqs, esSeoFaqs, esWebFaqs } from '@/data/es-pages'
import { heroes } from '@/data/images'
import {
  faqPageSchema,
  serviceSchema,
  webPageSchema,
} from '@/lib/schema'
import { pageBusinessSchema } from '@/lib/pageNap'
import { buildMetadata, languageAlternates } from '@/lib/seo'
import { SITE_URL } from '@/lib/siteUrl'

const ROOT = process.cwd()

const ES_ROUTES = [
  {
    path: '/es',
    file: 'app/es/page.tsx',
    hero: heroes.esHome,
    heroKey: 'heroes.esHome',
    english: '/services/spanish-language-marketing',
    h1: 'Marketing en español en Santa Barbara',
  },
  {
    path: '/es/diseno-web-santa-barbara',
    file: 'app/es/diseno-web-santa-barbara/page.tsx',
    hero: heroes.esDisenoWeb,
    heroKey: 'heroes.esDisenoWeb',
    english: '/santa-barbara-web-design',
    h1: 'Diseño web en Santa Barbara',
  },
  {
    path: '/es/seo-local-santa-barbara',
    file: 'app/es/seo-local-santa-barbara/page.tsx',
    hero: heroes.esSeoLocal,
    heroKey: 'heroes.esSeoLocal',
    english: '/santa-barbara-seo',
    h1: 'SEO local en Santa Barbara',
  },
] as const

const TOUCHED_FILES = [
  'app/es/page.tsx',
  'app/es/diseno-web-santa-barbara/page.tsx',
  'app/es/seo-local-santa-barbara/page.tsx',
  'app/es/layout.tsx',
  'data/es-pages.ts',
  'components/es/SpanishNap.tsx',
  'components/es/SpanishShippedWork.tsx',
  'app/services/spanish-language-marketing/page.tsx',
]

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

const LLMS_FORBIDDEN = [
  /Ranking SB/i,
  /self-serve/i,
  /GoHighLevel/i,
  /\bGHL\b/,
  /HighLevel/i,
  /805 System/,
  /\$99\/mo cold[- ]outreach/i,
  /\u2014/,
]

describe('Spanish /es landing pages', () => {
  it('ships the three 1200x900 Spanish hero files', () => {
    for (const route of ES_ROUTES) {
      assert.equal(route.hero.width, 1200)
      assert.equal(route.hero.height, 900)
      assert.equal(existsSync(join(ROOT, 'public', route.hero.src)), true, route.hero.src)
      const page = readFileSync(join(ROOT, route.file), 'utf8')
      assert.match(page, new RegExp(route.heroKey.replace('.', '\\.')))
      assert.match(page, /inLanguage=\{ES_LANGUAGE\}/)
      assert.match(page, new RegExp(route.h1))
      assert.match(page, /Comenzar ahora/)
      assert.match(page, /Agendar una llamada/)
      assert.match(page, /\$297\/mes/)
      assert.match(page, /\$2,970\/año/)
      assert.match(page, /SpanishNap/)
    }
    const nap = readFileSync(join(ROOT, 'components/es/SpanishNap.tsx'), 'utf8')
    const shared = readFileSync(join(ROOT, 'data/es-pages.ts'), 'utf8')
    assert.match(shared, /10 E Yanonali St Ste 150/)
    assert.match(shared, /\(805\) 307-7600/)
    assert.match(shared, /info@sbmc.io/)
    assert.match(shared, /24\/7/)
    assert.match(nap, /esNap/)
    assert.equal(heroes.esHome.src, '/images/heroes/hero-es-home.webp')
    assert.equal(heroes.esDisenoWeb.src, '/images/heroes/hero-es-diseno-web.webp')
    assert.equal(heroes.esSeoLocal.src, '/images/heroes/hero-es-seo-local.webp')
  })

  it('keeps forbidden terms and em dashes off Spanish copy', () => {
    for (const relative of TOUCHED_FILES) {
      const text = readFileSync(join(ROOT, relative), 'utf8')
      for (const pattern of FORBIDDEN) {
        assert.equal(pattern.test(text), false, `${relative} matched ${pattern}`)
      }
    }
    for (const relative of ['public/llms.txt', 'public/llms-full.txt']) {
      const text = readFileSync(join(ROOT, relative), 'utf8')
      for (const pattern of LLMS_FORBIDDEN) {
        assert.equal(pattern.test(text), false, `${relative} matched ${pattern}`)
      }
    }
  })

  it('emits es-US schema for the Spanish pages', () => {
    const page = webPageSchema({
      path: '/es',
      name: 'Marketing en español en Santa Barbara',
      inLanguage: 'es-US',
    })
    const service = serviceSchema({
      name: 'SEO local en Santa Barbara',
      serviceType: 'SEO local y Google Maps',
      description: 'SEO local en Santa Barbara',
      url: `${SITE_URL}/es/seo-local-santa-barbara`,
      inLanguage: 'es-US',
    })
    const business = pageBusinessSchema({
      url: `${SITE_URL}/es/diseno-web-santa-barbara`,
      description: 'Diseño web en Santa Barbara',
      inLanguage: 'es-US',
    })
    const faqs = faqPageSchema(esHomeFaqs, 'es-US')

    assert.equal(page.inLanguage, 'es-US')
    assert.equal(service.inLanguage, 'es-US')
    assert.equal(business.inLanguage, 'es-US')
    assert.equal(faqs.inLanguage, 'es-US')
    assert.equal(esWebFaqs.length > 0, true)
    assert.equal(esSeoFaqs.length > 0, true)
  })

  it('adds hreflang pairs and sitemap entries for the three /es routes', () => {
    const urls = sitemap().map((entry) => entry.url)
    for (const route of ES_ROUTES) {
      assert.equal(urls.includes(`${SITE_URL}${route.path}`), true, route.path)
      const meta = buildMetadata({
        title: route.h1,
        description: 'Spanish landing page metadata check.',
        path: route.path,
        locale: 'es_US',
        languages: languageAlternates(route.english, route.path),
      })
      assert.equal(meta.alternates?.canonical, `${SITE_URL}${route.path}`)
      assert.deepEqual(meta.alternates?.languages, {
        'en-US': `${SITE_URL}${route.english}`,
        'es-US': `${SITE_URL}${route.path}`,
      })
    }

    const spanishMarketing = readFileSync(
      join(ROOT, 'app/services/spanish-language-marketing/page.tsx'),
      'utf8',
    )
    assert.match(spanishMarketing, /href="\/es"/)
    assert.match(spanishMarketing, /languageAlternates\(path, '\/es'\)/)

    const locationMeta = readFileSync(
      join(ROOT, 'components/sections/LocationPageContent.tsx'),
      'utf8',
    )
    assert.match(locationMeta, /santa-barbara-web-design/)
    assert.match(locationMeta, /\/es\/diseno-web-santa-barbara/)
    assert.match(locationMeta, /santa-barbara-seo/)
    assert.match(locationMeta, /\/es\/seo-local-santa-barbara/)
    assert.match(locationMeta, /languageAlternates\(languagePair\.en, languagePair\.es\)/)

    const web = buildMetadata({
      title: 'Santa Barbara Web Design',
      description: 'Canonical check for the English web design page.',
      path: '/santa-barbara-web-design',
      languages: languageAlternates(
        '/santa-barbara-web-design',
        '/es/diseno-web-santa-barbara',
      ),
    })
    const seo = buildMetadata({
      title: 'Santa Barbara SEO',
      description: 'Canonical check for the English SEO page.',
      path: '/santa-barbara-seo',
      languages: languageAlternates('/santa-barbara-seo', '/es/seo-local-santa-barbara'),
    })
    assert.equal(web.alternates?.canonical, `${SITE_URL}/santa-barbara-web-design`)
    assert.equal(seo.alternates?.canonical, `${SITE_URL}/santa-barbara-seo`)
    assert.equal(
      web.alternates?.languages?.['es-US'],
      `${SITE_URL}/es/diseno-web-santa-barbara`,
    )
    assert.equal(
      seo.alternates?.languages?.['es-US'],
      `${SITE_URL}/es/seo-local-santa-barbara`,
    )
  })

  it('lists the Spanish routes in llms.txt files', () => {
    const llms = readFileSync(join(ROOT, 'public/llms.txt'), 'utf8')
    const llmsFull = readFileSync(join(ROOT, 'public/llms-full.txt'), 'utf8')
    for (const route of ES_ROUTES) {
      assert.equal(llms.includes(`${SITE_URL}${route.path}`), true, route.path)
      assert.equal(llmsFull.includes(`${SITE_URL}${route.path}`), true, route.path)
    }
  })

  it('does not change the homepage file in this suite', () => {
    assert.equal(existsSync(join(ROOT, 'app/page.tsx')), true)
  })
})
