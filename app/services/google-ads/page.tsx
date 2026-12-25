import { AlaCarteServicePage } from '@/components/a-la-carte/AlaCarteServicePage';
import { googleAdsManagement } from '@/data/a-la-carte-services';
import { wave1ServicePage } from '@/data/wave1PageThemes';
import { buildMetadata } from '@/lib/seo';

const wave1 = wave1ServicePage('google-ads');

export const metadata = buildMetadata({
  title: googleAdsManagement.metaTitle,
  description: googleAdsManagement.metaDescription,
  path: googleAdsManagement.href,
  image: wave1?.image.src,
  imageWidth: wave1?.image.width,
  imageHeight: wave1?.image.height,
});

export default function GoogleAdsManagementRoute() {
  return <AlaCarteServicePage service={googleAdsManagement} />;
}
