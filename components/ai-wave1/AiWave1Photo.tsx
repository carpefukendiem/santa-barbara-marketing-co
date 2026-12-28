import Image from 'next/image'
import type { AiWave1Photo as Photo } from '@/data/aiWave1Pages'
import styles from './ai-wave1.module.css'

export function AiWave1Photo({
  photo,
  caption,
  priority = false,
}: {
  photo: Photo
  caption?: string
  priority?: boolean
}) {
  return (
    <figure className={styles.photo}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 980px) 540px, 100vw"
        priority={priority}
      />
      {caption ? <figcaption className={styles.photoCaption}>{caption}</figcaption> : null}
    </figure>
  )
}
