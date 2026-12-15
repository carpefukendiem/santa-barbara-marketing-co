export type NavLink = {
  label: string;
  href: string;
};

export type MegaFeatureIcon =
  | 'globe'
  | 'phone'
  | 'printer'
  | 'inbox'
  | 'ads'
  | 'map'
  | 'star'
  | 'share'
  | 'search'
  | 'waves'
  | 'building'
  | 'trees'
  | 'anchor';

export type MegaFeature = {
  label: string;
  href: string;
  blurb: string;
  icon: MegaFeatureIcon;
};

export const megaFeatures: MegaFeature[] = [
  {
    label: 'Web Design & Development',
    href: '/services/web-design',
    blurb: 'A site that can take the call on a phone.',
    icon: 'globe',
  },
  {
    label: 'Missed-call follow-up',
    href: '/services/missed-call-text-back',
    blurb: 'Text back when a call is missed.',
    icon: 'phone',
  },
  {
    label: 'Print & Apparel',
    href: '/services/print-and-apparel',
    blurb: 'Uniforms, print, and promo in the same plan.',
    icon: 'printer',
  },
  {
    label: 'Marketing Automation',
    href: '/services/marketing-automation',
    blurb: 'Forms, texts, and follow-up in one path.',
    icon: 'inbox',
  },
  {
    label: 'Google Ads',
    href: '/services/google-ads',
    blurb: 'Turn on Google Ads for $150 a month.',
    icon: 'ads',
  },
  {
    label: 'Local SEO',
    href: '/services/local-seo',
    blurb: 'Show up in Maps when locals are ready to buy.',
    icon: 'map',
  },
  {
    label: 'Google Business Profile',
    href: '/services/google-business-profile',
    blurb: 'Reviews, photos, and a listing that matches the door.',
    icon: 'star',
  },
  {
    label: 'Social Media',
    href: '/services/social-media',
    blurb: 'A cadence you can keep, tied to real work.',
    icon: 'share',
  },
  {
    label: 'SEO',
    href: '/services/seo',
    blurb: 'Technical health, architecture, and content pages.',
    icon: 'search',
  },
];

export const primaryNav: NavLink[] = [
  { label: 'Services', href: '/services' },
  { label: 'Locations', href: '/#community' },
  { label: 'Work', href: '/work' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Get Started', href: '/get-started' },
  { label: 'About', href: '/about' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact', href: '/contact' },
];

export const locationFeatures: MegaFeature[] = [
  {
    label: 'Santa Barbara',
    href: '/santa-barbara-digital-marketing',
    blurb: 'Residents and visitors, two search jobs.',
    icon: 'waves',
  },
  {
    label: 'Goleta',
    href: '/goleta-digital-marketing',
    blurb: 'West-side pins, UCSB-adjacent demand.',
    icon: 'building',
  },
  {
    label: 'Montecito',
    href: '/montecito-digital-marketing',
    blurb: 'Low volume, high consideration.',
    icon: 'trees',
  },
  {
    label: 'Carpinteria',
    href: '/carpinteria-digital-marketing',
    blurb: 'Linden Avenue and beach-day intent.',
    icon: 'anchor',
  },
  {
    label: 'Santa Maria',
    href: '/santa-maria-digital-marketing',
    blurb: 'Broadway, Main, Orcutt, and North County.',
    icon: 'building',
  },
  {
    label: 'Santa Ynez Valley',
    href: '/santa-ynez-valley-digital-marketing',
    blurb: 'Solvang, Buellton, tasting rooms, Highway 246.',
    icon: 'trees',
  },
];

export type FooterLink = NavLink & {
  /** Hub index. Styled as the way into the rest of the list. */
  hub?: boolean;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

export const footerColumns: FooterColumn[] = [
  {
    title: 'Services',
    links: [
      { label: 'Local SEO', href: '/services/local-seo' },
      { label: 'Web design', href: '/services/web-design' },
      { label: 'Google Ads', href: '/services/google-ads' },
      { label: 'Google Business Profile', href: '/services/google-business-profile' },
      { label: 'Review management', href: '/services/review-management' },
      { label: 'Marketing automation', href: '/services/marketing-automation' },
      { label: 'Print and apparel', href: '/services/print-and-apparel' },
      { label: 'All services', href: '/services', hub: true },
    ],
  },
  {
    title: 'Locations',
    links: [
      { label: 'Santa Barbara', href: '/santa-barbara-digital-marketing' },
      { label: 'Goleta', href: '/goleta-digital-marketing' },
      { label: 'Montecito', href: '/montecito-digital-marketing' },
      { label: 'Carpinteria', href: '/carpinteria-digital-marketing' },
      { label: 'Santa Maria', href: '/santa-maria-digital-marketing' },
      { label: 'Santa Ynez Valley', href: '/santa-ynez-valley-digital-marketing' },
      { label: 'All service areas', href: '/service-areas', hub: true },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'Home services', href: '/industries/home-services' },
      { label: 'Restaurants and hospitality', href: '/industries/restaurants-hospitality' },
      { label: 'Medical and wellness', href: '/industries/medical-wellness' },
      { label: 'Professional services', href: '/industries/professional-services' },
      { label: 'Real estate', href: '/industries/real-estate' },
      { label: 'All industries', href: '/industries', hub: true },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Ruben Ruiz', href: '/about/ruben-ruiz' },
      { label: 'Process', href: '/process' },
      { label: 'Work', href: '/work' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Local Lead Plan', href: '/local-lead-plan' },
      { label: 'Resources', href: '/resources' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: 'Privacy', href: '/privacy-policy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Accessibility', href: '/accessibility' },
];

export const primaryCta = {
  label: 'Book a 20-Minute Call',
  href: '/book-a-call',
} as const;

export const checkoutCta = {
  label: 'Get Started',
  href: '/get-started',
} as const;
