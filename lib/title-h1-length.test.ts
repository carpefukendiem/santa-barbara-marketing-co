import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { aLaCarteServices } from '@/data/a-la-carte-services'
import { caseStudies } from '@/data/caseStudies'
import { fredsCaseStudy } from '@/data/fredsUpholsteryCaseStudy'
import { goletaWebDesignMeta } from '@/data/goletaWebDesignFlagship'
import { googleAdsMeta } from '@/data/googleAdsFlagship'
import { getHomepageCopy } from '@/data/homepage-variants'
import { industries } from '@/data/industries'
import { localSeoMeta } from '@/data/localSeoFlagship'
import { locations } from '@/data/locations'
import { ppcManagement } from '@/data/ppc-management'
import { printHub, printServices } from '@/data/printServices'
import { publishedResources } from '@/data/resources'
import { services } from '@/data/services'
import { strategyMeta } from '@/data/strategyFlagship'
import { syvWebDesignMeta } from '@/data/syvWebDesignFlagship'
import { webDesignMeta } from '@/data/webDesignFlagship'
import { aiImplementationMeta } from '@/data/aiImplementationFlagship'
import { HOMEPAGE_TITLE } from '@/lib/homepageMeta'

const ROOT = process.cwd()
const MAX = 60
const TITLE_SUFFIX = ' | SBMC'

function visible(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

function renderedTitle(title: string, absolute = false): string {
  const value = visible(title)
  // The root layout template appends " | SBMC" unless the title is absolute.
  // A source title that already ends in "| SBMC" still gets the suffix.
  if (absolute) return value
  return `${value}${TITLE_SUFFIX}`
}

function assertRenderedTitle(label: string, title: string, absolute = false) {
  const rendered = renderedTitle(title, absolute)
  assert.equal(
    rendered.includes('| SBMC | SBMC'),
    false,
    `${label} doubles the suffix: ${rendered}`,
  )
  assertLen(label, rendered)
}

function walk(dir: string, files: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) {
      if (name === 'demos' || name === 'admin') continue
      walk(path, files)
    } else if (name.endsWith('.tsx') || name.endsWith('.ts')) {
      files.push(path)
    }
  }
  return files
}

function assertLen(label: string, text: string) {
  const value = visible(text)
  assert.ok(value.length > 0, `${label} is empty`)
  assert.ok(
    value.length <= MAX,
    `${label} is ${value.length} chars: ${value}`,
  )
}

describe('public title and H1 length ceiling', () => {
  it('keeps the root layout suffix short enough to budget against', () => {
    const layout = readFileSync(join(ROOT, 'app/layout.tsx'), 'utf8')
    assert.match(layout, /template:\s*'%s \| SBMC'/)
    assert.equal(TITLE_SUFFIX.length, 7)
  })

  it('keeps the homepage absolute title and both homepage H1s at or under 60', () => {
    assertLen('homepage title', HOMEPAGE_TITLE)
    const variantA = getHomepageCopy('a').hero
    const variantB = getHomepageCopy('b').hero
    const h1A = `${variantA.headline}${
      variantA.headlinePrice ? ` ${variantA.headlinePrice}` : ''
    }`
    assertLen('homepage H1 variant A', h1A)
    assertLen('homepage H1 variant B', variantB.headline)
  })

  it('keeps shared data titles and H1s at or under 60 after the layout suffix', () => {
    const flagships = [
      localSeoMeta,
      googleAdsMeta,
      webDesignMeta,
      strategyMeta,
      syvWebDesignMeta,
      goletaWebDesignMeta,
      aiImplementationMeta,
    ]
    for (const meta of flagships) {
      assertRenderedTitle(`flagship title ${meta.title}`, meta.title)
      assertLen(`flagship H1 ${meta.h1}`, meta.h1)
    }

    for (const location of locations) {
      assertRenderedTitle(`/${location.slug} title`, location.metaTitle)
      assertLen(`/${location.slug} H1`, location.h1)
    }

    for (const industry of industries) {
      assertRenderedTitle(`/industries/${industry.slug} title`, industry.metaTitle)
      assertLen(`/industries/${industry.slug} H1`, industry.h1)
    }

    for (const service of services) {
      assertRenderedTitle(`/services/${service.slug} title`, service.metaTitle)
      assertLen(`/services/${service.slug} H1`, service.h1)
    }

    for (const service of printServices) {
      assertRenderedTitle(`/services/${service.slug} title`, service.metaTitle)
      assertLen(`/services/${service.slug} H1`, service.h1)
    }
    assertRenderedTitle('/services/print-and-apparel title', printHub.metaTitle)
    assertLen('/services/print-and-apparel H1', printHub.h1)

    for (const service of aLaCarteServices) {
      assertRenderedTitle(`${service.href} title`, service.metaTitle)
      assertLen(`${service.href} H1`, service.h1)
    }

    assertRenderedTitle('/services/google-ads title', ppcManagement.metaTitle)
    assertLen('/services/google-ads H1', ppcManagement.h1)

    for (const resource of publishedResources) {
      assertRenderedTitle(`/resources/${resource.slug} title`, resource.metaTitle)
      assertLen(`/resources/${resource.slug} H1`, resource.title)
    }

    for (const study of caseStudies.filter((item) => !item.isPlaceholder)) {
      if (study.slug === 'freds-upholstery') {
        assertRenderedTitle(
          '/work/freds-upholstery title',
          fredsCaseStudy.seo.title,
          true,
        )
        assertLen('/work/freds-upholstery H1', fredsCaseStudy.hero.headline)
        continue
      }
      if (study.slug === 'gizzmovest') continue
      assertRenderedTitle(
        `/work/${study.slug} title`,
        study.seoTitle ?? `${study.client} | Work`,
      )
      assertLen(`/work/${study.slug} H1`, study.h1 ?? study.client)
    }
  })

  it('keeps page-level metadata titles and hero H1 strings at or under 60', () => {
    const files = walk(join(ROOT, 'app'))
    const titleLiteral =
      /(?:title:\s*|title:\s*\{\s*absolute:\s*)['"]([^'"]+)['"]/g
    const constTitle = /const title = ['"]([^'"]+)['"]/g
    const jsxTitle = /\btitle=["']([^"']+)["']/g
    const jsxH1 = /\bh1=["']([^"']+)["']/g

    for (const file of files) {
      const source = readFileSync(file, 'utf8')
      const relative = file.slice(ROOT.length + 1)
      const absolute =
        /absoluteTitle:\s*true/.test(source) ||
        /title:\s*\{\s*absolute:/.test(source)

      for (const match of source.matchAll(titleLiteral)) {
        const title = match[1]
        if (!title || title === 'Service not found') continue
        assertRenderedTitle(`${relative} metadata title`, title, absolute)
      }
      for (const match of source.matchAll(constTitle)) {
        assertRenderedTitle(`${relative} const title`, match[1], absolute)
      }
      for (const match of source.matchAll(jsxTitle)) {
        // PageHero title= is the visible H1 on those routes.
        if (!source.includes('<PageHero')) continue
        assertLen(`${relative} hero title/H1`, match[1])
      }
      for (const match of source.matchAll(jsxH1)) {
        assertLen(`${relative} H1`, match[1])
      }
    }
  })
})
