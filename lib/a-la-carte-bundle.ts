import {
  checkoutUrlFor,
  getALaCarteService,
  localCitationCampaign,
  resolveCheckoutUrl,
  type ALaCarteService,
} from '@/data/a-la-carte-services';

export const BUNDLE_STORAGE_KEY = 'sbmc-a-la-carte-bundle';

export type BundleSummary = {
  services: ALaCarteService[];
  dueToday: number;
  monthlyNow: number;
  citationMaintenanceLater: boolean;
  includesGoogleAds: boolean;
  includesSocialAds: boolean;
};

export function uniqueBundleSlugs(slugs: readonly string[]): string[] {
  const seen = new Set<string>();
  const next: string[] = [];
  for (const slug of slugs) {
    if (!getALaCarteService(slug) || seen.has(slug)) continue;
    seen.add(slug);
    next.push(slug);
  }
  return next;
}

export function parseBundleSlugs(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return uniqueBundleSlugs(
      parsed.filter((item): item is string => typeof item === 'string'),
    );
  } catch {
    return [];
  }
}

export function summarizeBundle(slugs: readonly string[]): BundleSummary {
  const services = uniqueBundleSlugs(slugs)
    .map((slug) => getALaCarteService(slug))
    .filter((service): service is ALaCarteService => Boolean(service));

  let dueToday = 0;
  let monthlyNow = 0;
  let citationMaintenanceLater = false;
  let includesGoogleAds = false;
  let includesSocialAds = false;

  for (const service of services) {
    dueToday += service.initialAmount;
    switch (service.slug) {
      case 'local-citation-campaign':
        citationMaintenanceLater = true;
        break;
      case 'google-ads':
        includesGoogleAds = true;
        monthlyNow += service.initialAmount;
        break;
      case 'social-ads':
        includesSocialAds = true;
        monthlyNow += service.initialAmount;
        break;
      case 'website-hosting':
      case 'social-posting':
        monthlyNow += service.initialAmount;
        break;
      case 'local-seo-technical-optimization':
      case 'technical-setup':
        break;
      default:
        break;
    }
  }

  return {
    services,
    dueToday,
    monthlyNow,
    citationMaintenanceLater,
    includesGoogleAds,
    includesSocialAds,
  };
}

export function bundleCheckoutUrl(slugs: readonly string[]): string {
  const unique = uniqueBundleSlugs(slugs);
  if (unique.length === 1 && unique[0] === localCitationCampaign.slug) {
    return checkoutUrlFor(localCitationCampaign);
  }
  const fallback =
    unique.length > 0
      ? `/get-started?services=${unique.join(',')}`
      : '/services';
  return resolveCheckoutUrl(
    process.env.NEXT_PUBLIC_BUNDLE_CHECKOUT_URL,
    fallback,
  );
}

export function formatBundleUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}
