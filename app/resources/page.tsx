import { DualCta } from '@/components/pages/DualCta';
import { Heading } from '@/components/ui/Heading';
import { PageHero } from '@/components/ui/PageHero';
import { ResourceFilter } from '@/components/resources/ResourceFilter';
import { IntentNotes } from '@/components/seo/IntentNotes';
import { JsonLd } from '@/components/seo/JsonLd';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { publishedResources, type Resource } from '@/data/resources';
import { breadcrumbSchema, webPageSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { readingTimeLabel } from '@/lib/utils';

export const metadata = buildMetadata({
  title: 'Marketing Resources for 805 Businesses',
  description:
    'Practical marketing guides for Santa Barbara County businesses covering Local SEO, Google Ads, website costs, and AI search. Written for local owners.',
  path: '/resources',
});

function resourceText(resource: Resource): string {
  return resource.body
    .map((block) => {
      if (block.type === 'p') return block.html;
      if (block.type === 'h2' || block.type === 'h3' || block.type === 'blockquote') {
        return block.text;
      }
      if (block.type === 'ul' || block.type === 'takeaways') return block.items.join(' ');
      return '';
    })
    .join(' ');
}

export default function ResourcesPage() {
  const items = publishedResources.map((resource) => ({
    slug: resource.slug,
    title: resource.title,
    excerpt: resource.excerpt,
    category: resource.category,
    readTime: readingTimeLabel(resourceText(resource)),
  }));

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: '/resources',
            name: 'Marketing Resources for 805 Businesses',
            description:
              'Practical marketing guides for Santa Barbara County businesses covering Local SEO, Google Ads, website costs, and AI search. Written for owners.',
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Resources', path: '/resources' },
          ]),
        ]}
      />
      <PageHero
        variant="simple"
        eyebrow="Library"
        title="Marketing resources for Santa Barbara County businesses"
        subhead="Practical writing on Local SEO, Google Ads, websites, and AI search in the 805. No ranking promises. No invented case studies. Articles marked planned are on the roadmap and are not listed here until they are actually written."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Resources' },
        ]}
      />
      <IntentNotes path="/resources" />
      <Section bg="white">
        <Reveal>
          <h2 className="font-display text-3xl text-navy">Published guides</h2>
          <div className="mt-6">
            <ResourceFilter items={items} />
          </div>
        </Reveal>
      </Section>
      <Section bg="sand">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-start">
            <div>
              <Eyebrow>Next step</Eyebrow>
              <Heading className="mt-4">
                Get a plan for your listing and your pages
              </Heading>
              <p className="mt-5 max-w-[52ch] text-lg text-ink">
                The articles explain how the market works. A 20-minute call applies
                that to your Google Business Profile, your site, and the
                searches you can actually win.
              </p>
              <div className="mt-8">
                <DualCta />
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
