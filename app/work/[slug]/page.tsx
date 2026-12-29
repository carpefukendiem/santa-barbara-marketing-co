import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CaseStudyHero } from '@/components/case-studies/CaseStudyHero';
import { Chip } from '@/components/ui/Chip';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Section';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { CtaBand } from '@/components/sections/CtaBand';
import { BrowserMock } from '@/components/case-studies/BrowserMock';
import { PhoneMock } from '@/components/case-studies/PhoneMock';
import { SearchClicksChart } from '@/components/case-studies/SearchClicksChart';
import { StatBand } from '@/components/case-studies/StatBand';
import { WorkScopeGrid } from '@/components/work/WorkScopeGrid';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  caseStudies,
  getCaseStudy,
  serviceSlugFromName,
  shotsFor,
} from '@/data/caseStudies';
import {
  FREDS_CASE_STUDY_PATH,
  fredsCaseStudy,
  fredsCaseStudyPublished,
} from '@/data/fredsUpholsteryCaseStudy';
import { standardPrimaryCta, standardSecondaryCta } from '@/data/navigation';
import { serviceHref } from '@/data/services';
import { breadcrumbSchema, personId, webPageSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/utils';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies
    .filter(
      (study) =>
        !study.isPlaceholder &&
        study.slug !== 'gizzmovest' &&
        study.slug !== 'freds-upholstery',
    )
    .map((study) => ({ slug: study.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study || study.isPlaceholder) return {};
  const description =
    study.seoDescription ??
    `${study.client} in ${study.location}. ${study.summary}`.slice(0, 158);
  return buildMetadata({
    title: study.seoTitle ?? `${study.client} | Work`,
    description,
    path: `/work/${study.slug}`,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study || study.isPlaceholder) notFound();

  const shots = shotsFor(study.slug);
  const desktop = shots?.desktop;
  const mobile = shots?.mobile;
  const image = desktop?.src ?? mobile?.src;

  const relatedServices = study.servicesUsed
    .map((name) => {
      const serviceSlug = serviceSlugFromName(name);
      return serviceSlug ? { name, slug: serviceSlug } : null;
    })
    .filter((item): item is { name: string; slug: string } => item !== null);

  const showFredsProof = fredsCaseStudyPublished && study.slug === 'freds-upholstery';

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: `/work/${study.slug}`,
            name: `${study.client} | Work`,
            description: `${study.client} in ${study.location}. ${study.summary}`.slice(0, 158),
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/work' },
            { name: study.client, path: `/work/${study.slug}` },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: `${study.client} website and local search`,
            about: study.summary,
            author: { '@id': personId() },
            url: absoluteUrl(`/work/${study.slug}`),
            ...(image ? { image: absoluteUrl(image) } : {}),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            name: study.client,
            description: study.summary,
            url: study.liveUrl ?? absoluteUrl(`/work/${study.slug}`),
            address: {
              '@type': 'PostalAddress',
              addressLocality: study.city,
              addressRegion: 'CA',
              addressCountry: 'US',
            },
            ...(image ? { image: absoluteUrl(image) } : {}),
          },
        ]}
      />
      <CaseStudyHero
        className="hero-pad-work"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Work', href: '/work' },
          { label: study.client },
        ]}
        headline={study.h1 ?? study.client}
        headingId={`${study.slug}-title`}
        lead={study.summary}
        primaryCta={standardPrimaryCta}
        secondaryCta={standardSecondaryCta}
        visual={
          desktop ? (
            <BrowserMock
              src={desktop.src}
              alt={desktop.alt}
              width={desktop.width}
              height={desktop.height}
              url={desktop.url}
              caption={desktop.caption}
              sizes="(min-width: 1024px) 640px, 100vw"
            />
          ) : undefined
        }
      >
        {study.liveUrl ? (
          <p className="mt-5">
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener"
              className="tap-link text-sm font-medium text-ink underline underline-offset-4 hover:text-tile"
            >
              Visit the live site
            </a>
          </p>
        ) : null}
        {showFredsProof ? (
          <p className="mt-4">
            <Link
              href={FREDS_CASE_STUDY_PATH}
              className="tap-link text-sm font-medium text-tile underline underline-offset-4 hover:text-navy"
            >
              Read the full case study
            </Link>
          </p>
        ) : null}
      </CaseStudyHero>

      <Section className="bg-cream" aria-labelledby="what-we-did">
        <Container>
          <SectionEyebrow align="left">Scope</SectionEyebrow>
          <Heading as="h2" className="mt-4">
            <span id="what-we-did">What we did</span>
          </Heading>
          <div className="mt-8">
            <WorkScopeGrid />
          </div>
        </Container>
      </Section>

      {desktop || mobile ? (
        <Section className="bg-cream !pt-0" aria-labelledby="site-gallery">
          <Container>
            <SectionEyebrow align="left">The site</SectionEyebrow>
            <Heading as="h2" className="mt-4">
              <span id="site-gallery">Desktop and phone</span>
            </Heading>
            <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.6fr)]">
              {desktop ? (
                <BrowserMock
                  src={desktop.src}
                  alt={desktop.alt}
                  width={desktop.width}
                  height={desktop.height}
                  url={desktop.url}
                  caption={desktop.caption}
                  sizes="(min-width: 1024px) 720px, 100vw"
                />
              ) : null}
              {mobile ? (
                <PhoneMock
                  src={mobile.src}
                  alt={mobile.alt}
                  width={mobile.width}
                  height={mobile.height}
                  caption={mobile.caption}
                />
              ) : null}
            </div>
          </Container>
        </Section>
      ) : null}

      {showFredsProof ? (
        <Section className="bg-cream !pt-0" aria-labelledby="freds-proof">
          <Container>
            <SectionEyebrow align="left">Verified figures</SectionEyebrow>
            <Heading as="h2" className="mt-4">
              <span id="freds-proof">What we can show</span>
            </Heading>
            <p className="mt-4 max-w-2xl text-stone">
              These figures come from the Fred&apos;s case study. The date and
              the source sit on each number.
            </p>
            <div className="mt-8">
              <StatBand items={fredsCaseStudy.factStrip} />
            </div>
            <SearchClicksChart />
            <p className="mt-8 max-w-2xl text-stone">
              {fredsCaseStudy.quote.pullQuote}
            </p>
            <p className="mt-3 text-sm text-stone">{fredsCaseStudy.quote.attribution}</p>
          </Container>
        </Section>
      ) : null}

      {relatedServices.length > 0 ? (
        <Section className="bg-cream !pt-0">
          <Container>
            <SectionEyebrow align="left">Related services</SectionEyebrow>
            <ul className="mt-6 flex flex-wrap gap-3">
              {relatedServices.map((service) => (
                <li key={service.slug}>
                  <Chip href={serviceHref(service.slug)}>{service.name}</Chip>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <CtaBand
        heading="See how we would measure yours."
        subline="A 20-minute call ends with a written 90-day list, not a pitch deck."
      />
    </>
  );
}
