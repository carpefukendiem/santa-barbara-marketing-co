export type NavLink = {
  label: string;
  href: string;
};

export type MegaColumn = {
  id: 'digital' | 'print';
  title: string;
  links: NavLink[];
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

export type ServiceNavItem = NavLink & {
  group: MegaColumn['id'];
};

export const megaColumns: MegaColumn[] = [
  {
    id: 'digital',
    title: 'Digital Marketing',
    links: [
      { label: 'Local SEO', href: '/services/local-seo' },
      { label: 'AI Implementation', href: '/services/ai-implementation' },
      { label: 'SEO', href: '/services/seo' },
      { label: 'Google Ads', href: '/services/google-ads' },
      { label: 'Local Service Ads', href: '/services/local-service-ads' },
      { label: 'Social Ads', href: '/services/social-ads' },
      { label: 'AI Chat', href: '/services/ai-chat' },
      { label: 'Google Business Profile', href: '/services/google-business-profile' },
      { label: 'Local Citation Campaign', href: '/services/local-citation-campaign' },
      { label: 'Review Management', href: '/services/review-management' },
      { label: 'Web Design & Development', href: '/services/web-design' },
      { label: 'E-commerce Websites', href: '/services/ecommerce-websites' },
      { label: 'Website Maintenance', href: '/services/website-maintenance' },
      { label: 'Website Redesign', href: '/services/website-redesign' },
      { label: 'Conversion Optimization', href: '/services/conversion-optimization' },
      { label: 'Social Media', href: '/services/social-media' },
      { label: 'Email & SMS Marketing', href: '/services/email-sms-marketing' },
      { label: 'Spanish-Language Marketing', href: '/services/spanish-language-marketing' },
      { label: 'Marketing Automation', href: '/services/marketing-automation' },
      { label: 'Missed Call Text-Back', href: '/services/missed-call-text-back' },
      { label: 'AI Automation', href: '/services/ai-automation' },
      { label: 'AI Search Optimization', href: '/services/ai-search-optimization' },
      { label: 'Content Marketing', href: '/services/content-marketing' },
      { label: 'AI Receptionist', href: '/services/ai-receptionist' },
      { label: 'AI Workflow Automation', href: '/services/ai-workflow-automation' },
      { label: 'Custom AI Agents', href: '/services/ai-agents' },
      { label: 'AI Consulting', href: '/services/ai-consulting' },
      { label: 'Analytics & Reporting', href: '/services/analytics' },
      { label: 'Digital Marketing Strategy', href: '/services/strategy' },
    ],
  },
  {
    id: 'print',
    title: 'Print & Apparel',
    links: [
      { label: 'Print & Apparel', href: '/services/print-and-apparel' },
      { label: 'Screen Printing', href: '/services/screen-printing' },
      { label: 'Custom Apparel & Uniforms', href: '/services/custom-apparel' },
      { label: 'Promotional Products', href: '/services/promotional-products' },
      { label: 'Team & Fan Stores', href: '/services/team-stores' },
    ],
  },
];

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

export const locationLinks: NavLink[] = [
  { label: 'All service areas', href: '/service-areas' },
  { label: 'Santa Barbara', href: '/santa-barbara-digital-marketing' },
  { label: 'Santa Barbara SEO', href: '/santa-barbara-seo' },
  { label: 'Organic SEO services', href: '/services/seo' },
  { label: 'Santa Barbara web design', href: '/santa-barbara-web-design' },
  { label: 'Website design services', href: '/services/web-design' },
  { label: 'Santa Barbara Google Ads', href: '/santa-barbara-google-ads' },
  { label: 'Santa Barbara Social Media', href: '/santa-barbara-social-media' },
  { label: 'Goleta', href: '/goleta-digital-marketing' },
  { label: 'Goleta SEO', href: '/goleta-seo' },
  { label: 'Goleta Web Design', href: '/goleta-web-design' },
  { label: 'Goleta Google Ads', href: '/goleta-google-ads' },
  { label: 'Montecito', href: '/montecito-digital-marketing' },
  { label: 'Montecito SEO', href: '/montecito-seo' },
  { label: 'Montecito Web Design', href: '/montecito-web-design' },
  { label: 'Carpinteria', href: '/carpinteria-digital-marketing' },
  { label: 'Carpinteria SEO', href: '/carpinteria-seo' },
  { label: 'Carpinteria Web Design', href: '/carpinteria-web-design' },
  { label: 'Santa Maria', href: '/santa-maria-digital-marketing' },
  { label: 'Santa Maria SEO', href: '/santa-maria-seo' },
  { label: 'Santa Maria Web Design', href: '/santa-maria-web-design' },
  { label: 'Santa Maria Google Ads', href: '/santa-maria-google-ads' },
  { label: 'Lompoc', href: '/lompoc-digital-marketing' },
  { label: 'Lompoc SEO', href: '/lompoc-seo' },
  { label: 'Lompoc Web Design', href: '/lompoc-web-design' },
  { label: 'Santa Ynez Valley', href: '/santa-ynez-valley-digital-marketing' },
  { label: 'Santa Ynez Valley web design', href: '/santa-ynez-valley-web-design' },
  { label: 'Santa Ynez Valley SEO', href: '/santa-ynez-valley-seo' },
  { label: 'San Luis Obispo SEO', href: '/san-luis-obispo-seo' },
  { label: 'San Luis Obispo web design', href: '/san-luis-obispo-web-design' },
  { label: 'San Luis Obispo digital marketing', href: '/san-luis-obispo-digital-marketing' },
  { label: 'Ventura', href: '/ventura-digital-marketing' },
  { label: 'Ventura SEO', href: '/ventura-seo' },
  { label: 'Ventura web design', href: '/ventura-web-design' },
  { label: 'Ojai', href: '/ojai-digital-marketing' },
  { label: 'Paso Robles', href: '/paso-robles-digital-marketing' },
  { label: 'Solvang', href: '/solvang-digital-marketing' },
  { label: 'Santa Barbara ecommerce web design', href: '/santa-barbara-ecommerce-web-design' },
  { label: 'Santa Barbara Google Maps SEO', href: '/santa-barbara-google-maps-seo' },
  { label: 'Central Coast Google Ads', href: '/central-coast-google-ads' },
  { label: 'Walk-In Websites', href: '/walk-in-websites' },
  { label: 'Santa Barbara advertising', href: '/santa-barbara-advertising-agency' },
  { label: 'Central Coast marketing', href: '/central-coast-marketing' },
];

export const industryLinks: NavLink[] = [
  { label: 'All industries', href: '/industries' },
  { label: 'Home Services', href: '/industries/home-services' },
  { label: 'HVAC', href: '/industries/hvac' },
  { label: 'Plumbing', href: '/industries/plumbing' },
  { label: 'Electricians', href: '/industries/electricians' },
  { label: 'Roofing', href: '/industries/roofing' },
  { label: 'Contractors', href: '/industries/contractors' },
  { label: 'Landscaping', href: '/industries/landscaping' },
  { label: 'Cleaning Services', href: '/industries/cleaning-services' },
  { label: 'Pest Control', href: '/industries/pest-control' },
  { label: 'Professional Services', href: '/industries/professional-services' },
  { label: 'Lawyers', href: '/industries/lawyers' },
  { label: 'Restaurants & Hospitality', href: '/industries/restaurants-hospitality' },
  { label: 'Wineries', href: '/industries/wineries' },
  { label: 'Medical & Wellness', href: '/industries/medical-wellness' },
  { label: 'Chiropractors', href: '/industries/chiropractors' },
  { label: 'Dentists', href: '/industries/dentists' },
  { label: 'Salons', href: '/industries/salons' },
  { label: 'Real Estate', href: '/industries/real-estate' },
  { label: 'Ecommerce', href: '/industries/ecommerce' },
  { label: 'Martial Arts', href: '/industries/martial-arts' },
  { label: 'Auto repair', href: '/industries/auto-repair' },
  { label: 'Collision repair', href: '/industries/collision-repair' },
  { label: 'Window tint', href: '/industries/window-tint' },
  { label: 'Home inspection', href: '/industries/home-inspection' },
  { label: 'Moving and delivery', href: '/industries/moving-and-delivery' },
  { label: 'Demolition', href: '/industries/demolition' },
  { label: 'Upholstery', href: '/industries/upholstery' },
  { label: 'Executive services', href: '/industries/executive-services' },
  { label: 'Junk Removal', href: '/industries/junk-removal' },
  { label: 'Portable Restroom Rental', href: '/industries/portable-restroom-rental' },
  { label: 'Solar', href: '/industries/solar' },
  { label: 'Holiday Lighting', href: '/industries/holiday-lighting' },
  { label: 'Physical Therapy', href: '/industries/physical-therapy' },
  { label: 'Veterinarians', href: '/industries/veterinarians' },
  { label: 'Vacation Rentals', href: '/industries/vacation-rentals' },
  { label: 'Auto Body', href: '/industries/auto-body' },
  { label: 'Financial Advisors', href: '/industries/financial-advisors' },
  { label: 'Auto Dealerships', href: '/industries/auto-dealerships-car-rentals' },
  { label: 'Tree Service', href: '/industries/tree-service' },
  { label: 'Pool Service', href: '/industries/pool-service' },
  { label: 'Painters', href: '/industries/painters' },
  { label: 'Catering', href: '/industries/catering' },
];

export const resourceLinks: NavLink[] = [
  { label: 'All resources', href: '/resources' },
  { label: 'Santa Barbara SEO', href: '/santa-barbara-seo' },
  { label: 'How Maps ranks here', href: '/resources/local-seo-santa-barbara' },
  { label: 'SEO vs Google Ads', href: '/resources/seo-vs-google-ads' },
  {
    label: 'Google Business Profile checklist',
    href: '/resources/google-business-profile-optimization',
  },
  {
    label: 'How to get more Google reviews',
    href: '/resources/how-to-get-more-google-reviews',
  },
  {
    label: 'How to rank in Google Maps',
    href: '/resources/how-to-rank-in-google-maps',
  },
  {
    label: 'What SEO costs in Santa Barbara',
    href: '/resources/how-much-does-seo-cost-santa-barbara',
  },
  {
    label: 'Google Ads cost in Santa Barbara',
    href: '/resources/google-ads-cost-santa-barbara',
  },
  {
    label: 'Marketing agency cost in Santa Barbara',
    href: '/resources/marketing-agency-cost-santa-barbara',
  },
  {
    label: 'Website cost in Santa Barbara',
    href: '/resources/web-design-cost-santa-barbara',
  },
  {
    label: 'Small business website guide',
    href: '/resources/small-business-website-guide',
  },
  {
    label: 'Google Ads for local business',
    href: '/resources/google-ads-for-local-business',
  },
  {
    label: 'AI search visibility',
    href: '/resources/ai-search-visibility-local-business',
  },
  {
    label: 'Marketing costs for 2027',
    href: '/resources/santa-barbara-small-business-marketing-costs-2027',
  },
  {
    label: 'How to choose an SEO company',
    href: '/resources/how-to-choose-an-seo-company-santa-barbara',
  },
  {
    label: 'How to choose a web designer',
    href: '/resources/how-to-choose-a-web-designer-santa-barbara',
  },
  {
    label: 'Santa Ynez winery websites',
    href: '/resources/winery-website-guide-santa-ynez',
  },
  {
    label: 'Funk Zone marketing guide',
    href: '/resources/funk-zone-business-marketing-guide',
  },
  {
    label: 'Santa Barbara marketing calendar',
    href: '/resources/santa-barbara-marketing-calendar',
  },
  {
    label: 'NAP consistency and local citations',
    href: '/resources/local-citations-nap-consistency',
  },
  {
    label: 'Schema markup for local business',
    href: '/resources/schema-markup-local-business',
  },
  {
    label: 'Core Web Vitals for small business',
    href: '/resources/website-speed-core-web-vitals',
  },
  {
    label: 'Service area business Google Maps',
    href: '/resources/service-area-business-google-maps',
  },
  {
    label: 'AI receptionist vs answering service',
    href: '/resources/ai-receptionist-vs-answering-service',
  },
  {
    label: 'Redesign without losing SEO',
    href: '/resources/website-redesign-without-losing-seo',
  },
  {
    label: 'AI receptionist cost',
    href: '/resources/ai-receptionist-cost',
  },
  {
    label: 'CRM cost for small business',
    href: '/resources/crm-cost-small-business',
  },
  {
    label: 'Website maintenance cost',
    href: '/resources/website-maintenance-cost',
  },
  {
    label: 'Near me searches',
    href: '/resources/near-me-searches',
  },
  {
    label: 'ADA website accessibility California',
    href: '/resources/ada-website-accessibility-california',
  },
  {
    label: 'Agency vs freelancer vs in-house',
    href: '/resources/agency-vs-freelancer-vs-in-house',
  },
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

export const santaBarbaraServiceLinks: NavLink[] = [
  { label: 'Santa Barbara SEO', href: '/santa-barbara-seo' },
  { label: 'Santa Barbara web design', href: '/santa-barbara-web-design' },
  { label: 'Santa Barbara Google Ads', href: '/santa-barbara-google-ads' },
  { label: 'Santa Barbara Social Media', href: '/santa-barbara-social-media' },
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
      { label: 'Ventura', href: '/ventura-digital-marketing' },
      { label: 'Solvang', href: '/solvang-digital-marketing' },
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
      { label: 'ROI calculator', href: '/roi-calculator' },
      { label: 'Compare', href: '/compare' },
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

export const standardPrimaryCta = {
  label: 'Get started',
  href: '/get-started',
} as const;

export const standardSecondaryCta = {
  label: 'Schedule a call',
  href: '/book-a-call',
} as const;
