/**
 * GizzMoVest is served as static files at /demos/gizzmovest.
 * Pages live in public/demos-static/gizzmovest. The homepage and subpages
 * are extensionless; assets keep their file names.
 * OpenNext does not apply beforeFiles rewrites onto public/, so the
 * Cloudflare worker maps these paths onto the asset binding too.
 */

export const GIZZMOVEST_DEMO_PREFIX = '/demos/gizzmovest'

export const GIZZMOVEST_PAGE_STEMS = [
  'about',
  'accessibility',
  'branded-gifts',
  'contact',
  'custom-cases',
  'custom-foam-inserts',
  'custom-logo-wine-carrier',
  'do-not-sell',
  'drone-electronics-cases',
  'faq',
  'film-camera-cases',
  'garmin-alpha-100-astro-case',
  'garmin-alpha-200i-case',
  'garmin-gps-cases',
  'garmin-montana-700i-750i-case',
  'garmin-rino-750-755-case',
  'how-to-make-a-prototype',
  'inreach-se-explorer-case',
  'inventors',
  'made-in-usa',
  'materials',
  'medical-carry-cases',
  'music-gear-cases',
  'news',
  'owner-questions',
  'privacy',
  'products',
  'prototype-gallery',
  'prototyping',
  'research-field-gear',
  'side-sleeper-knee-pillow',
  'small-batch-manufacturing',
  'soft-goods-sewn-products',
  'start-a-project',
  'store-policy',
  'terms',
] as const

const STATIC_ROOT = '/demos-static/gizzmovest'

function hasFileExtension(path: string): boolean {
  const slash = path.lastIndexOf('/')
  const base = slash === -1 ? path : path.slice(slash + 1)
  return base.includes('.')
}

/**
 * Asset paths to try, in order, for a request pathname.
 * Returns null when the path is not this demo or looks like traversal.
 */
export function gizzmovestAssetCandidates(pathname: string): string[] | null {
  if (
    pathname.includes('..') ||
    pathname.includes('\\') ||
    pathname.includes('\0')
  ) {
    return null
  }
  if (pathname !== GIZZMOVEST_DEMO_PREFIX && !pathname.startsWith(`${GIZZMOVEST_DEMO_PREFIX}/`)) {
    return null
  }

  const rest = pathname.slice(GIZZMOVEST_DEMO_PREFIX.length)
  if (rest === '' || rest === '/') {
    return [`${STATIC_ROOT}/index.html`]
  }

  if (rest.endsWith('/')) {
    const trimmed = rest.slice(0, -1)
    if (hasFileExtension(trimmed)) return [`${STATIC_ROOT}${trimmed}`]
    return [`${STATIC_ROOT}${trimmed}.html`, `${STATIC_ROOT}${trimmed}/index.html`]
  }

  if (hasFileExtension(rest)) return [`${STATIC_ROOT}${rest}`]
  return [`${STATIC_ROOT}${rest}.html`, `${STATIC_ROOT}${rest}/index.html`]
}
