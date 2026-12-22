import { AlaCarteServicePage } from '@/components/a-la-carte/AlaCarteServicePage';
import { googleAdsManagement } from '@/data/a-la-carte-services';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: googleAdsManagement.metaTitle,
  description: googleAdsManagement.metaDescription,
  path: googleAdsManagement.href,
});

export default function GoogleAdsManagementRoute() {
  return <AlaCarteServicePage service={googleAdsManagement} />;
}
