import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import type { SiteImage } from '@/data/images';

export type LocationCardProps = {
  href: string;
  city: string;
  tagline: string;
  image: SiteImage;
  className?: string;
  style?: CSSProperties;
};

export function LocationCard({
  href,
  city,
  tagline,
  image,
  className,
  style,
}: LocationCardProps) {
  const proof = image.src.startsWith('/images/heroes/');

  return (
    <Link href={href} className={cn('group block', className)} style={style}>
      <div
        className={cn(
          'relative overflow-hidden bg-sand',
          proof ? 'aspect-[4/3]' : 'aspect-[3/4]',
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading="eager"
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 25vw"
          quality={78}
          className={
            proof
              ? 'object-contain object-center'
              : 'object-cover grayscale transition duration-500 group-hover:grayscale-0'
          }
          style={{ objectPosition: image.focalPoint }}
        />
      </div>
      <p className="mt-5 font-display text-4xl font-light">{city}</p>
      <p className="mt-2 font-mono text-sm uppercase tracking-[0.12em] text-stone">
        {tagline}
      </p>
      <span className="mt-4 block h-px bg-current opacity-20" aria-hidden="true" />
    </Link>
  );
}
