import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin } from 'lucide-react';
import { MarketSketch } from '@/components/graphics/MarketSketch';
import { ComparisonTable } from '@/components/pages/ComparisonTable';
import { DualCta } from '@/components/pages/DualCta';
import { CtaBand } from '@/components/sections/CtaBand';
import { AnswerFirst } from '@/components/seo/AnswerFirst';
import { PlanLinks } from '@/components/seo/PlanLinks';
import { ClientProof } from '@/components/work/ClientProof';
import { JsonLd } from '@/components/seo/JsonLd';
import { FAQAccordion } from '@/components/ui/Accordion';
import { BodyVisualSection } from '@/components/ui/EditorialFigure';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { IconCircle } from '@/components/ui/IconCircle';
import { LocationCard } from '@/components/ui/LocationCard';
import { PageHero } from '@/components/ui/PageHero';
import { PageScrollProgress } from '@/components/ui/PageScrollProgress';
import { Prose } from '@/components/ui/Prose';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { StaggerReveal } from '@/components/ui/StaggerReveal';
import cityPageStyles from '@/components/ui/city-page-motion.module.css';
import { getIndustry } from '@/data/industries';
import { locationBodyVisuals } from '@/data/inbodyVisuals';
import { getLocation, locationCardImage, overviewLocations, type Location } from '@/data/locations';
import { standardPrimaryCta, standardSecondaryCta } from '@/data/navigation';
import { pricingPlan } from '@/data/pricing';
import { getService, serviceHref } from '@/data/services';
import {
  breadcrumbSchema,
  faqPageSchema,
  locationServiceName,
  serviceSchema,
  webPageSchema,
} from '@/lib/schema';
import { IntentNotes } from '@/components/seo/IntentNotes';
import { pageBusinessSchema } from '@/lib/pageNap';
import { buildMetadata, languageAlternates } from '@/lib/seo';
import { accentWord, absoluteUrl } from '@/lib/utils';

const NEW_CITY_SLUGS = new Set([
  'santa-ynez-valley-seo',
  'carpinteria-web-design',
  'lompoc-web-design',
  'san-luis-obispo-web-design',
  'san-luis-obispo-digital-marketing',
]);

const PROOF_HERO_SLUGS = new Set([
  ...NEW_CITY_SLUGS,
  'santa-barbara-seo',
  'santa-barbara-web-design',
  'santa-barbara-digital-marketing',
  'santa-barbara-google-ads',
  'santa-barbara-social-media',
  'santa-barbara-advertising-agency',
  'goleta-seo',
  'goleta-web-design',
  'goleta-digital-marketing',
  'goleta-google-ads',
  'central-coast-marketing',
  'san-luis-obispo-seo',
  'montecito-seo',
  'montecito-web-design',
  'montecito-digital-marketing',
  'carpinteria-seo',
  'carpinteria-digital-marketing',
  'santa-maria-seo',
  'santa-maria-web-design',
  'santa-maria-digital-marketing',
  'santa-ynez-valley-digital-marketing',
  'santa-ynez-valley-web-design',
  'lompoc-seo',
  'lompoc-digital-marketing',
  'ventura-digital-marketing',
  'ventura-seo',
  'ventura-web-design',
  'ojai-digital-marketing',
  'paso-robles-digital-marketing',
  'solvang-digital-marketing',
]);

const santaBarbaraNav = [
  { slug: 'santa-barbara-digital-marketing', label: 'Overview' },
  { slug: 'santa-barbara-seo', label: 'SEO' },
  { slug: 'santa-barbara-web-design', label: 'Web Design' },
  { slug: 'santa-barbara-google-ads', label: 'Google Ads' },
  { slug: 'santa-barbara-social-media', label: 'Social Media' },
] as const;

const serviceTypeLabel: Record<Location['pageType'], string> = {
  overview: 'Digital Marketing',
  seo: 'Search Engine Optimization',
  'web-design': 'Web Design',
  'google-ads': 'Google Ads',
  'social-media': 'Social Media Marketing',
  advertising: 'Advertising',
};

const LOCATION_LANGUAGE_PAIRS: Record<string, { en: string; es: string }> = {
  'santa-barbara-web-design': {
    en: '/santa-barbara-web-design',
    es: '/es/diseno-web-santa-barbara',
  },
  'santa-barbara-seo': {
    en: '/santa-barbara-seo',
    es: '/es/seo-local-santa-barbara',
  },
};

