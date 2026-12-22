import { LocalCitationCampaignPage } from '@/components/a-la-carte/LocalCitationCampaignPage';
import { localCitationCampaign } from '@/data/a-la-carte-services';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: localCitationCampaign.metaTitle,
  description: localCitationCampaign.metaDescription,
  path: localCitationCampaign.href,
});

export default function LocalCitationCampaignRoute() {
  return <LocalCitationCampaignPage />;
}
