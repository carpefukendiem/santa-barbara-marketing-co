import { AlaCarteServicePage } from '@/components/a-la-carte/AlaCarteServicePage';
import { localSeoTechnicalOptimization } from '@/data/a-la-carte-services';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: localSeoTechnicalOptimization.metaTitle,
  description: localSeoTechnicalOptimization.metaDescription,
  path: localSeoTechnicalOptimization.href,
});

export default function LocalSeoTechnicalOptimizationRoute() {
  return <AlaCarteServicePage service={localSeoTechnicalOptimization} />;
}