const taglines: Record<string, string> = {
  'santa-barbara-digital-marketing': 'Santa Barbara marketing agency',
  'goleta-digital-marketing': 'Goleta digital marketing',
  'goleta-seo': 'Goleta SEO company',
  'goleta-web-design': 'Goleta web design',
  'goleta-google-ads': 'Goleta Google Ads',
  'montecito-digital-marketing': 'Montecito digital marketing',
  'montecito-seo': 'Montecito SEO',
  'carpinteria-digital-marketing': 'Carpinteria digital marketing',
  'santa-maria-digital-marketing': 'Santa Maria digital marketing',
  'lompoc-digital-marketing': 'Lompoc digital marketing',
  'santa-ynez-valley-digital-marketing': 'Santa Ynez Valley digital marketing',
  'santa-ynez-valley-seo': 'Santa Ynez Valley SEO',
  'san-luis-obispo-digital-marketing': 'San Luis Obispo digital marketing',
  'san-luis-obispo-seo': 'San Luis Obispo SEO',
  'central-coast-marketing': 'Central Coast marketing',
  'santa-barbara-seo': 'Santa Barbara SEO',
  'ventura-digital-marketing': 'Ventura digital marketing',
  'ventura-seo': 'Ventura SEO company',
  'ventura-web-design': 'Ventura web design',
  'ojai-digital-marketing': 'Ojai digital marketing',
  'paso-robles-digital-marketing': 'Paso Robles digital marketing',
  'solvang-digital-marketing': 'Solvang digital marketing',
};

