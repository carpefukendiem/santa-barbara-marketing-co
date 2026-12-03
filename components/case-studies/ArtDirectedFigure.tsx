import { getImageProps } from 'next/image';
import { RankGridCaption } from '@/components/case-studies/RankGridCaption';

type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export function ArtDirectedFigure({
  desktop,
  mobile,
  captionDesktop,
  captionMobile,
  rankCaption,
  onDark = false,
}: {
  desktop: Shot;
  mobile: Shot;
  captionDesktop: string;
  captionMobile: string;
  rankCaption?: string;
  onDark?: boolean;
}) {
  const desktopImage = getImageProps({
    alt: desktop.alt,
    src: desktop.src,
    width: desktop.width,
    height: desktop.height,
    sizes: '(min-width: 768px) 1100px, 100vw',
    priority: true,
  });
  const mobileImage = getImageProps({
    alt: mobile.alt,
    src: mobile.src,
    width: mobile.width,
    height: mobile.height,
    sizes: '100vw',
    priority: true,
  });

  return (
    <figure>
      <div
        className={
          onDark
            ? 'border border-cream/35 bg-navy p-2 shadow-[0_18px_40px_rgba(0,0,0,0.35)] sm:p-3'
            : 'border border-navy/15 bg-navy p-2 shadow-[0_18px_40px_rgba(11,31,51,0.14)] sm:p-3'
        }
      >
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet={desktopImage.props.srcSet}
            sizes={desktopImage.props.sizes}
          />
          <img
            {...mobileImage.props}
            alt={mobile.alt}
            className="h-auto w-full"
          />
        </picture>
      </div>
      <figcaption
        className={
          onDark
            ? 'mt-3 max-w-3xl text-body-sm leading-[1.55] text-cream/85'
            : 'mt-3 max-w-3xl text-body-sm leading-[1.55] text-stone'
        }
      >
        <span className="block md:hidden">{captionMobile}</span>
        <span className="hidden md:block">{captionDesktop}</span>
      </figcaption>
      {rankCaption ? (
        <RankGridCaption className={onDark ? 'text-cream/75' : undefined}>
          {rankCaption}
        </RankGridCaption>
      ) : null}
    </figure>
  );
}
