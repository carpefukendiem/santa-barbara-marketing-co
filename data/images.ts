export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  focalPoint: `${number}% ${number}%`;
  needsHighRes: boolean;
};

export const photos = {
  hero: {
    src: '/images/photos/hero-santa-barbara.webp',
    alt: 'Santa Barbara at sunset from the hills, with red-tile roofs, palms, the harbor, and the Channel Islands on the horizon.',
    width: 1536,
    height: 1024,
    focalPoint: '72% 42%',
    needsHighRes: false,
  },
  localStreet: {
    src: '/images/photos/local-street-santa-barbara.webp',
    alt: 'A Santa Barbara street of white Spanish-colonial houses, palms, and the Santa Ynez Mountains.',
    width: 1122,
    height: 1402,
    focalPoint: '50% 42%',
    needsHighRes: false,
  },
  communitySantaBarbara: {
    src: '/images/photos/community-santa-barbara.webp',
    alt: 'Santa Barbara County Courthouse, with its clock tower, palms, and lawn.',
    width: 1086,
    height: 1448,
    focalPoint: '55% 38%',
    needsHighRes: false,
  },
  communityGoleta: {
    src: '/images/photos/community-goleta.webp',
    alt: 'A Goleta bluff trail at sunset above the Pacific, looking toward the Santa Barbara coastline.',
    width: 1086,
    height: 1448,
    focalPoint: '50% 45%',
    needsHighRes: false,
  },
  communityMontecito: {
    src: '/images/photos/community-montecito.webp',
    alt: 'An oak-lined lane in Montecito with a stone wall, red-tile roof, and mountains beyond.',
    width: 1086,
    height: 1448,
    focalPoint: '62% 48%',
    needsHighRes: false,
  },
  communitySantaMaria: {
    src: '/images/photos/community-santa-maria.webp',
    alt: 'Santa Maria Valley farmland with crop rows and hills under a clear sky.',
    width: 1600,
    height: 1067,
    focalPoint: '50% 45%',
    needsHighRes: false,
  },
  communityCarpinteria: {
    src: '/images/photos/community-carpinteria.webp',
    alt: 'Carpinteria beach at golden hour, with driftwood on the sand, palms, and the mountains.',
    width: 1086,
    height: 1448,
    focalPoint: '50% 48%',
    needsHighRes: false,
  },
} as const satisfies Record<string, SiteImage>;

export const heroes = {
  ecommerceWebDesign: {
    src: '/images/heroes/hero-ecommerce-web-design.webp',
    alt: 'Proof board for Santa Barbara ecommerce web design showing GizzMoVest and Cushion Foamz desktop and mobile storefronts, with mobile-first checkout, fast page load, and custom product page pills.',
    width: 1200,
    height: 900,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  googleMapsSeo: {
    src: '/images/heroes/hero-google-maps-seo.webp',
    alt: 'Santa Barbara Google Maps SEO proof board with a Map Pack listing stack and a neighborhood rank grid across Goleta, Montecito, the Mesa, and the Channel.',
    width: 1200,
    height: 900,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  centralCoastGoogleAds: {
    src: '/images/heroes/hero-central-coast-google-ads.webp',
    alt: 'Central Coast Google Ads proof board showing a sponsored auto repair ad, click and call tracking, and $150/mo management plus ad spend.',
    width: 1200,
    height: 900,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  aiSearchOptimization: {
    src: '/images/heroes/hero-ai-search-optimization.webp',
    alt: 'AI search optimization proof board with a Google AI Overview citation, a ChatGPT local recommendation, and LocalBusiness JSON-LD.',
    width: 1200,
    height: 900,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  santaYnezValleySeo: {
    src: '/images/heroes/hero-santa-ynez-valley-seo.webp',
    alt: 'Santa Ynez Valley SEO proof board with a valley map of Solvang, Buellton, Santa Ynez, and Los Olivos, plus Map Pack and organic search results.',
    width: 1200,
    height: 900,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  carpinteriaWebDesign: {
    src: '/images/heroes/hero-carpinteria-web-design.webp',
    alt: 'Carpinteria web design proof board showing a desktop and mobile bike shop site with tap-to-call, directions, and local SEO structure.',
    width: 1200,
    height: 900,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  lompocWebDesign: {
    src: '/images/heroes/hero-lompoc-web-design.webp',
    alt: 'Lompoc web design proof board showing a desktop and mobile auto repair site with click-to-call, quote form, and LocalBusiness schema.',
    width: 1200,
    height: 900,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  sloWebDesign: {
    src: '/images/heroes/hero-slo-web-design.webp',
    alt: 'San Luis Obispo web design proof board showing a desktop and mobile salon site with booking, directions, and Core Web Vitals speed.',
    width: 1200,
    height: 900,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  sloDigitalMarketing: {
    src: '/images/heroes/hero-slo-digital-marketing.webp',
    alt: 'San Luis Obispo digital marketing proof board showing local SEO, Maps, and Google Ads feeding a full CRM lead pipeline.',
    width: 1200,
    height: 900,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  workGizzmovest: {
    src: '/images/heroes/hero-work-gizzmovest.webp',
    alt: 'GizzMoVest case study proof board showing the gizzmovest.com desktop and mobile storefront for molded cases made in Goleta.',
    width: 1200,
    height: 900,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  walkInWebsites: {
    src: '/images/heroes/hero-walk-in-websites.webp',
    alt: 'Walk-In Websites proof board showing a scroll-driven Santa Barbara showroom site with entrance, showroom, counter, and booking steps.',
    width: 1200,
    height: 900,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
} as const satisfies Record<string, SiteImage>;

export const decor = {
  ctaWave: {
    src: '/images/decor/cta-wave-pattern.webp',
    alt: '',
    width: 729,
    height: 72,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  palmFrondLeft: {
    src: '/images/decor/decor-palm-frond-left.webp',
    alt: '',
    width: 136,
    height: 117,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  palmFrondCenter: {
    src: '/images/decor/decor-palm-frond-center.webp',
    alt: '',
    width: 144,
    height: 115,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  palmTree: {
    src: '/images/decor/decor-palm-tree.webp',
    alt: '',
    width: 172,
    height: 141,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
} as const satisfies Record<string, SiteImage>;

export const brand = {
  logo: {
    src: '/images/brand/sbmc-logo.webp',
    alt: 'Santa Barbara Marketing Co. logo - a circular seal with the Santa Barbara Mission, palms, and a cresting wave.',
    width: 1254,
    height: 1254,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  wordmarkNavy: {
    src: '/images/brand/sbmc-wordmark-navy.webp',
    alt: 'Santa Barbara Marketing Co.',
    width: 1024,
    height: 341,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  wordmarkWhite: {
    src: '/images/brand/sbmc-wordmark-white.webp',
    alt: 'Santa Barbara Marketing Co.',
    width: 1024,
    height: 341,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
  ogDefault: {
    src: '/images/brand/og-default.png',
    alt: 'Santa Barbara Marketing Co.',
    width: 1200,
    height: 630,
    focalPoint: '50% 50%',
    needsHighRes: false,
  },
} as const satisfies Record<string, SiteImage>;
