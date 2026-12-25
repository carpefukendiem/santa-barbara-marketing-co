import Image from 'next/image';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import type { BodyVisual } from '@/data/inbodyVisuals';
import styles from './editorial-figure.module.css';

const INBODY_IMAGE_SIZES =
  '(max-width: 1024px) calc(100vw - 3rem), min(1200px, calc(100vw - 7rem))';

export function EditorialFigure({ visual }: { visual: BodyVisual }) {
  return (
    <Reveal>
      <figure className={styles.figure}>
        <div className={styles.frame} data-editorial-frame="">
          <Image
            src={visual.src}
            alt={visual.alt}
            width={1200}
            height={800}
            loading="lazy"
            sizes={INBODY_IMAGE_SIZES}
            className={styles.image}
          />
        </div>
        {visual.caption ? (
          <figcaption className={styles.caption}>{visual.caption}</figcaption>
        ) : null}
      </figure>
    </Reveal>
  );
}

export function BodyVisualSection({
  visual,
  bg = 'white',
}: {
  visual?: BodyVisual;
  bg?: 'white' | 'sand' | 'cream';
}) {
  if (!visual) return null;

  return (
    <Section bg={bg} py="py-12 lg:py-16">
      <EditorialFigure visual={visual} />
    </Section>
  );
}
