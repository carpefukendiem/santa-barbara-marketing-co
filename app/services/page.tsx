import { buildMetadata } from '@/lib/seo';
import { ServicesOverview } from '@/components/sections/ServicesOverview';

export const metadata = buildMetadata({
  title: 'Digital Marketing Services in Santa Barbara',
  description:
    'Full-service digital marketing in Santa Barbara: Local SEO, websites, Google Ads, and follow-up as one system, not five vendors. Book a 20-Minute Call.',
  path: '/services',
});

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const { checkout } = await searchParams;
  return <ServicesOverview checkoutCanceled={checkout === 'canceled'} />;
}
