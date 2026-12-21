import { AlaCarteServicePage } from '@/components/a-la-carte/AlaCarteServicePage';
import { websiteHosting } from '@/data/a-la-carte-services';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: websiteHosting.metaTitle,
  description: websiteHosting.metaDescription,
  path: websiteHosting.href,
});

export default function WebsiteHostingRoute() {
  return <AlaCarteServicePage service={websiteHosting} />;
}
