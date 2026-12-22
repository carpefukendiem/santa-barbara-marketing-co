import {
  checkoutUrlFor,
  getALaCarteService,
  localCitationCampaign,
  type ALaCarteService,
} from '@/data/a-la-carte-services';

export const CITATION_BUNDLE_NOTE =
  'Includes $300 3-month Local Citation Campaign build; optional $49/month ongoing maintenance starts Day 91.';

const MONTHLY_SLUGS = new Set([
  'google-ads',
  'social-ads',
  'website-hosting',
  'social-posting',
]);

const ONE_TIME_SLUGS = new Set([
  'local-seo-technical-optimization',
  'technical-setup',
]);

export type ALaCarteLineItem = {
  quantity: 1;
  price_data: {
    currency: 'usd';
    unit_amount: number;
    product_data: {
      name: string;
      description?: string;
    };
    recurring?: { interval: 'month' };
  };
};

export type ALaCarteCheckoutPlan =
  | {
      kind: 'citation-link';
      url: string;
      slugs: string[];
    }
  | {
      kind: 'stripe';
      mode: 'payment' | 'subscription';
      slugs: string[];
      services: ALaCarteService[];
      lineItems: ALaCarteLineItem[];
      metadata: {
        bundle_type: 'a_la_carte';
        services: string;
        service_names: string;
        citation_maintenance_day91: 'true' | 'false';
      };
    };

export type ALaCarteCheckoutValidation =
  | { ok: true; slugs: string[]; services: ALaCarteService[] }
  | { ok: false; error: string };

export function validateALaCarteServiceSlugs(
  value: unknown,
): ALaCarteCheckoutValidation {
  if (!Array.isArray(value)) {
    return { ok: false, error: 'Send a list of service slugs.' };
  }
  if (value.length === 0) {
    return { ok: false, error: 'Choose at least one service.' };
  }

  const slugs: string[] = [];
  const seen = new Set<string>();
  for (const item of value) {
    if (typeof item !== 'string' || !item.trim()) {
      return { ok: false, error: 'Each service slug must be a string.' };
    }
    const slug = item.trim();
    if (!getALaCarteService(slug)) {
      return { ok: false, error: 'One or more services are not available.' };
    }
    if (seen.has(slug)) continue;
    seen.add(slug);
    slugs.push(slug);
  }

  if (slugs.length === 0) {
    return { ok: false, error: 'Choose at least one service.' };
  }

  const services = slugs
    .map((slug) => getALaCarteService(slug))
    .filter((service): service is ALaCarteService => Boolean(service));

  return { ok: true, slugs, services };
}

function isMonthlySlug(slug: string): boolean {
  return MONTHLY_SLUGS.has(slug);
}

function lineItemFor(
  service: ALaCarteService,
  citationInMixedBundle: boolean,
): ALaCarteLineItem {
  const monthly = isMonthlySlug(service.slug);
  const citationMixed =
    service.slug === localCitationCampaign.slug && citationInMixedBundle;

  return {
    quantity: 1,
    price_data: {
      currency: 'usd',
      unit_amount: service.initialAmount * 100,
      product_data: {
        name: service.name,
        ...(citationMixed ? { description: CITATION_BUNDLE_NOTE } : {}),
      },
      ...(monthly ? { recurring: { interval: 'month' as const } } : {}),
    },
  };
}

export function buildALaCarteCheckoutPlan(
  slugs: readonly string[],
): ALaCarteCheckoutPlan {
  const validation = validateALaCarteServiceSlugs([...slugs]);
  if (!validation.ok) {
    throw new Error(validation.error);
  }

  const { slugs: validSlugs, services } = validation;
  if (
    validSlugs.length === 1 &&
    validSlugs[0] === localCitationCampaign.slug
  ) {
    return {
      kind: 'citation-link',
      url: checkoutUrlFor(localCitationCampaign),
      slugs: validSlugs,
    };
  }

  const hasMonthly = validSlugs.some((slug) => isMonthlySlug(slug));
  const citationInMixedBundle = validSlugs.includes(localCitationCampaign.slug);
  const lineItems = services.map((service) =>
    lineItemFor(service, citationInMixedBundle),
  );

  for (const service of services) {
    if (
      service.slug !== localCitationCampaign.slug &&
      !isMonthlySlug(service.slug) &&
      !ONE_TIME_SLUGS.has(service.slug)
    ) {
      throw new Error(`No checkout mapping for ${service.slug}`);
    }
  }

  return {
    kind: 'stripe',
    mode: hasMonthly ? 'subscription' : 'payment',
    slugs: validSlugs,
    services,
    lineItems,
    metadata: {
      bundle_type: 'a_la_carte',
      services: validSlugs.join(','),
      service_names: services.map((service) => service.name).join(', '),
      citation_maintenance_day91: citationInMixedBundle ? 'true' : 'false',
    },
  };
}

export function isALaCarteBundleMetadata(
  metadata: { bundle_type?: string | null } | null | undefined,
): boolean {
  return metadata?.bundle_type === 'a_la_carte';
}
