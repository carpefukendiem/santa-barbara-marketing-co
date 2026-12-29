import { PhotoCredit } from '@/components/photos/PhotoCredit'
import { SiteAuditPhoto } from '@/components/site-audit/SiteAuditPhoto'
import styles from './batch3-photos.module.css'

const photos = {
  ecommerceHero: {
    src: '/images/site-audit/ecommerce-websites/hero.webp',
    alt: 'A potter in a gray apron shaping clay on a pottery wheel, with shelves of ceramics behind him.',
  },
  ecommerceBody1: {
    src: '/images/site-audit/ecommerce-websites/body-1.webp',
    alt: 'A gardener in blue coveralls crouching among evergreen shrubs in a plant nursery and trimming the foliage.',
  },
  ecommerceBody2: {
    src: '/images/site-audit/ecommerce-websites/body-2.webp',
    alt: 'Friends sharing pizza and other dishes across a wooden restaurant table set with drinks and a bowl of olives.',
  },
  ecommerceBody3: {
    src: '/images/site-audit/ecommerce-websites/body-3.webp',
    alt: 'Castillo Street in Santa Barbara at dusk, with palm trees, large shade trees, streetlights, and traffic lights at an intersection.',
  },
  gbpHero: {
    src: '/images/site-audit/google-business-profile/hero.webp',
    alt: 'A palm-lined street in Santa Barbara on a sunny afternoon, with cars, a bike lane, and people walking beside a park.',
  },
  gbpBody1: {
    src: '/images/site-audit/google-business-profile/body-1.webp',
    alt: 'A cook in a white jacket holding two plates of stir-fried noodles and vegetables in a restaurant kitchen.',
  },
  gbpBody2: {
    src: '/images/site-audit/google-business-profile/body-2.webp',
    alt: 'A carpenter wearing a hard hat and a leather tool belt standing beside the wooden frame of a house under construction.',
  },
  gbpBody3: {
    src: '/images/site-audit/google-business-profile/body-3.webp',
    alt: 'A landscaper in a yellow plaid shirt and gloves trimming green shrubs with long garden shears.',
  },
  citationHero: {
    src: '/images/site-audit/local-citation-campaign/hero.webp',
    alt: 'An electrician wearing glasses inspecting the wiring inside an open electrical panel in a home utility room.',
  },
  citationBody1: {
    src: '/images/site-audit/local-citation-campaign/body-1.webp',
    alt: 'A house cleaner in an apron vacuuming a wooden living-room floor while a man sits on the sofa behind her.',
  },
  citationBody2: {
    src: '/images/site-audit/local-citation-campaign/body-2.webp',
    alt: 'A courier holding a cardboard package beside a white delivery van while a customer checks a clipboard on a city street.',
  },
  citationBody3: {
    src: '/images/site-audit/local-citation-campaign/body-3.webp',
    alt: 'A sunny street in Solvang lined with Danish-style buildings, decorated Christmas trees, and people walking past shops.',
  },
} as const

type Slot = keyof typeof photos

const frames: Record<Slot, string> = {
  ecommerceHero: `${styles.photoFrame} ${styles.ecommerceHero}`,
  ecommerceBody1: `${styles.photoFrame} ${styles.ecommerceBody1}`,
  ecommerceBody2: `${styles.photoFrame} ${styles.ecommerceBody2}`,
  ecommerceBody3: `${styles.photoFrame} ${styles.ecommerceBody3}`,
  gbpHero: `${styles.photoFrame} ${styles.gbpHero}`,
  gbpBody1: `${styles.photoFrame} ${styles.gbpBody1}`,
  gbpBody2: `${styles.photoFrame} ${styles.gbpBody2}`,
  gbpBody3: `${styles.photoFrame} ${styles.gbpBody3}`,
  citationHero: `${styles.photoFrame} ${styles.citationHero}`,
  citationBody1: `${styles.photoFrame} ${styles.citationBody1}`,
  citationBody2: `${styles.photoFrame} ${styles.citationBody2}`,
  citationBody3: `${styles.photoFrame} ${styles.citationBody3}`,
}

const images: Record<Slot, string> = {
  ecommerceHero: `${styles.photoImage} ${styles.ecommerceHeroImage}`,
  ecommerceBody1: `${styles.photoImage} ${styles.ecommerceBody1Image}`,
  ecommerceBody2: `${styles.photoImage} ${styles.ecommerceBody2Image}`,
  ecommerceBody3: `${styles.photoImage} ${styles.ecommerceBody3Image}`,
  gbpHero: `${styles.photoImage} ${styles.gbpHeroImage}`,
  gbpBody1: `${styles.photoImage} ${styles.gbpBody1Image}`,
  gbpBody2: `${styles.photoImage} ${styles.gbpBody2Image}`,
  gbpBody3: `${styles.photoImage} ${styles.gbpBody3Image}`,
  citationHero: `${styles.photoImage} ${styles.citationHeroImage}`,
  citationBody1: `${styles.photoImage} ${styles.citationBody1Image}`,
  citationBody2: `${styles.photoImage} ${styles.citationBody2Image}`,
  citationBody3: `${styles.photoImage} ${styles.citationBody3Image}`,
}

export function Batch3Photo({
  slot,
  priority = false,
}: {
  slot: Slot
  priority?: boolean
}) {
  const photo = photos[slot]
  return (
    <SiteAuditPhoto
      src={photo.src}
      alt={photo.alt}
      priority={priority}
      sizes={priority ? '(min-width: 980px) 52vw, 100vw' : '(min-width: 980px) 46vw, 100vw'}
      frameClassName={frames[slot]}
      imageClassName={images[slot]}
    />
  )
}

export function EcommerceBody3Credit() {
  return (
    <PhotoCredit
      photographer="Davide D'Amico"
      licenseLabel="CC BY-SA 2.0"
      licenseHref="https://creativecommons.org/licenses/by-sa/2.0/"
      sourceHref="https://commons.wikimedia.org/wiki/File:Castillo_St_(20015092551).jpg"
    />
  )
}

export function GbpHeroCredit() {
  return (
    <PhotoCredit
      photographer="Davide D'Amico"
      licenseLabel="CC BY-SA 2.0"
      licenseHref="https://creativecommons.org/licenses/by-sa/2.0/"
      sourceHref="https://commons.wikimedia.org/wiki/File:Santa_Barbara_(19784667460).jpg"
      tone="dark"
    />
  )
}

export function CitationBody3Credit() {
  return (
    <PhotoCredit
      photographer="Ligocsicnarf89"
      licenseLabel="CC BY 4.0"
      licenseHref="https://creativecommons.org/licenses/by/4.0/"
      sourceHref="https://commons.wikimedia.org/wiki/File:Solvang,_CA_(2025).jpg"
      tone="dark"
    />
  )
}

export { styles as batch3PhotoStyles }
