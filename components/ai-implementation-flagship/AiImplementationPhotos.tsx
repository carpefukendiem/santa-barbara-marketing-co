import { SiteAuditPhoto } from '@/components/site-audit/SiteAuditPhoto'
import styles from './ai-implementation.module.css'

const photos = {
  hero: {
    src: '/images/site-audit/ai-implementation/hero.webp',
    alt: 'Two people packing orders into a cardboard box at a wooden worktable, with a laptop and stacked shipping boxes nearby.',
  },
  body1: {
    src: '/images/site-audit/ai-implementation/body-1.webp',
    alt: 'Two woodworkers reviewing sketches and a laptop at a workbench covered with tools.',
  },
  body2: {
    src: '/images/site-audit/ai-implementation/body-2.webp',
    alt: 'A service technician in orange coveralls standing at the open back of a white work van loaded with equipment.',
  },
  body3: {
    src: '/images/site-audit/ai-implementation/body-3.webp',
    alt: 'Staff working behind the front desk of a dental office in Beverly Hills, with daylight coming through the glass doors.',
  },
} as const

export function AiImplementationHeroPhoto() {
  return (
    <SiteAuditPhoto
      src={photos.hero.src}
      alt={photos.hero.alt}
      priority
      sizes="(min-width: 1100px) 52vw, 100vw"
      frameClassName={`${styles.photoFrame} ${styles.heroPhoto}`}
      imageClassName={`${styles.photoImage} ${styles.heroPhotoImage}`}
    />
  )
}

export function AiImplementationBodyPhoto({
  slot,
}: {
  slot: 'body1' | 'body2' | 'body3'
}) {
  const photo = photos[slot]
  const frame =
    slot === 'body1'
      ? styles.body1Frame
      : slot === 'body2'
        ? styles.body2Frame
        : styles.body3Frame
  const image =
    slot === 'body1'
      ? styles.body1Image
      : slot === 'body2'
        ? styles.body2Image
        : styles.body3Image

  return (
    <SiteAuditPhoto
      src={photo.src}
      alt={photo.alt}
      sizes="(min-width: 1100px) 46vw, 100vw"
      frameClassName={`${styles.photoFrame} ${frame}`}
      imageClassName={`${styles.photoImage} ${image}`}
    />
  )
}
