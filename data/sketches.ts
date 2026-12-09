export const marketSketchVariants = [
  'valley',
  'lompoc',
  'slo',
  'ads',
  'website',
  'maps',
  'hosting',
  'store',
  'costs',
  'coast',
  'seo-buyer',
  'web-buyer',
  'winery',
  'funk',
  'calendar',
] as const;

export type MarketSketchVariant = (typeof marketSketchVariants)[number];
