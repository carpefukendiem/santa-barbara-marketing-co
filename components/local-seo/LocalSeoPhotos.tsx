import Image from 'next/image'
import { PhotoCredit } from '@/components/photos/PhotoCredit'
import { HERO_IMAGE_QUALITY } from '@/lib/heroImage'
import styles from './local-seo.module.css'

export const localSeoPhotos = {
  hero: {
    src: '/images/site-audit/local-seo/hero.webp',
    alt: 'State Street in downtown Santa Barbara, lined with palm trees, pedestrians, and storefronts on a sunny day.',
    width: 2400,
    height: 1600,
  },
  body1: {
    src: '/images/site-audit/local-seo/body-1.webp',
    alt: 'Three people talking in a woodworking shop, with a cutting machine and sawdust-covered wooden panels in the foreground.',
    width: 1600,
    height: 1067,
  },
  body2: {
    src: '/images/site-audit/local-seo/body-2.webp',
    alt: 'A staff member in light blue scrubs talking with a smiling customer at a reception counter while holding a tablet with its back to the camera.',
    width: 1600,
    height: 1066,
  },
  body3: {
    src: '/images/site-audit/local-seo/body-3.webp',
    alt: 'Red and green apples in wooden baskets at a farmers market stand.',
    width: 1600,
    height: 1066,
  },
} as const

export function LocalSeoHeroPhoto() {
  const photo = localSeoPhotos.hero
  return (
    <div>
      <div className={styles.heroPhoto}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          fetchPriority="high"
          quality={HERO_IMAGE_QUALITY}
          sizes="(min-width: 1100px) 48vw, 100vw"
          className={styles.heroPhotoImage}
        />
      </div>
      <PhotoCredit
        photographer="Thomas Camargo"
        licenseLabel="CC BY 3.0"
        licenseHref="https://creativecommons.org/licenses/by/3.0/"
        sourceHref="https://commons.wikimedia.org/wiki/File:State_Street,_Santa_Barbara_-_panoramio_(1).jpg"
      />
    </div>
  )
}

export function LocalSeoBodyPhoto({
  photo,
  frameClassName,
  imageClassName,
  sizes,
}: {
  photo: (typeof localSeoPhotos)[keyof typeof localSeoPhotos]
  frameClassName?: string
  imageClassName?: string
  sizes: string
}) {
  return (
    <div className={`${styles.bodyPhoto} ${frameClassName ?? ''}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        loading="lazy"
        sizes={sizes}
        className={`${styles.bodyPhotoImage} ${imageClassName ?? ''}`}
      />
    </div>
  )
}
