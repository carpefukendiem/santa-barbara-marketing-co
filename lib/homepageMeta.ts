import { buildMetadata } from './seo';

/** Document title for / and the site default. Absolute, so the layout template does not add "| SBMC". */
export const HOMEPAGE_TITLE =
  'Santa Barbara Marketing Co. | SEO, Ads, Sites & AI Automation';

export const HOMEPAGE_DESCRIPTION =
  'Websites, local SEO, Google Ads, a full CRM, AI automation, and automated follow-up for Santa Barbara businesses. Honest reporting. Book a 20-minute call.';

export const homepageMetadata = buildMetadata({
  title: HOMEPAGE_TITLE,
  description: HOMEPAGE_DESCRIPTION,
  path: '/',
  absoluteTitle: true,
});
