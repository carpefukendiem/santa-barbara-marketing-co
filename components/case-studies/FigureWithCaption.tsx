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
}) {
  if (!caption.trim()) {
    throw new Error('FigureWithCaption requires a non-empty caption.');
  }

  return (
    <figure className={cn('min-w-0', className)}>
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
      <figcaption className="mt-3 max-w-3xl text-body-sm leading-[1.55] text-stone">
        {caption}
      </figcaption>
      {showRankCaption && rankCaption ? (
        <RankGridCaption>{rankCaption}</RankGridCaption>
      ) : null}
    </figure>
  );
}
