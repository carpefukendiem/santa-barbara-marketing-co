import Link from 'next/link';
import type { Metadata } from 'next';
import { CalloutHonest } from '@/components/case-studies/CalloutHonest';
import { CaseStudyCta } from '@/components/case-studies/CaseStudyCta';
import { DisclosureNote } from '@/components/case-studies/DisclosureNote';
import { FactStrip } from '@/components/case-studies/FactStrip';
import { FeatureList } from '@/components/case-studies/FeatureList';
import { FigureWithCaption } from '@/components/case-studies/FigureWithCaption';
import { FullGridStatsTable } from '@/components/case-studies/FullGridStatsTable';
import { KeywordGridAccordion } from '@/components/case-studies/KeywordGridAccordion';
import { PreviewRibbon } from '@/components/case-studies/PreviewRibbon';
import { QuoteCard } from '@/components/case-studies/QuoteCard';
import { RankGridTable } from '@/components/case-studies/RankGridTable';
import { ReadList } from '@/components/case-studies/ReadList';
import { RelatedLinks } from '@/components/case-studies/RelatedLinks';
import { StatsTable } from '@/components/case-studies/StatsTable';
import '@/components/case-studies/case-study.css';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { Prose } from '@/components/ui/Prose';
import { Section } from '@/components/ui/Section';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  fredsCaseStudy,
  FREDS_CASE_STUDY_PATH,
  FREDS_CASE_STUDY_URL,
} from '@/data/fredsUpholsteryCaseStudy';
import {
  articleSchema,
  breadcrumbSchema,
  organizationId,
  type JsonLd as JsonLdType,
} from '@/lib/schema';
import { absoluteUrl } from '@/lib/utils';

const study = fredsCaseStudy;

export function generateMetadata(): Metadata {
  const robots = study.published
    ? { index: true, follow: true }
    : { index: false, follow: false };

  return {
    title: { absolute: study.seo.title },
    description: study.seo.description,
    alternates: { canonical: FREDS_CASE_STUDY_URL },
    openGraph: {
      type: 'article',
      url: FREDS_CASE_STUDY_URL,
      siteName: 'Santa Barbara Marketing Co.',
      title: study.seo.ogTitle,
      description: study.seo.ogDescription,
      locale: 'en_US',
      images: [
        {
          url: study.seo.ogImage,
          width: 1200,
          height: 630,
          alt: "Fred's Upholstery Google Maps rank grid for boat upholstery in Santa Barbara County.",
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: study.seo.ogTitle,
      description: study.seo.ogDescription,
      images: [study.seo.ogImage],
    },
    robots,
  };
}

function buildSchemas(): JsonLdType[] {
  const publishDate = study.published
    ? new Date().toISOString().slice(0, 10)
    : study.schema.datePublishedPlaceholder;

  const article: JsonLdType = {
    ...articleSchema({
      headline: study.schema.headline,
      description: study.schema.description,
      url: FREDS_CASE_STUDY_URL,
      datePublished: publishDate,
      dateModified: publishDate,
      image: absoluteUrl(study.seo.ogImage),
    }),
    about: {
      '@type': 'LocalBusiness',
      '@id': study.schema.about.businessId,
      name: study.schema.about.name,
      url: study.schema.about.url,
      telephone: study.schema.about.telephone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: study.schema.about.streetAddress,
        addressLocality: study.schema.about.addressLocality,
        addressRegion: study.schema.about.addressRegion,
        addressCountry: study.schema.about.addressCountry,
      },
    },
  };

  const schemas: JsonLdType[] = [
    article,
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Work', path: '/work' },
      {
        name: "Fred's Upholstery case study",
        path: FREDS_CASE_STUDY_PATH,
      },
    ]),
  ];

  if (study.reviewSchema) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Review',
      itemReviewed: { '@id': organizationId() },
      author: { '@type': 'Organization', name: "Fred's Upholstery" },
      datePublished: study.quote.reviewDatePublished,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
        bestRating: '5',
      },
      reviewBody: study.quote.fullReview,
    });
  }

  return schemas;
}

