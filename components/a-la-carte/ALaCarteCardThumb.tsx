import Image from 'next/image';
import type { ALaCarteService } from '@/data/a-la-carte-services';
import styles from './card-thumb.module.css';

export function ALaCarteCardThumb({
  service,
}: {
  service: ALaCarteService;
}) {
  return (
    <span className={styles.thumb}>
      <Image
        src={service.visualSrc}
        alt={service.visualAlt}
        width={1280}
        height={720}
        className={styles.image}
        sizes="(min-width: 1040px) 360px, (min-width: 720px) 45vw, 100vw"
      />
    </span>
  );
}
