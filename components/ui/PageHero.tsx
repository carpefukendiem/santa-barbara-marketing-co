import Image from 'next/image';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';
import { ProofHeroVisual } from '@/components/ui/ProofHeroVisual';
import { Reveal } from '@/components/ui/Reveal';
import { SealWatermark } from '@/components/ui/SealWatermark';
import { Breadcrumbs, type Crumb } from '@/components/layout/Breadcrumbs';
import type { SiteImage } from '@/data/images';
import type { PageTheme } from '@/data/wave1PageThemes';
import {
  standardPrimaryCta,
  standardSecondaryCta,
} from '@/data/navigation';
import {
  HERO_IMAGE_QUALITY,
  PAGE_HERO_IMAGE_SIZES,
} from '@/lib/heroImage';
import { cn } from '@/lib/utils';

type Cta = { href: string; label: string };

type PageHeroProps = {
  variant: 'photo' | 'split' | 'simple';
  /** Kept so existing pages still typecheck. The hero no longer shows this under the breadcrumb. */
  eyebrow?: string;
  title: string;
  accent?: string;
  subhead?: string;
  breadcrumbs: Crumb[];
  image?: SiteImage;
  primaryCta?: Cta | null;
  secondaryCta?: Cta | null;
  compact?: boolean;
  chips?: string[];
  icon?: unknown;
  rightSlot?: ReactNode;
  disableReveal?: boolean;
  align?: 'start' | 'end';
  tightMobile?: boolean;
  /** Paint under the fixed header. Turn off when a visible sibling sits above the hero. */
  overlay?: boolean;
  /** Show a 4:3 proof board in full, with no edge crop. */
  proof?: boolean;
  /** Optional vertical theme. Pages without a theme keep the default navy hero. */
  theme?: PageTheme;
  /** Hide the desktop seal when a pricing panel sits in the hero. */
  hideSeal?: boolean;
};

function HeroCopy({
  title,
  lastWord,
  subhead,
  breadcrumbs,
  resolvedCta,
  secondaryCta,
  tightMobile,
  proof = false,
  omitBreadcrumbs = false,
}: {
  title: string;
  lastWord?: string;
  subhead?: string;
  breadcrumbs: Crumb[];
  resolvedCta: Cta | null;
  secondaryCta?: Cta | null;
  tightMobile: boolean;
  proof?: boolean;
  omitBreadcrumbs?: boolean;
}) {
  return (
    <>
      {omitBreadcrumbs ? null : (
        <Breadcrumbs items={breadcrumbs} light className="pt-4" />
      )}
      <Heading
        as="h1"
        className={cn(
          omitBreadcrumbs
            ? 'mt-5 sm:mt-6 !text-cream'
            : tightMobile
              ? 'mt-5 sm:mt-8 !text-cream'
              : 'mt-6 sm:mt-8 !text-cream',
          /* Accent words use ochre on dark heroes (tile fails on bright photo areas). */
          'max-w-full min-w-0 drop-shadow-[0_1px_12px_rgba(11,31,51,0.45)] [&_em]:!text-ochre',
        )}
        accent={lastWord}
      >
        {title}
      </Heading>
      {subhead ? (
        <p
          className={cn(
            'max-w-xl text-base leading-[1.6] text-cream sm:text-lg',
            tightMobile ? 'mt-3 sm:mt-5' : 'mt-5',
          )}
        >
          {subhead}
        </p>
      ) : null}
      {resolvedCta || secondaryCta ? (
        <div
          className={cn(
            'flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4',
            proof ? 'mt-6 sm:mt-8' : 'mt-8',
          )}
        >
          {resolvedCta ? (
            <Button href={resolvedCta.href}>{resolvedCta.label}</Button>
          ) : null}
          {secondaryCta ? (
            <Button variant="ghost" tone="dark" href={secondaryCta.href}>
              {secondaryCta.label}
            </Button>
          ) : null}
        </div>
      ) : null}
    </>
  );
}

