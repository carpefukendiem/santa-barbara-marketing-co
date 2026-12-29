import Image from 'next/image'
import { HERO_IMAGE_QUALITY } from '@/lib/heroImage'

export function SiteAuditPhoto({
  src,
  alt,
  sizes,
  priority = false,
  frameClassName,
  imageClassName,
}: {
  src: string
  alt: string
  sizes: string
  priority?: boolean
  frameClassName: string
  imageClassName: string
}) {
  return (
    <div className={frameClassName}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        fetchPriority={priority ? 'high' : undefined}
        quality={priority ? HERO_IMAGE_QUALITY : undefined}
        loading={priority ? undefined : 'lazy'}
        sizes={sizes}
        className={imageClassName}
      />
    </div>
  )
}