export default function FredsUpholsteryCaseStudyPage() {
  const schemas = buildSchemas();
  const featureItems = [...study.features.items];

  return (
    <div className="case-study">
      <PreviewRibbon show={!study.published} />
      <JsonLd data={schemas} />

      <article>
        <Section
          lightFirst
          className="hero-overlay hero-pad bg-cream pb-12"
          aria-labelledby="freds-hero-heading"
        >
          <Container>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Work', href: '/work' },
                { label: "Fred's Upholstery case study" },
              ]}
              className="pt-4"
            />
            <SectionEyebrow align="left" className="mt-8">
              {study.hero.eyebrow}
            </SectionEyebrow>
            <Heading
              as="h1"
              size="lg"
              className="mt-4 max-w-4xl"
            >
              <span id="freds-hero-heading">{study.hero.headline}</span>
            </Heading>
            <p className="mt-4 max-w-3xl text-body-sm leading-[1.55] text-ink">
              {study.hero.leadDisclosure}
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-[1.6] text-ink">
              {study.hero.subhead}
            </p>
            <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.12em] text-stone">
              {study.hero.metaLine}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <Button
                href={study.hero.primaryCta.href}
                data-cta={study.hero.primaryCta.dataCta}
              >
                {study.hero.primaryCta.label}
              </Button>
              <Button
                href={study.hero.secondaryCta.href}
                variant="ghost"
                data-cta={study.hero.secondaryCta.dataCta}
                className="underline-offset-4 hover:underline"
              >
                {study.hero.secondaryCta.label}
              </Button>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
              <FigureWithCaption
                src={study.hero.image.src}
                alt={study.hero.image.alt}
                width={study.hero.image.width}
                height={study.hero.image.height}
                caption={study.hero.image.caption}
                priority
                sizes="(min-width: 1024px) 720px, 100vw"
                showRankCaption
                rankCaption={study.results.fullGrid.caption}
              />
              <FactStrip items={study.factStrip} />
            </div>
          </Container>
        </Section>

        <Section
          className="case-study-follow bg-cream pt-0"
          aria-labelledby="freds-business-heading"
        >
          <Container>
            <DisclosureNote>{study.disclosure}</DisclosureNote>
            <Heading as="h2" size="lg" className="mt-14">
              <span id="freds-business-heading">{study.business.heading}</span>
            </Heading>
            <Prose className="mt-6">
              <p>{study.business.paragraphs[0]}</p>
              <p>
                Their phone number is (805) 500-4873. Their site is{' '}
                <a href="https://fredsupholstery.com/" rel="noopener">
                  fredsupholstery.com
                </a>
                .
              </p>
            </Prose>
          </Container>
        </Section>

        <Section
          className="bg-cream"
          aria-labelledby="freds-problem-heading"
        >
          <Container>
            <Heading as="h2" size="lg">
              <span id="freds-problem-heading">{study.problem.heading}</span>
            </Heading>
            <Prose className="mt-6">
              {study.problem.paragraphs.slice(0, 2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
            <div className="mt-8 max-w-4xl">
              <FigureWithCaption
                src={study.problem.image.src}
                alt={study.problem.image.alt}
                width={study.problem.image.width}
                height={study.problem.image.height}
                caption={study.problem.image.caption}
                sizes="(min-width: 1024px) 800px, 100vw"
              />
            </div>
            <Prose className="mt-8">
              <p>{study.problem.paragraphs[2]}</p>
            </Prose>
          </Container>
        </Section>

        <Section
          className="bg-cream"
          aria-labelledby="freds-features-heading"
        >
          <Container>
            <Heading as="h2" size="lg">
              <span id="freds-features-heading">{study.features.heading}</span>
            </Heading>
            <p className="mt-4 max-w-2xl text-lg text-stone">
              {study.features.intro}
            </p>
            <FeatureList items={featureItems} />
            <p className="case-study-related-inline mt-8 text-body-sm text-stone">
              Related:{' '}
              {study.features.relatedLinks.map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? ' · ' : null}
                  <Link
                    href={link.href}
                    className="font-medium text-tile underline underline-offset-4 hover:text-navy"
                  >
                    {link.label}
                  </Link>
                </span>
              ))}
            </p>
          </Container>
        </Section>

        <Section
          className="bg-cream"
          aria-labelledby="freds-results-heading"
        >
          <Container>
            <Heading as="h2" size="lg">
              <span id="freds-results-heading">{study.results.heading}</span>
            </Heading>

            <Heading as="h3" size="sm" className="mt-10">
              {study.results.fullGrid.heading}
            </Heading>
            <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start">
              <FigureWithCaption
                src={study.results.fullGrid.summaryImage.src}
                alt={study.results.fullGrid.summaryImage.alt}
                width={study.results.fullGrid.summaryImage.width}
                height={study.results.fullGrid.summaryImage.height}
                caption={study.results.fullGrid.summaryImage.caption}
                showRankCaption
                rankCaption={study.results.fullGrid.caption}
                sizes="(min-width: 1024px) 560px, 100vw"
              />
              <FullGridStatsTable
                rows={study.results.fullGrid.keywords}
                tableCaption={study.results.fullGrid.tableCaption}
                honestyCaption={study.results.fullGrid.caption}
              />
            </div>

            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
              Per-keyword grids
            </p>
            <KeywordGridAccordion
              items={study.results.fullGrid.keywordGrids}
              rankCaption={study.results.fullGrid.caption}
            />

            <Heading as="h3" size="sm" className="mt-16">
              {study.results.areaGrid.heading}
            </Heading>
            <p className="mt-4 max-w-3xl text-lg leading-[1.6] text-ink">
              {study.results.areaGrid.intro}
            </p>
            <div className="mt-8">
              <RankGridTable
                areas={[...study.results.areaGrid.areas]}
                keywords={[...study.results.areaGrid.keywords]}
                caption={study.results.areaGrid.caption}
                footnote={study.results.areaGrid.footnote}
              />
            </div>
            <ReadList items={study.results.areaGrid.readList} />

            <Heading as="h3" size="sm" className="mt-16">
              {study.results.reviews.heading}
            </Heading>
            <p className="mt-4 max-w-3xl text-lg leading-[1.6] text-ink">
              {study.results.reviews.body}
            </p>

            <Heading as="h3" size="sm" className="mt-16">
              {study.results.search.heading}
            </Heading>
            <p className="mt-4 max-w-3xl text-lg leading-[1.6] text-ink">
              {study.results.search.intro}
            </p>
            <div className="mt-8">
              <StatsTable
                headlines={study.results.search.headlines}
                rows={study.results.search.topQueries}
                sourceLine={study.results.search.sourceLine}
              />
            </div>
            <CalloutHonest>{study.results.search.honestNote}</CalloutHonest>
          </Container>
        </Section>

        <Section
          className="bg-cream"
          aria-labelledby="freds-quote-heading"
        >
          <Container>
            <Heading as="h2" size="lg">
              <span id="freds-quote-heading">{study.quote.heading}</span>
            </Heading>
            <div className="mt-8">
              <QuoteCard
                pullQuote={study.quote.pullQuote}
                fullReview={study.quote.fullReview}
                attribution={study.quote.attribution}
                smallPrint={study.quote.smallPrint}
              />
            </div>
          </Container>
        </Section>

        <Section className="bg-cream" aria-labelledby="freds-cta-heading">
          <Container>
            <CaseStudyCta
              heading={study.cta.heading}
              body={study.cta.body}
              primary={study.cta.primaryCta}
              secondary={study.cta.secondaryCta}
              planLine={study.cta.planLine}
              disclaimer={study.cta.disclaimer}
            />
          </Container>
        </Section>

        <Section className="bg-cream pb-24">
          <Container>
            <RelatedLinks items={study.relatedLinks} />
          </Container>
        </Section>
      </article>
    </div>
  );
}
