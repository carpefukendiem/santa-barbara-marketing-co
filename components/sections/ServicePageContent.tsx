import { FAQAccordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';
import { NumberedList } from '@/components/ui/NumberedList';
import { PageHero } from '@/components/ui/PageHero';
import { Prose } from '@/components/ui/Prose';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { MarketSketch } from '@/components/graphics/MarketSketch';
import {
  Batch3Photo,
  EcommerceBody3Credit,
} from '@/components/site-audit/Batch3Photos';
import { MoneyPhotoHero, PhotoSplit } from '@/components/site-audit/MoneyPhotoHero';
import { DualCta } from '@/components/pages/DualCta';
import { ThemedPage } from '@/components/pages/ThemedPage';
import { CtaBand } from '@/components/sections/CtaBand';
import { PlanLinks } from '@/components/seo/PlanLinks';
import type { MarketSketchVariant } from '@/data/sketches';
import { AnswerFirst } from '@/components/seo/AnswerFirst';
import { IntentNotes } from '@/components/seo/IntentNotes';
import { JsonLd } from '@/components/seo/JsonLd';
import { Eyebrow } from '@/components/ui/Eyebrow';
import {
  FREDS_CASE_STUDY_PATH,
  fredsCaseStudyPublished,
} from '@/data/fredsUpholsteryCaseStudy';
import { getLocation } from '@/data/locations';
import { standardPrimaryCta, standardSecondaryCta } from '@/data/navigation';
import { getResource, resourceCategoryLabels, type Resource } from '@/data/resources';
import { getService, serviceHref, type Service } from '@/data/services';
import { wave1ServicePage } from '@/data/wave1PageThemes';
import { pricingPlan } from '@/data/pricing';
import {
  breadcrumbSchema,
  faqPageSchema,
  serviceSchema,
  webPageSchema,
} from '@/lib/schema';
import { accentWord, absoluteUrl } from '@/lib/utils';
import Link from 'next/link';

const serviceSketch: Partial<Record<string, MarketSketchVariant>> = {
  'google-ads': 'ads',
  'google-business-profile': 'maps',
  'website-maintenance': 'hosting',
  'ecommerce-websites': 'store',
  'web-design': 'website',
  'meta-ads': 'ads',
};

function paragraphs(text: string): string[] {
  return text
    .split(/\n\n+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

function problemCopy(paragraph: string) {
  const match = paragraph.match(
    /^(.*)\[([^\]]+)\]\((\/local-ai-search-statistics(?:#[a-z0-9-]+)?)\)(.*)$/,
  );
  if (!match || match[2] == null || match[3] == null) return paragraph;
  return (
    <>
      {match[1] ?? ''}
      <Link href={match[3]}>{match[2]}</Link>
      {match[4] ?? ''}
    </>
  );
}

export function ServicePageContent({ service }: { service: Service }) {
  const problemParagraphs = paragraphs(service.problemFraming);
  const relatedServices = service.relatedServices
    .map((slug) => getService(slug))
    .filter((item): item is Service => Boolean(item))
    .slice(0, 3);

  const relatedResources = service.relatedResources
    .map((slug) => getResource(slug))
    .filter((item): item is Resource => item != null && item.status === 'published')
    .slice(0, 4);

  const locationItems = service.relatedLocations
    .map((slug) => getLocation(slug))
    .filter((item): item is NonNullable<ReturnType<typeof getLocation>> =>
      Boolean(item),
    )
    .slice(0, 7)
    .map((location) => {
      const relevance = location.serviceRelevance.find(
        (entry) => entry.service === service.slug,
      );
      return {
        location,
        why:
          relevance?.why ??
          `${service.shortName} for businesses that actually trade in ${location.city}, written for this market rather than a swapped city name.`,
      };
    });

  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: service.shortName },
  ];
  const wave1 = wave1ServicePage(service.slug);
  const ecommercePhotos = service.slug === 'ecommerce-websites';
  const gbpPhotos = service.slug === 'google-business-profile';
  const photoPage = ecommercePhotos || gbpPhotos;
  const includedItems = service.whatsIncluded.map((item, index) => ({
    index: index + 1,
    name: item.title,
    description: item.body,
  }));

  return (
    <ThemedPage theme={wave1?.theme}>
      <JsonLd
        data={[
          webPageSchema({
            path: `/services/${service.slug}`,
            name: service.metaTitle,
            description: service.metaDescription,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.shortName, path: `/services/${service.slug}` },
          ]),
          serviceSchema({
            name: service.name,
            serviceType: service.shortName,
            description: service.metaDescription,
            url: absoluteUrl(`/services/${service.slug}`),
          }),
          faqPageSchema(service.faqs),
        ]}
      />

      {photoPage ? (
        <MoneyPhotoHero
          slot={ecommercePhotos ? 'ecommerceHero' : 'gbpHero'}
          title={service.h1}
          lede={service.heroLede}
          breadcrumbs={crumbs}
          credit={gbpPhotos}
        />
      ) : (
        <PageHero
          variant={wave1 ? 'photo' : 'simple'}
          eyebrow={service.eyebrow}
          title={service.h1}
          accent={accentWord(service.h1)}
          subhead={service.heroLede}
          breadcrumbs={crumbs}
          image={wave1?.image}
          proof={Boolean(wave1)}
          theme={wave1?.theme}
          primaryCta={standardPrimaryCta}
          secondaryCta={standardSecondaryCta}
        />
      )}

      <AnswerFirst
        comfortable={photoPage}
        answer={`${service.shortName} from Santa Barbara Marketing Co for businesses across Santa Barbara County. Part of The Local Lead Plan at $${pricingPlan.monthlyAmount}/mo, or scoped on its own after a 20-Minute Call.`}
      />
      <IntentNotes path={`/services/${service.slug}`} />

      {service.slug === 'ai-automation' ? (
        <Section className="!py-10">
          <p className="max-w-3xl text-lg leading-[1.6] text-ink">
            Need the broader done-for-you build across calls, quotes, inbox, and
            a company assistant trained on your SOPs? See{' '}
            <Link
              href="/services/ai-implementation"
              className="font-medium text-tile underline underline-offset-4 hover:text-navy"
            >
              AI implementation
            </Link>
            .
          </p>
        </Section>
      ) : null}

      {fredsCaseStudyPublished && service.slug === 'local-seo' ? (
        <Section className="!py-10">
          <p className="max-w-3xl text-lg leading-[1.6] text-ink">
            See how Fred&apos;s Upholstery ranks #1 on Google Maps for boat
            upholstery in Santa Barbara.{' '}
            <Link
              href={FREDS_CASE_STUDY_PATH}
              className="font-medium text-tile underline underline-offset-4 hover:text-navy"
            >
              Read the Fred&apos;s Upholstery case study
            </Link>
            .
          </p>
        </Section>
      ) : null}

      <Section>
        <Reveal>
          <Eyebrow>What you get</Eyebrow>
          <Heading className="mt-4">What&apos;s included</Heading>
          {ecommercePhotos ? (
            <>
              <PhotoSplit photoFirst photo={<Batch3Photo slot="ecommerceBody1" />}>
                <NumberedList className="mt-10" items={includedItems.slice(0, 1)} />
              </PhotoSplit>
              <NumberedList className="mt-2" items={includedItems.slice(1)} />
            </>
          ) : (
            <NumberedList className="mt-10" items={includedItems} />
          )}
        </Reveal>
      </Section>

      {service.process.length > 0 ? (
        <Section bg="tile">
          <Reveal>
            <Eyebrow dark>How it works</Eyebrow>
            <Heading className="mt-4 !text-cream">Four steps, then we measure</Heading>
            {gbpPhotos ? (
              <>
                <PhotoSplit photoFirst photo={<Batch3Photo slot="gbpBody1" />}>
                  <div className="mt-12 grid gap-10">
                    {service.process.slice(0, 1).map((step, index) => (
                      <div key={step.title} className="border-l border-cream/30 pl-6">
                        <p className="font-display text-8xl font-light text-cream/75">
                          {String(index + 1).padStart(2, '0')}
                        </p>
                        <h3 className="mt-2 font-display text-3xl text-cream">{step.title}</h3>
                        <p className="mt-3 text-[17px] leading-[1.6] text-cream">{step.body}</p>
                      </div>
                    ))}
                  </div>
                </PhotoSplit>
                <div className="mt-12 grid gap-10 md:grid-cols-2">
                  {service.process.slice(1).map((step, index) => (
                    <div key={step.title} className="border-l border-cream/30 pl-6">
                      <p className="font-display text-8xl font-light text-cream/75">
                        {String(index + 2).padStart(2, '0')}
                      </p>
                      <h3 className="mt-2 font-display text-3xl text-cream">{step.title}</h3>
                      <p className="mt-3 text-[17px] leading-[1.6] text-cream">{step.body}</p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                {service.process.map((step, index) => (
                  <div key={step.title} className="border-l border-cream/30 pl-6">
                    <p className="font-display text-8xl font-light text-cream/75">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-2 font-display text-3xl text-cream">{step.title}</h3>
                    <p className="mt-3 leading-[1.6] text-cream">{step.body}</p>
                  </div>
                ))}
              </div>
            )}
          </Reveal>
        </Section>
      ) : null}

      <Section>
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Eyebrow>The problem</Eyebrow>
              <Prose className="mt-4">
              <h2>What this work is actually for</h2>
              {problemParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{problemCopy(paragraph)}</p>
              ))}
            </Prose>
            {ecommercePhotos ? (
              <div className="mt-8">
                <Batch3Photo slot="ecommerceBody2" />
              </div>
            ) : null}
            {gbpPhotos ? (
              <div className="mt-8 lg:hidden">
                <Batch3Photo slot="gbpBody2" />
              </div>
            ) : null}
            <Prose className="mt-4">
              <h2>What you can expect</h2>
              <ul>
                {service.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
              <p>
                This is a description of the work, not a ranking or revenue promise.
                Ads can produce calls once tracking is in place. A marketing site is
                typically live in 30 days once we have your logins, photos and content.
                Local SEO usually takes three to six months before Map Pack movement
                is meaningful. We will tell you which of those clocks applies before
                you start.
              </p>
              {service.pricingNote ? (
                <>
                  <h2>What drives the number</h2>
                  <p>{service.pricingNote}</p>
                </>
              ) : null}
            </Prose>
            {serviceSketch[service.slug] && !photoPage ? (
              <div className="mt-10">
                <MarketSketch
                  variant={serviceSketch[service.slug] as MarketSketchVariant}
                  caption={`${service.shortName} in plain pieces. Pricing and the office phone are on this page, not in the drawing.`}
                />
              </div>
            ) : null}
            <PlanLinks topic={service.shortName} />
            </div>
            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="lg:sticky lg:top-28">
                {gbpPhotos ? (
                  <div className="mb-8 hidden lg:block">
                    <Batch3Photo slot="gbpBody2" />
                  </div>
                ) : null}
                {relatedServices.length > 0 ? (
                  <>
                    <p className="border-t-2 border-tile pt-4 font-mono text-[13px] uppercase tracking-[0.12em] text-stone">
                      Related services
                    </p>
                    <ul className="mt-4 space-y-3">
                      {relatedServices.map((related) => (
                        <li key={related.slug}>
                          <Link
                            href={serviceHref(related.slug)}
                            className="tap-link font-display text-xl text-ink"
                          >
                            {related.shortName}
                          </Link>
                          <p className={photoPage ? 'mt-1 text-[17px] text-stone' : 'mt-1 text-sm text-stone'}>
                            {related.cardBlurb}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
                <div className="mt-8">
                  <DualCta className="flex flex-col items-start gap-4" />
                </div>
              </div>
            </aside>
          </div>
        </Reveal>
      </Section>

      {locationItems.length > 0 ? (
        <Section bg="sand">
          <Reveal>
            <Eyebrow>Where we do this</Eyebrow>
            <Heading className="mt-4">
              Santa Barbara County, named as it actually is
            </Heading>
            {gbpPhotos ? (
              <div className="mt-10">
                <Batch3Photo slot="gbpBody3" />
              </div>
            ) : null}
            {ecommercePhotos ? (
              <>
              <PhotoSplit
                photo={
                  <div>
                    <Batch3Photo slot="ecommerceBody3" />
                    <EcommerceBody3Credit />
                  </div>
                }
              >
                <div className="mt-12 grid gap-8">
                  {locationItems.slice(0, 2).map(({ location, why }) => (
                    <div key={location.slug} className="border-t-2 border-tile pt-6">
                      <h3 className="font-display text-3xl">{location.city}</h3>
                      <p className="mt-3 text-[17px] text-stone">{why}</p>
                      <div className="mt-5">
                        <Button variant="ghost" href={`/${location.slug}`}>
                          {location.h1}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </PhotoSplit>
              <div className="mt-12 grid gap-8 sm:grid-cols-2">
                {locationItems.slice(2).map(({ location, why }) => (
                  <div key={location.slug} className="border-t-2 border-tile pt-6">
                    <h3 className="font-display text-3xl">{location.city}</h3>
                    <p className="mt-3 text-[17px] text-stone">{why}</p>
                    <div className="mt-5">
                      <Button variant="ghost" href={`/${location.slug}`}>
                        {location.h1}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              </>
            ) : (
            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {locationItems.map(({ location, why }) => (
                <div key={location.slug} className="border-t-2 border-tile pt-6">
                  <h3 className="font-display text-3xl">{location.city}</h3>
                  <p className={photoPage ? 'mt-3 text-[17px] text-stone' : 'mt-3 text-stone'}>{why}</p>
                  <div className="mt-5">
                    <Button variant="ghost" href={`/${location.slug}`}>
                      {location.h1}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            )}
          </Reveal>
        </Section>
      ) : null}

      {service.faqs.length > 0 ? (
        <Section bg="sand">
          <Reveal>
            <Eyebrow>Questions</Eyebrow>
            <Heading className="mt-4">{service.shortName} FAQs</Heading>
            <FAQAccordion className="mt-10" items={service.faqs} />
          </Reveal>
        </Section>
      ) : null}

      <CtaBand
        heading={`Ready to talk about ${service.shortName.toLowerCase()}?`}
        subline="Get started, or schedule a call. A person looks at your visibility first."
      />

      {relatedResources.length > 0 ? (
        <Section bg="white">
          <Reveal>
            <Eyebrow>Reading</Eyebrow>
            <Heading className="mt-4">Related resources</Heading>
            <div className="mt-12 space-y-0">
              {relatedResources.map((resource) => (
                <div key={resource.slug} className="border-t border-rule py-7">
                  <p className="font-mono text-[13px] uppercase tracking-[0.12em] text-stone">
                    {resourceCategoryLabels[resource.category]}
                  </p>
                  <h3 className="mt-3 font-display text-3xl">
                    <Link
                      href={`/resources/${resource.slug}`}
                      className={photoPage ? 'inline-flex min-h-[44px] items-center' : undefined}
                    >
                      {resource.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-stone">{resource.excerpt}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Section>
      ) : null}
    </ThemedPage>
  );
}
