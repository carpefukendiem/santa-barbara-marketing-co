import { AlaCarteServicePage } from '@/components/a-la-carte/AlaCarteServicePage';
import { socialPosting } from '@/data/a-la-carte-services';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: socialPosting.metaTitle,
  description: socialPosting.metaDescription,
  path: socialPosting.href,
});

export default function SocialPostingRoute() {
  return <AlaCarteServicePage service={socialPosting} />;
}
