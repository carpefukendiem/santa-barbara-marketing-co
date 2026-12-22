import { AlaCarteServicePage } from '@/components/a-la-carte/AlaCarteServicePage';
import { socialAdsManagement } from '@/data/a-la-carte-services';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: socialAdsManagement.metaTitle,
  description: socialAdsManagement.metaDescription,
  path: socialAdsManagement.href,
});

export default function SocialAdsRoute() {
  return <AlaCarteServicePage service={socialAdsManagement} />;
}