function paragraphs(text: string): string[] {
  return text
    .split(/\n\n+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

export function generateLocationMetadata(slug: string): Metadata {
  const location = getLocation(slug);
  if (!location) {
    return buildMetadata({
      title: 'Location',
      description:
        'Digital marketing for Santa Barbara County businesses. Local SEO, websites, and Google Ads for the South Coast.',
      path: `/${slug}`,
      noIndex: true,
    });
  }
  const languagePair = LOCATION_LANGUAGE_PAIRS[slug];
  return buildMetadata({
    title: location.metaTitle,
    description: location.metaDescription,
    path: `/${slug}`,
    image: PROOF_HERO_SLUGS.has(slug) ? location.heroImage.src : undefined,
    imageWidth: PROOF_HERO_SLUGS.has(slug) ? location.heroImage.width : undefined,
    imageHeight: PROOF_HERO_SLUGS.has(slug) ? location.heroImage.height : undefined,
    languages: languagePair
      ? languageAlternates(languagePair.en, languagePair.es)
      : undefined,
  });
}

function SantaBarbaraSubnav({ currentSlug }: { currentSlug: string }) {
  return (
    <nav aria-label="Santa Barbara pages" className="border-b border-rule bg-cream">
      <div className="mx-auto flex max-w-[1440px] flex-wrap gap-2 px-6 py-4 lg:px-14">
        {santaBarbaraNav.map((item) => {
          const current = item.slug === currentSlug;
          return (
            <Link
              key={item.slug}
              href={`/${item.slug}`}
              aria-current={current ? 'page' : undefined}
              className={
                current
                  ? 'inline-flex rounded-full bg-navy px-4 py-2 text-sm text-white'
                  : 'inline-flex rounded-full border border-navy/15 px-4 py-2 text-sm text-navy hover:bg-navy hover:text-white'
              }
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function LocationPageContent({ slug }: { slug: string }) {
  const location = getLocation(slug);
  if (!location) {
    notFound();
  }

  const introParagraphs = paragraphs(location.intro);
  const marketParagraphs = paragraphs(location.marketProfile);
  const bodyVisuals = locationBodyVisuals(location.slug);
  const isSantaBarbara = location.city === 'Santa Barbara';
  const placeLabel =
    location.slug === 'central-coast-marketing' ? 'the Central Coast' : location.city;
  const isOverview = location.pageType === 'overview';

  const crumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Service Areas', href: '/service-areas' },
    ...(isSantaBarbara && !isOverview
      ? [{ label: 'Santa Barbara', href: '/santa-barbara-digital-marketing' }]
      : []),
    { label: NEW_CITY_SLUGS.has(location.slug) ? location.metaTitle : location.h1 },
  ];

  const crumbSchema = [
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas' },
    ...(isSantaBarbara && !isOverview
      ? [
          {
            name: 'Santa Barbara',
            path: '/santa-barbara-digital-marketing',
          },
        ]
      : []),
    {
      name: NEW_CITY_SLUGS.has(location.slug) ? location.metaTitle : location.h1,
      path: `/${location.slug}`,
    },
  ];

  const pageUrl = absoluteUrl(`/${location.slug}`);
  const cityArea = [
    {
      type: location.city === 'Montecito' ? 'Place' : 'City',
      name: `${location.city}, CA`,
    },
  ];

  const pageSchema = serviceSchema({
    name: locationServiceName({
      slug: location.slug,
      city: location.city,
      pageType: location.pageType,
      h1: location.h1,
    }),
    serviceType: serviceTypeLabel[location.pageType],
    description: location.metaDescription,
    url: pageUrl,
    areaServed: cityArea,
  });

  const locationServices = location.serviceRelevance
    .map((entry) => {
      const service = getService(entry.service);
      if (!service) return null;
      return { service, why: entry.why };
    })
    .filter(
      (item): item is { service: NonNullable<ReturnType<typeof getService>>; why: string } =>
        Boolean(item),
    )
    .slice(0, 6);

  const locationIndustries = location.dominantIndustries
    .map((industrySlug) => getIndustry(industrySlug))
    .filter((item): item is NonNullable<ReturnType<typeof getIndustry>> =>
      Boolean(item),
    );

  const otherAreas = location.nearbyCardSlugs
    ? location.nearbyCardSlugs.flatMap((slug) => {
        const area = getLocation(slug);
        return area ? [area] : [];
      })
    : overviewLocations.filter((item) => item.city !== location.city);

  return (
    <>
      <PageScrollProgress />
      <JsonLd
        data={[
          webPageSchema({
            path: `/${location.slug}`,
            name: location.metaTitle,
            description: location.metaDescription,
          }),
          breadcrumbSchema(crumbSchema),
          pageSchema,
          faqPageSchema(location.faqs),
          ...(NEW_CITY_SLUGS.has(location.slug)
            ? [
                pageBusinessSchema({
                  url: pageUrl,
                  description: location.metaDescription,
                }),
              ]
            : []),
        ]}
      />

      <div className={cityPageStyles.cityPage}>
      <PageHero
        variant="photo"
        eyebrow={`Serving ${placeLabel}`}
        title={location.h1}
        accent={accentWord(location.h1)}
        subhead={location.heroLede}
        breadcrumbs={crumbItems}
        image={location.heroImage}
        proof={PROOF_HERO_SLUGS.has(location.slug)}
        primaryCta={standardPrimaryCta}
        secondaryCta={standardSecondaryCta}
      />

      {isSantaBarbara && location.slug !== 'santa-barbara-google-ads' ? (
        <SantaBarbaraSubnav currentSlug={location.slug} />
      ) : null}

      <Reveal>
        <AnswerFirst
          answer={
            location.answerFirst ??
            `Santa Barbara Marketing Co helps ${location.city} businesses with websites, local SEO, Google Business Profile work, and follow-up. The Local Lead Plan is $${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount}/yr. We serve all of Santa Barbara County.`
          }
        />
      </Reveal>
      <IntentNotes path={`/${location.slug}`} />

      {location.ownerH2 ? (
        <Section bg="cream">
          <Reveal>
            <Eyebrow>The offer on this page</Eyebrow>
            <Heading className="mt-4">{location.ownerH2}</Heading>
            {location.ownerH2Body ? (
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone">
                {location.ownerH2Body}
              </p>
            ) : null}
          </Reveal>
        </Section>
      ) : null}

      <Section bg="white">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
            <div>
              <Eyebrow>The market</Eyebrow>
              <Heading className="mt-4">The {location.city} market</Heading>
              <Prose className="mt-8">
                {introParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
                {marketParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </Prose>
            </div>
            {locationServices.length > 0 ? (
              <Card hover={false} className="p-6 lg:sticky lg:top-28">
                <p className="text-eyebrow text-ocean">Services</p>
                <ul className="mt-4 space-y-3">
                  {locationServices.map(({ service }) => (
                    <li key={service.slug}>
                      <Link
                        href={serviceHref(service.slug)}
                        className="font-medium text-navy hover:text-ocean"
                      >
                        {service.shortName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            ) : null}
          </div>
          {location.sketch ? (
            <div className="mt-12">
              <MarketSketch
                variant={location.sketch}
                caption={`How ${placeLabel} breaks apart for this offer. The office is still 10 E Yanonali St, Santa Barbara.`}
              />
            </div>
          ) : null}
        </Reveal>
      </Section>

      {location.neighborhoods.length > 0 ? (
        <Section bg="sand">
          <Reveal>
            <Eyebrow>{location.slug === 'central-coast-marketing' ? 'Regions' : 'Neighborhoods'}</Eyebrow>
            <Heading className="mt-4">
              How {placeLabel} actually breaks apart
            </Heading>
            <StaggerReveal as="ul" className="mt-12 grid gap-5 sm:grid-cols-2">
              {location.neighborhoods.map((neighborhood) => (
                <li key={neighborhood.name}>
                  <Card className="h-full p-6">
                    <IconCircle icon={MapPin} />
                    <p className="mt-4 text-h3 text-navy">{neighborhood.name}</p>
                    <p className="mt-2 text-stone">{neighborhood.context}</p>
                  </Card>
                </li>
              ))}
            </StaggerReveal>
          </Reveal>
        </Section>
      ) : null}

      <BodyVisualSection visual={bodyVisuals?.mid} bg="white" />

      {location.comparison ? (
        <Section bg="white">
          <Reveal>
            <Eyebrow>Which page owns the search</Eyebrow>
            <Heading className="mt-4">Keep each city offer on its own URL</Heading>
            <div className="mt-10">
              <ComparisonTable
                caption={location.comparison.caption}
                columns={location.comparison.columns}
                rows={location.comparison.rows}
              />
            </div>
          </Reveal>
        </Section>
      ) : null}

      {location.pricingTitle && location.pricingBody ? (
        <Section bg="sand">
          <Reveal>
            <Eyebrow>Pricing</Eyebrow>
            <Heading className="mt-4">{location.pricingTitle}</Heading>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone">
              {location.pricingBody}
            </p>
            <div className="mt-10">
              <DualCta />
            </div>
          </Reveal>
        </Section>
      ) : null}

      {location.localChallenges.length > 0 ? (
        <Section bg="white">
          <Reveal>
            <Eyebrow>On the ground</Eyebrow>
            <Heading className="mt-4">What works here</Heading>
            <StaggerReveal className="mt-12 grid gap-6 md:grid-cols-2">
              {location.localChallenges.map((challenge) => (
                <Card key={challenge.title} className="p-7">
                  <IconCircle icon={MapPin} />
                  <h3 className="mt-4 text-h3 text-navy">{challenge.title}</h3>
                  <p className="mt-3 text-stone">{challenge.body}</p>
                </Card>
              ))}
            </StaggerReveal>
          </Reveal>
        </Section>
      ) : null}

      {locationIndustries.length > 0 ? (
        <Section bg="sand">
          <Reveal>
            <Eyebrow>Industries</Eyebrow>
            <Heading className="mt-4">
              {location.slug === 'central-coast-marketing'
                ? 'Industries across the Central Coast'
                : `Industries in ${placeLabel}`}
            </Heading>
            <ul className="mt-10 flex flex-wrap gap-3">
              {locationIndustries.map((industry) => (
                <li key={industry.slug}>
                  <Chip href={`/industries/${industry.slug}`}>{industry.navLabel}</Chip>
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>
      ) : null}

      {otherAreas.length > 0 ? (
        <Section bg="white" id="community">
          <Reveal>
            <Eyebrow>Nearby</Eyebrow>
            <Heading className="mt-4">Nearby areas</Heading>
            <StaggerReveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {otherAreas.map((area) => (
                <LocationCard
                  key={area.slug}
                  href={`/${area.slug}`}
                  city={area.city}
                  tagline={taglines[area.slug] ?? area.h1}
                  image={locationCardImage(area)}
                />
              ))}
            </StaggerReveal>
            {location.nearbyLinks.length > 0 ? (
              <ul className="mt-8 flex flex-wrap gap-3">
                {location.nearbyLinks.map((link) => (
                  <li key={link.href}>
                    <Chip href={link.href}>{link.label}</Chip>
                  </li>
                ))}
              </ul>
            ) : null}
            <PlanLinks topic={location.city} />
          </Reveal>
        </Section>
      ) : null}

      {location.workSlugs && location.workSlugs.length > 0 ? (
        <Section bg="cream">
          <Reveal>
            <Eyebrow>Client work</Eyebrow>
            <Heading className="mt-4">Sites we have already shipped</Heading>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-stone">
              Real projects only. No invented rankings, review counts, or revenue figures.
            </p>
            <div className="mt-10">
              <ClientProof slugs={location.workSlugs} />
            </div>
          </Reveal>
        </Section>
      ) : null}

      <BodyVisualSection visual={bodyVisuals?.lower} bg="cream" />

      {location.faqs.length > 0 ? (
        <Section bg="sand">
          <Reveal>
            <Eyebrow>Questions</Eyebrow>
            <Heading className="mt-4">{location.city} FAQs</Heading>
            <FAQAccordion className="mt-10" items={location.faqs} revealItems />
            <div className="mt-10">
              <DualCta />
            </div>
          </Reveal>
        </Section>
      ) : null}

      <CtaBand
        heading={`Let's talk about ${placeLabel}.`}
        subline={
          location.slug === 'central-coast-marketing'
            ? 'A written 90-day plan for the cities you actually serve.'
            : 'A written 90-day plan for your pin, your category, and this city.'
        }
        ctaLabel={standardPrimaryCta.label}
        ctaHref={standardPrimaryCta.href}
      />
      </div>
    </>
  );
}
