/** Static prospect previews served at /demos/<slug> ahead of the dynamic route. */
export const STATIC_PROSPECT_DEMO_SLUGS = [
  'hughes-auto-body-paint',
  'sb-aesthetics-medical-spa',
  'all-star-fitness',
  'creative-countertops',
  'johnnys-plumbing-and-drain',
] as const

export type StaticProspectDemoSlug = (typeof STATIC_PROSPECT_DEMO_SLUGS)[number]

const SLUG_SET = new Set<string>(STATIC_PROSPECT_DEMO_SLUGS)

export function isStaticProspectDemoSlug(slug: string): slug is StaticProspectDemoSlug {
  return SLUG_SET.has(slug)
}
