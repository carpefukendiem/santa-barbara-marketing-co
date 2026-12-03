import Image from 'next/image';
import { RankGridCaption } from '@/components/case-studies/RankGridCaption';
import { cn } from '@/lib/utils';

export function FigureWithCaption({
  src,
  alt,
  width,
  height,
  caption,
  priority = false,
  sizes,
  className,
  showRankCaption = false,
  rankCaption,
  mat = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  showRankCaption?: boolean;
  rankCaption?: string;
  /** Navy mat around a proof screenshot. */
  mat?: boolean;
}) {
  if (!caption.trim()) {
    throw new Error('FigureWithCaption requires a non-empty caption.');
  }

  return (
    <figure className={cn('min-w-0', className)}>
      {mat ? (
        <div className="border border-navy/15 bg-navy p-2 shadow-[0_18px_40px_rgba(11,31,51,0.14)] sm:p-3">
          <div
            className="overflow-hidden bg-cream"
            style={{ aspectRatio: `${width} / ${height}` }}
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              priority={priority}
              loading={priority ? 'eager' : 'lazy'}
              sizes={sizes ?? '(min-width: 1024px) 720px, 100vw'}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      ) : (
        <div
          className="overflow-hidden rounded-sm border border-rule bg-cream-2"
          style={{ aspectRatio: `${width} / ${height}` }}
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            loading={priority ? 'eager' : 'lazy'}
            sizes={sizes ?? '(min-width: 1024px) 720px, 100vw'}
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <figcaption className="mt-3 max-w-3xl text-body-sm leading-[1.55] text-stone">
        {caption}
      </figcaption>
      {showRankCaption && rankCaption ? (
        <RankGridCaption>{rankCaption}</RankGridCaption>
      ) : null}
    </figure>
  );
}
