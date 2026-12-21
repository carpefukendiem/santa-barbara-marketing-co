import { ClarityHomepageVariant } from '@/components/analytics/ClarityHomepageVariant';
import { HomeStudio } from '@/components/sections/HomeStudio';
import { IntentNotes } from '@/components/seo/IntentNotes';
import { JsonLd } from '@/components/seo/JsonLd';
import { HOMEPAGE_TITLE } from '@/lib/homepageMeta';
import { faqPageSchema, webPageSchema } from '@/lib/schema';
import { homepageFaqs } from '@/data/faqs';
import {
  getHomepageCopy,
  type HomepageVariantId,
} from '@/data/homepage-variants';

export function HomePageContent({ variant }: { variant: HomepageVariantId }) {
  const copy = getHomepageCopy(variant);

  return (
    <>
      <ClarityHomepageVariant variant={variant} />
      <JsonLd
        data={[
          webPageSchema({
            path: '/',
            name: HOMEPAGE_TITLE,
            description:
              'Marketing agency based in Santa Barbara, serving all of Santa Barbara County. The Local Lead Plan is $297/mo.',
          }),
          faqPageSchema(homepageFaqs),
        ]}
      />
      <HomeStudio copy={copy} />
      <IntentNotes path="/" />
    </>
  );
}
