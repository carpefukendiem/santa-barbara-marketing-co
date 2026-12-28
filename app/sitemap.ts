import type { MetadataRoute } from 'next';
import { caseStudies } from '@/data/caseStudies';
import { industries } from '@/data/industries';
import { locations } from '@/data/locations';
import { publishedResources } from '@/data/resources';
import { aLaCarteServices } from '@/data/a-la-carte-services';
import { printServices } from '@/data/printServices';
import { services } from '@/data/services';
import { site } from '@/data/site';
import { pageLastModified } from '@/lib/pageLastmod';
import { isSearchExcludedUrl } from '@/lib/search-exclusions';

function entry(
  path: string,
  priority: number,
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'],
): MetadataRoute.Sitemap[number] {
  const url = path === '/' ? site.url : `${site.url}${path}`;
  return {
    url,
    lastModified: pageLastModified(path),
    changeFrequency,
    priority,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = [
    entry('/', 1, 'weekly'),
    entry('/services', 0.9, 'monthly'),
    entry('/services/print-and-apparel', 0.8, 'monthly'),
    entry('/industries', 0.8, 'monthly'),
    entry('/work', 0.7, 'monthly'),
    entry('/resources', 0.6, 'weekly'),
    entry('/pricing', 0.9, 'monthly'),
    entry('/roi-calculator', 0.8, 'monthly'),
    entry('/compare', 0.8, 'monthly'),
    entry('/get-started', 0.8, 'monthly'),
    entry('/local-lead-plan', 0.8, 'monthly'),
    entry('/about', 0.7, 'monthly'),
    entry('/about/ruben-ruiz', 0.6, 'monthly'),
    entry('/process', 0.7, 'monthly'),
    entry('/contact', 0.7, 'monthly'),
    entry('/faq', 0.7, 'monthly'),
    entry('/book-a-call', 0.9, 'monthly'),
    entry('/service-areas', 0.9, 'monthly'),
    entry('/es', 0.9, 'monthly'),
    entry('/es/diseno-web-santa-barbara', 0.8, 'monthly'),
    entry('/es/seo-local-santa-barbara', 0.8, 'monthly'),
    entry('/santa-barbara-ecommerce-web-design', 0.9, 'monthly'),
    entry('/santa-barbara-google-maps-seo', 0.9, 'monthly'),
    entry('/central-coast-google-ads', 0.8, 'monthly'),
    entry('/santa-maria-google-ads', 0.8, 'monthly'),
    entry('/services/ai-search-optimization', 0.8, 'monthly'),
    entry('/services/ai-implementation', 0.9, 'monthly'),
    entry('/services/ai-automation', 0.9, 'monthly'),
    entry('/services/ai-receptionist', 0.9, 'monthly'),
    entry('/services/ai-workflow-automation', 0.8, 'monthly'),
    entry('/services/ai-agents', 0.8, 'monthly'),
    entry('/services/ai-consulting', 0.8, 'monthly'),
    entry('/santa-barbara-ai-automation', 0.9, 'monthly'),
    entry('/services/ai-receptionist-home-services', 0.8, 'monthly'),
    entry('/services/ai-dental-med-spa', 0.8, 'monthly'),
    entry('/services/ai-law-firm-intake', 0.8, 'monthly'),
    entry('/services/ai-auto-repair-shops', 0.8, 'monthly'),
    entry('/ventura-ai-automation', 0.8, 'monthly'),
    entry('/services/ai-receptionist-vs-answering', 0.8, 'monthly'),
    entry('/services/ai-chat', 0.8, 'monthly'),
    entry('/services/content-marketing', 0.8, 'monthly'),
    entry('/walk-in-websites', 0.8, 'monthly'),
    entry('/privacy-policy', 0.1, 'yearly'),
    entry('/terms', 0.1, 'yearly'),
    entry('/accessibility', 0.1, 'yearly'),
  ];

  const serviceEntries = [
    ...services
      .filter((service) => service.slug !== 'meta-ads')
      .map((service) => entry(`/services/${service.slug}`, 0.8, 'monthly')),
    ...printServices.map((service) =>
      entry(`/services/${service.slug}`, 0.8, 'monthly'),
    ),
    ...aLaCarteServices.map((service) =>
      entry(service.href, 0.8, 'monthly'),
    ),
  ];

  const locationEntries = locations.map((location) =>
    entry(
      `/${location.slug}`,
      location.pageType === 'overview' ? 0.9 : 0.8,
      'monthly',
    ),
  );

  const industryEntries = industries.map((industry) =>
    entry(`/industries/${industry.slug}`, 0.8, 'monthly'),
  );

  const highTicketIndustryEntries = [
    entry('/industries/auto-dealerships-car-rentals', 0.8, 'monthly'),
    entry('/industries/tree-service', 0.8, 'monthly'),
    entry('/industries/pool-service', 0.8, 'monthly'),
    entry('/industries/painters', 0.8, 'monthly'),
    entry('/industries/catering', 0.8, 'monthly'),
  ];

  const workEntries = caseStudies
    .filter((study) => !study.isPlaceholder)
    .map((study) => entry(`/work/${study.slug}`, 0.8, 'monthly'));

  const resourceEntries = publishedResources.map((resource) =>
    entry(`/resources/${resource.slug}`, 0.6, 'monthly'),
  );

  const seen = new Set<string>();
  return [
    ...staticEntries,
    ...serviceEntries,
    ...locationEntries,
    ...industryEntries,
    ...highTicketIndustryEntries,
    ...workEntries,
    ...resourceEntries,
  ].filter((item) => {
    if (isSearchExcludedUrl(item.url) || seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });
}
