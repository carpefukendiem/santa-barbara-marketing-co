import { getImageProps } from 'next/image';
import { Breadcrumbs, type Crumb } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { StatBand } from '@/components/case-studies/StatBand';

export type CaseStudyHeroImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type CaseStudyHeroLink = {
  label: string;
  href: string;
  dataCta?: string;
};

export type CaseStudyHeroStat = {
  value: string;
  label: string;
};

function HeroPicture({
  image,
  mobileImage,
}: {
  image: CaseStudyHeroImage;
  mobileImage: CaseStudyHeroImage;
}) {
  const desktopImage = getImageProps({
    alt: image.alt,
    src: image.src,
    width: image.width,
    height: image.height,
    sizes: '(min-width: 1024px) 640px, 100vw',
  });
  const mobile = getImageProps({
    alt: mobileImage.alt,
    src: mobileImage.src,
    width: mobileImage.width,
    height: mobileImage.height,
    sizes: '100vw',
    priority: true,
  });

  return (
    <div className="border border-navy/10 bg-cream-2 p-2 sm:p-3">
      <picture>
        <source
          media="(min-width: 1024px)"
          srcSet={desktopImage.props.srcSet}
          sizes={desktopImage.props.sizes}
        />
        <img {...mobile.props} alt={mobileImage.alt} className="case-study-hero-img" />
      </picture>
    </div>
  );
}

function StatFallback({ stat }: { stat: CaseStudyHeroStat }) {
  return (
    <div className="border border-rule bg-cream-2 px-6 py-10 sm:px-10">
      <p className="font-display text-[clamp(2rem,7vw,3.5rem)] leading-[1.05] text-ink">
        {stat.value}
      </p>
      <p className="mt-4 max-w-sm text-base leading-snug text-stone">{stat.label}</p>
    </div>
  );
}

function CaptionNote({
  caption,
  mobileCaption,
}: {
  caption?: string;
  mobileCaption?: string;
}) {
  if (!caption?.trim() && !mobileCaption?.trim()) return null;
  const small = mobileCaption?.trim() ? mobileCaption : caption;
  const wide = caption?.trim() ? caption : mobileCaption;

  return (
    <details className="mt-4">
      <summary className="flex min-h-11 cursor-pointer items-center font-mono text-sm uppercase tracking-[0.08em] text-stone">
        About this graphic
      </summary>
      <p className="mt-2 text-base leading-relaxed text-stone">
        <span className="block lg:hidden">{small}</span>
        <span className="hidden lg:block">{wide}</span>
      </p>
    </details>
  );
}

export function CaseStudyHero({
  breadcrumbs,
  eyebrow,
  headline,
  headingId = 'case-study-hero-heading',
  lead,
  support,
  meta,
  image,
  mobileImage,
  caption,
  mobileCaption,
  primaryCta,
  secondaryCta,
  stats,
}: {
  breadcrumbs: Crumb[];
  eyebrow?: string;
  headline: string;
  headingId?: string;
  lead?: string;
  support?: string;
  meta?: string;
  image?: CaseStudyHeroImage;
  mobileImage?: CaseStudyHeroImage;
  caption?: string;
  mobileCaption?: string;
  primaryCta?: CaseStudyHeroLink;
  secondaryCta?: CaseStudyHeroLink;
  stats?: ReadonlyArray<CaseStudyHeroStat>;
}) {
  const phoneImage = mobileImage ?? image;
  const hasVisual = Boolean(phoneImage) || Boolean(stats?.[0]);
  const leadStat = stats?.[0];

  return (
    <>
      <section
        className="case-study-hero hero-overlay hero-pad bg-cream pb-12"
        data-light-first=""
        aria-labelledby={headingId}
      >
        <div className="site-container">
          <Container>
            <Breadcrumbs items={breadcrumbs} className="pt-2" />
            <div
              className={
                hasVisual
                  ? 'mt-4 grid items-center gap-8 lg:mt-8 lg:grid-cols-2 lg:gap-16'
                  : 'mt-6 max-w-3xl'
              }
            >
              {hasVisual ? (
                <div className="order-1 min-w-0 lg:order-2">
                  {phoneImage ? (
                    <>
                      <HeroPicture image={image ?? phoneImage} mobileImage={phoneImage} />
                      <CaptionNote caption={caption} mobileCaption={mobileCaption} />
                    </>
                  ) : leadStat ? (
                    <StatFallback stat={leadStat} />
                  ) : null}
                </div>
              ) : null}
              <div className="order-2 min-w-0 lg:order-1">
                {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
                <Heading as="h1" size="lg" className="mt-3">
                  <span id={headingId}>{headline}</span>
                </Heading>
                {lead ? (
                  <p className="mt-5 max-w-xl text-lg leading-[1.6] text-ink">{lead}</p>
                ) : null}
                {primaryCta || secondaryCta ? (
                  <div className="case-study-hero-actions mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
                    {primaryCta ? (
                      <Button href={primaryCta.href} data-cta={primaryCta.dataCta}>
                        {primaryCta.label}
                      </Button>
                    ) : null}
                    {secondaryCta ? (
                      <Button
                        href={secondaryCta.href}
                        variant="ghost"
                        data-cta={secondaryCta.dataCta}
                        className="underline-offset-4 hover:underline"
                      >
                        {secondaryCta.label}
                      </Button>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          </Container>
        </div>
      </section>
      {stats && stats.length > 0 ? (
        <section className="case-study-stats bg-cream pb-4 pt-2" aria-label="Highlights">
          <div className="site-container">
            <Container>
              <StatBand items={stats} />
            </Container>
          </div>
        </section>
      ) : null}
      {support || meta ? (
        <section className="case-study-support bg-cream pb-4 pt-8">
          <div className="site-container">
            <Container>
              {support ? (
                <p className="max-w-2xl text-lg leading-[1.6] text-ink">{support}</p>
              ) : null}
              {meta ? (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone">{meta}</p>
              ) : null}
            </Container>
          </div>
        </section>
      ) : null}
    </>
  );
}
