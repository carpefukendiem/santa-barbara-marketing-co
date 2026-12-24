/** Static prospect previews served at /demos/<slug> ahead of the dynamic route. */
export const STATIC_PROSPECT_DEMO_SLUGS = [
  'hughes-auto-body-paint',
  'all-star-fitness',
  'creative-countertops',
  'johnnys-plumbing-and-drain',
  'sophies-french-maids',
  'puu-muay-thai-santa-barbara',
  'natural-concept-tree-care',
  'national-auto-body-paint',
  'fortuna-fitness',
  'tondi-gelato',
  'sushi-go-go',
  'midway-appliance-parts',
  'the-tully',
  'test-pilot',
  'disfruta-catering',
  'champagne-nail-bar',
  'angel-de-la-paz-massage',
  'donnells-electric',
  'premier-auto-finish',
  'raymond-arias-construction',
  'storke-car-wash',
] as const

export type StaticProspectDemoSlug = (typeof STATIC_PROSPECT_DEMO_SLUGS)[number]

const SLUG_SET = new Set<string>(STATIC_PROSPECT_DEMO_SLUGS)

export function isStaticProspectDemoSlug(slug: string): slug is StaticProspectDemoSlug {
  return SLUG_SET.has(slug)
}
