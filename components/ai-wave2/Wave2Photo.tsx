import Image from 'next/image'
import type { Wave2Photo as Photo } from '@/content/ai-wave2/photos'
import styles from './wave2-layouts.module.css'

export function Wave2Photo({
  photo,
  slot,
  sizes,
  priority = false,
  caption,
  credit,
  frame = 'landscape',
  objectPosition,
}: {
  photo: Photo
  slot: string
  sizes: string
  priority?: boolean
  caption?: string
  credit?: string
  frame?: 'landscape' | 'portrait' | 'wide' | 'banner' | 'arch' | 'hero' | 'ventura'
  objectPosition?: string
}) {
  return (
    <figure
      className={`${styles.photo} ${styles[`frame_${frame}`]}`}
      data-photo-slot={slot}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        priority={priority}
        quality={78}
        style={objectPosition ? { objectPosition } : undefined}
      />
      {caption || credit ? (
        <figcaption className={styles.caption}>
          {caption}
          {caption && credit ? ' ' : null}
          {credit}
        </figcaption>
      ) : null}
    </figure>
  )
}
