import { notFound } from 'next/navigation';
import { IndustryPageContent } from '@/components/sections/IndustryPageContent';
import { JsonLd } from '@/components/seo/JsonLd';
import { getIndustry, industries } from '@/data/industries';
import { wave1IndustryPage } from '@/data/wave1PageThemes';
import {
  breadcrumbSchema,
  faqPageSchema,
  industryServiceName,
  serviceSchema,
  webPageSchema,
} from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/utils';

type Props = {
  params: Promise<{ slug: string }>;
};

const DEDICATED_INDUSTRY_SLUGS = new Set([
  'junk-removal',
  'portable-restroom-rental',
  'solar',
  'holiday-lighting',
  'physical-therapy',
  'veterinarians',
  'vacation-rentals',
  'auto-body',
  'financial-advisors',
  'wineries',
  'auto-dealerships-car-rentals',
  'tree-service',
  'pool-service',
  'painters',
  'catering',
]);

export function generateStaticParams() {
  return industries
    .filter((industry) => !DEDICATED_INDUSTRY_SLUGS.has(industry.slug))
    .map((industry) => ({ slug: industry.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  const wave1 = wave1IndustryPage(industry.slug);
  return buildMetadata({
    title: industry.metaTitle,
    description: industry.metaDescription,
    path: `/industries/${industry.slug}`,
    image: wave1?.image.src,
    imageWidth: wave1?.image.width,
    imageHeight: wave1?.image.height,
  });
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const parent = industry.parent ? getIndustry(industry.parent) : undefined;
  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'Industries', path: '/industries' },
    ...(parent
      ? [{ name: parent.name, path: `/industries/${parent.slug}` }]
      : []),
    { name: industry.name, path: `/industries/${industry.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: `/industries/${industry.slug}`,
            name: industry.metaTitle,
            description: industry.metaDescription,
          }),
          breadcrumbSchema(breadcrumbItems),
          serviceSchema({
            name: industryServiceName(industry.name),
            serviceType: industry.name,
            description: industry.metaDescription,
            url: absoluteUrl(`/industries/${industry.slug}`),
          }),
          faqPageSchema(industry.faqs),
        ]}
      />
      <IndustryPageContent industry={industry} />
    </>
  );
}
