export const marketSketchVariants = [
  'valley',
  'lompoc',
  'slo',
  'ads',
  'website',
  'maps',
  'hosting',
  'store',
] as const;

export type MarketSketchVariant = (typeof marketSketchVariants)[number];