export function PageHero({
  variant,
  title,
  accent,
  subhead,
  breadcrumbs,
  image,
  primaryCta,
  secondaryCta,
  compact = false,
  rightSlot,
  disableReveal = false,
  align = 'end',
  tightMobile = false,
  overlay = true,
  proof = false,
  theme,
  hideSeal = false,
}: PageHeroProps) {
  const resolvedCta = primaryCta === undefined ? standardPrimaryCta : primaryCta;
  const resolvedSecondaryCta =
    secondaryCta === null
      ? undefined
      : (secondaryCta ?? (resolvedCta ? standardSecondaryCta : undefined));
  const showPhoto = Boolean(image) && (variant === 'photo' || variant === 'split');
  const lastWord = accent ?? title.trim().split(/\s+/).pop();

  const copyProps = {
    title,
    lastWord,
    subhead,
    breadcrumbs,
    resolvedCta,
    secondaryCta: resolvedSecondaryCta,
    tightMobile: proof ? true : tightMobile,
    proof,
  };

  if (proof && image) {
    return (
      <section
        className={cn(
          'hero-pad hero-proof relative overflow-hidden',
          theme ? 'page-hero-themed' : 'bg-navy',
          overlay && 'hero-overlay',
        )}
        data-page-theme={theme}
      >
        <div className="relative z-[1] mx-auto max-w-[1440px] px-6 pb-24 lg:px-14 lg:pb-16">
          <Breadcrumbs items={breadcrumbs} light className="pt-4" />
          {theme ? (
            <div className="mt-5 grid items-start gap-6 sm:mt-6 sm:gap-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:items-center lg:gap-10 xl:gap-14">
              <Reveal className="order-1 min-w-0 lg:col-start-1 lg:row-start-1">
                <Heading
                  as="h1"
                  className="mt-5 max-w-full min-w-0 !text-cream drop-shadow-[0_1px_12px_rgba(11,31,51,0.45)] sm:mt-6 [&_em]:!text-ochre"
                  accent={lastWord}
                >
                  {title}
                </Heading>
              </Reveal>
              <div className="order-2 min-w-0 p-1 sm:p-1.5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-1 lg:pr-0 lg:pb-2 lg:pl-2">
                <ProofHeroVisual image={image} />
              </div>
              <Reveal className="order-3 min-w-0 lg:col-start-1 lg:row-start-2">
                {subhead ? (
                  <p className="mt-3 max-w-xl text-base leading-[1.6] text-cream sm:mt-5 sm:text-lg">
                    {subhead}
                  </p>
                ) : null}
                {resolvedCta || resolvedSecondaryCta ? (
                  <div className="mt-6 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
                    {resolvedCta ? (
                      <Button href={resolvedCta.href}>{resolvedCta.label}</Button>
                    ) : null}
                    {resolvedSecondaryCta ? (
                      <Button variant="ghost" tone="dark" href={resolvedSecondaryCta.href}>
                        {resolvedSecondaryCta.label}
                      </Button>
                    ) : null}
                  </div>
                ) : null}
              </Reveal>
            </div>
          ) : (
            <div className="mt-5 grid items-start gap-6 sm:mt-6 sm:gap-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:items-center lg:gap-10 xl:gap-14">
              <Reveal className="min-w-0">
                <HeroCopy {...copyProps} omitBreadcrumbs />
              </Reveal>
              <div className="min-w-0 p-1 sm:p-1.5 lg:pt-1 lg:pr-0 lg:pb-2 lg:pl-2">
                <ProofHeroVisual image={image} />
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      className={cn(
        'hero-pad relative overflow-hidden',
        theme ? 'page-hero-themed' : 'bg-navy',
        overlay && 'hero-overlay',
        compact && 'hero-pad-compact',
        !compact && 'md:min-h-[56vh]',
      )}
      data-page-theme={theme}
    >
      {showPhoto && image ? (
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-y-0 right-0 w-full lg:w-5/12">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              fetchPriority="high"
              loading="eager"
              quality={HERO_IMAGE_QUALITY}
              sizes={PAGE_HERO_IMAGE_SIZES}
              className="object-cover object-center"
              style={{ objectPosition: image.focalPoint }}
            />
          </div>
          {/* Mobile: lighter overall wash; keep a stronger bottom-left text scrim. */}
          <div
            className="absolute inset-0 bg-[rgba(11,31,51,0.68)] lg:hidden"
            aria-hidden="true"
          />
          {/* Desktop: photo shows through on the right; scrim the text column. */}
          <div
            className="absolute inset-0 hidden bg-gradient-to-r from-[rgba(11,31,51,0.82)] via-[rgba(11,31,51,0.55)] via-48% to-transparent to-72% lg:block"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[rgba(11,31,51,0.8)] via-[rgba(11,31,51,0.12)] to-[rgba(11,31,51,0.32)] lg:from-[rgba(11,31,51,0.4)] lg:via-transparent lg:to-transparent"
            aria-hidden="true"
          />
        </div>
      ) : hideSeal ? null : (
        <SealWatermark className="absolute top-10 right-0 hidden aspect-square h-auto w-[min(420px,42%)] max-w-full opacity-[0.06] md:block" />
      )}
      <div
        className={cn(
          'relative z-[1] mx-auto grid max-w-[1440px] px-6 lg:grid-cols-12 lg:px-14',
          align === 'start' ? 'items-start' : 'items-end',
          compact ? 'pb-10' : 'min-h-[56vh] pb-16',
        )}
      >
        {disableReveal ? (
          <div className="min-w-0 lg:col-span-7">
            <HeroCopy {...copyProps} />
          </div>
        ) : (
          <Reveal className="min-w-0 lg:col-span-7">
            <HeroCopy {...copyProps} />
          </Reveal>
        )}
        {rightSlot ? (
          <div className="mt-10 min-w-0 lg:mt-0 lg:col-span-5 lg:col-start-8">
            {rightSlot}
          </div>
        ) : null}
      </div>
    </section>
  );
}
