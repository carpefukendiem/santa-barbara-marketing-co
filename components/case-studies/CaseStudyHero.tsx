import type { ReactNode } from 'react';
import Image from 'next/image';
import '@/components/case-studies/case-study.css';
import { Breadcrumbs, type Crumb } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';
import { StatBand } from '@/components/case-studies/StatBand';
import { cn } from '@/lib/utils';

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

type CaseStudyHeroProps = {
  breadcrumbs: Crumb[];
  headline: string;
  headingId?: string;
  lead?: string;
  support?: string;
  meta?: string;
  /** Background photo. On a phone it sits above the title. On a wide screen it fills the hero. */
  image?: CaseStudyHeroImage;
  imageClassName?: string;
  /** Shown beside the title when there is no background photo. Work pages pass the site mock. */
  visual?: ReactNode;
  primaryCta?: CaseStudyHeroLink;
  secondaryCta?: CaseStudyHeroLink;
  stats?: ReadonlyArray<CaseStudyHeroStat>;
  className?: string;
  children?: ReactNode;
};

type HeroMode =
  | { kind: 'photo'; image: CaseStudyHeroImage }
  | { kind: 'visual'; visual: ReactNode }
  | { kind: 'stat'; stat: CaseStudyHeroStat }
  | { kind: 'text' };

function heroMode(props: CaseStudyHeroProps): HeroMode {
  if (props.image) return { kind: 'photo', image: props.image };
  if (props.visual) return { kind: 'visual', visual: props.visual };
  const leadStat = props.stats?.[0];
  if (leadStat) return { kind: 'stat', stat: leadStat };
  return { kind: 'text' };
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

function HeroActions({
  primaryCta,
  secondaryCta,
  onDark,
}: {
  primaryCta?: CaseStudyHeroLink;
  secondaryCta?: CaseStudyHeroLink;
  onDark: boolean;
}) {
  if (!primaryCta && !secondaryCta) return null;
  return (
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
          tone={onDark ? 'dark' : 'light'}
          data-cta={secondaryCta.dataCta}
          className="underline-offset-4 hover:underline"
        >
          {secondaryCta.label}
        </Button>
      ) : null}
    </div>
  );
}

function HeroTail({
  stats,
  support,
  meta,
}: {
  stats?: ReadonlyArray<CaseStudyHeroStat>;
  support?: string;
  meta?: string;
}) {
  return (
    <>
      {stats && stats.length > 0 ? (
        <section className="case-study-band bg-cream" aria-label="Highlights">
          <Container className="py-10 lg:py-14">
            <StatBand items={stats} />
          </Container>
        </section>
      ) : null}
      {support || meta ? (
        <section className="case-study-band bg-cream">
          <Container className="pb-2 pt-2 lg:pb-6">
            {support ? (
              <p className="max-w-2xl text-lg leading-[1.6] text-ink">{support}</p>
            ) : null}
            {meta ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone">{meta}</p>
            ) : null}
          </Container>
        </section>
      ) : null}
    </>
  );
}

function PhotoHero({
  breadcrumbs,
  headline,
  headingId,
  lead,
  support,
  meta,
  image,
  imageClassName,
  primaryCta,
  secondaryCta,
  stats,
  children,
}: CaseStudyHeroProps & { image: CaseStudyHeroImage }) {
  return (
    <>
      <section
        className="case-study-photo-hero hero-overlay relative overflow-hidden bg-navy"
        data-hero="photo"
        aria-labelledby={headingId}
      >
        <div className="case-study-photo">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            quality={75}
            sizes="100vw"
            className={cn(
              'object-cover object-center',
              imageClassName,
            )}
          />
          <div className="absolute inset-0 bg-[rgba(11,31,51,0.7)]" aria-hidden="true" />
          <Container className="relative z-[1] lg:hidden">
            <Breadcrumbs
              items={breadcrumbs}
              light
              className="case-study-photo-crumbs pt-[calc(var(--header-height)+1rem)]"
            />
          </Container>
        </div>
        <Container className="case-study-photo-copy relative z-[1] pt-[calc(var(--header-height)+1.75rem)] lg:pt-[calc(var(--header-height)+4rem)]">
          <Breadcrumbs items={breadcrumbs} light className="hidden lg:block" />
          <div className="max-w-4xl lg:mt-8">
            <Heading as="h1" size="lg" className="!text-cream">
              <span id={headingId}>{headline}</span>
            </Heading>
            {lead ? (
              <p className="mt-5 max-w-3xl text-body-sm leading-[1.55] text-cream/90">{lead}</p>
            ) : null}
            <HeroActions primaryCta={primaryCta} secondaryCta={secondaryCta} onDark />
            {children}
          </div>
        </Container>
      </section>
      <HeroTail stats={stats} support={support} meta={meta} />
    </>
  );
}

function PlainHero({
  breadcrumbs,
  headline,
  headingId = 'case-study-hero-heading',
  lead,
  support,
  meta,
  primaryCta,
  secondaryCta,
  stats,
  className,
  children,
  aside,
}: CaseStudyHeroProps & { aside?: ReactNode }) {
  return (
    <>
      <section
        className={cn('hero-overlay hero-pad bg-cream pb-16 text-ink', className)}
        data-light-first=""
        data-hero={aside ? 'split' : 'text'}
        aria-labelledby={headingId}
      >
        <div className="site-container">
          <Container>
            <Breadcrumbs items={breadcrumbs} className="pt-4" />
            <div
              className={
                aside
                  ? 'mt-6 grid items-center gap-8 lg:mt-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14'
                  : 'mt-8 max-w-3xl'
              }
            >
              {aside ? <div className="order-1 min-w-0 lg:order-2">{aside}</div> : null}
              <div className={cn('min-w-0', aside ? 'order-2 lg:order-1' : undefined)}>
                <Heading as="h1" size="lg">
                  <span id={headingId}>{headline}</span>
                </Heading>
                {lead ? (
                  <p className="mt-5 max-w-xl text-lg leading-[1.6] text-stone">{lead}</p>
                ) : null}
                <HeroActions primaryCta={primaryCta} secondaryCta={secondaryCta} onDark={false} />
                {children}
              </div>
            </div>
          </Container>
        </div>
      </section>
      <HeroTail stats={stats} support={support} meta={meta} />
    </>
  );
}

export function CaseStudyHero(props: CaseStudyHeroProps) {
  const mode = heroMode(props);
  const headingId = props.headingId ?? 'case-study-hero-heading';

  switch (mode.kind) {
    case 'photo':
      return <PhotoHero {...props} headingId={headingId} image={mode.image} />;
    case 'visual':
      return <PlainHero {...props} headingId={headingId} aside={mode.visual} />;
    case 'stat':
      return (
        <PlainHero
          {...props}
          headingId={headingId}
          aside={<StatFallback stat={mode.stat} />}
        />
      );
    case 'text':
      return <PlainHero {...props} headingId={headingId} />;
    default: {
      const exhaustive: never = mode;
      throw new Error(`Unexpected hero mode: ${JSON.stringify(exhaustive)}`);
    }
  }
}
