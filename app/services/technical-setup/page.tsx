import { AlaCarteServicePage } from '@/components/a-la-carte/AlaCarteServicePage';
import { technicalSetup } from '@/data/a-la-carte-services';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: technicalSetup.metaTitle,
  description: technicalSetup.metaDescription,
  path: technicalSetup.href,
});

export default function TechnicalSetupRoute() {
  return <AlaCarteServicePage service={technicalSetup} />;
}
