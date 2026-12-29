import { SiteAuditPhoto } from '@/components/site-audit/SiteAuditPhoto'
import styles from './ai-wave1.module.css'

const photos = {
  receptionistHero: {
    src: '/images/site-audit/ai-receptionist/hero.webp',
    alt: 'A smiling receptionist in a dark blazer working at a wooden front desk beside a computer monitor.',
  },
  receptionistBody1: {
    src: '/images/site-audit/ai-receptionist/body-1.webp',
    alt: 'A florist in a green apron talking on the phone while arranging flowers in her shop.',
  },
  receptionistBody2: {
    src: '/images/site-audit/ai-receptionist/body-2.webp',
    alt: 'A boutique owner standing behind a glass counter displaying watches and jewelry, with clothing racks in the foreground.',
  },
  receptionistBody3: {
    src: '/images/site-audit/ai-receptionist/body-3.webp',
    alt: 'A host smiling behind the wooden front desk of a boutique inn, with a map and a service bell on the counter.',
  },
  consultingHero: {
    src: '/images/site-audit/ai-consulting/hero.webp',
    alt: 'Two people reviewing large plans together inside a house with unfinished wooden walls during a renovation.',
  },
  consultingBody1: {
    src: '/images/site-audit/ai-consulting/body-1.webp',
    alt: 'Two colleagues holding notebooks and talking beside shelves of plants in a bright studio.',
  },
  consultingBody2: {
    src: '/images/site-audit/ai-consulting/body-2.webp',
    alt: 'A bakery employee taking an order on a tablet from two customers beside a glass display case of pastries.',
  },
  consultingBody3: {
    src: '/images/site-audit/ai-consulting/body-3.webp',
    alt: 'A practitioner in black scrubs talking with a seated client wearing a blue cardigan during a consultation at a med spa in Santa Ana.',
  },
} as const

type Slot = keyof typeof photos

const frames: Record<Slot, string> = {
  receptionistHero: `${styles.photoFrame} ${styles.receptionistHero}`,
  receptionistBody1: `${styles.photoFrame} ${styles.receptionistBody1}`,
  receptionistBody2: `${styles.photoFrame} ${styles.receptionistBody2}`,
  receptionistBody3: `${styles.photoFrame} ${styles.receptionistBody3}`,
  consultingHero: `${styles.photoFrame} ${styles.consultingHero}`,
  consultingBody1: `${styles.photoFrame} ${styles.consultingBody1}`,
  consultingBody2: `${styles.photoFrame} ${styles.consultingBody2}`,
  consultingBody3: `${styles.photoFrame} ${styles.consultingBody3}`,
}

const images: Record<Slot, string> = {
  receptionistHero: `${styles.photoImage} ${styles.receptionistHeroImage}`,
  receptionistBody1: `${styles.photoImage} ${styles.receptionistBody1Image}`,
  receptionistBody2: `${styles.photoImage} ${styles.receptionistBody2Image}`,
  receptionistBody3: `${styles.photoImage} ${styles.receptionistBody3Image}`,
  consultingHero: `${styles.photoImage} ${styles.consultingHeroImage}`,
  consultingBody1: `${styles.photoImage} ${styles.consultingBody1Image}`,
  consultingBody2: `${styles.photoImage} ${styles.consultingBody2Image}`,
  consultingBody3: `${styles.photoImage} ${styles.consultingBody3Image}`,
}

export function AiBatch2Photo({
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
