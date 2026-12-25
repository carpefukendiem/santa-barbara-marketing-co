import { heroes, type SiteImage } from '@/data/images';

export const PAGE_THEMES = [
  'hospitality',
  'medical',
  'trades',
  'automotive',
  'luxury',
  'coastal',
  'editorial',
] as const;

export type PageTheme = (typeof PAGE_THEMES)[number];

export type Wave1Page = {
  path: string;
  theme: PageTheme;
  image: SiteImage;
};

export const WAVE1_PAGES = [
  {
    path: '/industries/restaurants-hospitality',
    theme: 'hospitality',
    image: heroes.restaurantsHospitality,
  },
  {
    path: '/industries/hotels-lodging',
    theme: 'hospitality',
    image: heroes.hotelsLodging,
  },
  {
    path: '/industries/wedding-event-venues',
    theme: 'hospitality',
    image: heroes.weddingEventVenues,
  },
  {
    path: '/industries/dentists',
    theme: 'medical',
    image: heroes.dentists,
  },
  {
    path: '/industries/med-spas',
    theme: 'medical',
    image: heroes.medSpas,
  },
  {
    path: '/industries/chiropractors',
    theme: 'medical',
    image: heroes.chiropractors,
  },
  {
    path: '/industries/lawyers',
    theme: 'luxury',
    image: heroes.lawyers,
  },
  {
    path: '/industries/real-estate',
    theme: 'editorial',
    image: heroes.realEstate,
  },
  {
    path: '/industries/accountants-tax-preparers',
    theme: 'editorial',
    image: heroes.accountantsTaxPreparers,
  },
  {
    path: '/industries/plumbing',
    theme: 'trades',
    image: heroes.plumbing,
  },
  {
    path: '/industries/hvac',
    theme: 'trades',
    image: heroes.hvac,
  },
  {
    path: '/industries/roofing',
    theme: 'trades',
    image: heroes.roofing,
  },
  {
    path: '/industries/contractors',
    theme: 'trades',
    image: heroes.contractors,
  },
  {
    path: '/industries/electricians',
    theme: 'trades',
    image: heroes.electricians,
  },
  {
    path: '/industries/auto-repair',
    theme: 'automotive',
    image: heroes.autoRepair,
  },
  {
    path: '/industries/collision-repair',
    theme: 'automotive',
    image: heroes.collisionRepair,
  },
  {
    path: '/services/local-seo',
    theme: 'coastal',
    image: heroes.serviceLocalSeo,
  },
  {
    path: '/services/web-design',
    theme: 'coastal',
    image: heroes.serviceWebDesign,
  },
  {
    path: '/services/google-ads',
    theme: 'coastal',
    image: heroes.serviceGoogleAds,
  },
] as const satisfies readonly Wave1Page[];

const WAVE1_BY_PATH = new Map<string, Wave1Page>(
  WAVE1_PAGES.map((page) => [page.path, page]),
);

export function wave1PageForPath(path: string): Wave1Page | undefined {
  return WAVE1_BY_PATH.get(path);
}

export function wave1IndustryPage(slug: string): Wave1Page | undefined {
  return wave1PageForPath(`/industries/${slug}`);
}

export function wave1ServicePage(slug: string): Wave1Page | undefined {
  return wave1PageForPath(`/services/${slug}`);
}
