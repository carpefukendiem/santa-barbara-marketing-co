import Image from 'next/image';
import { Reveal } from '@/components/ui/Reveal';
import type { ALaCarteService } from '@/data/a-la-carte-services';
import styles from './visual-showcase.module.css';

export function ALaCarteVisualShowcase({
  service,
}: {
  service: ALaCarteService;
}) {
  return (
    <section
      className={styles.showcase}
      data-theme={service.theme}
      aria-labelledby={`${service.slug}-visual`}
    >
      <div className={styles.inner}>
        <Reveal>
          <div className={styles.layout}>
            <figure className={styles.frame}>
              <Image
                src={service.visualSrc}
                alt={service.visualAlt}
                width={1280}
                height={720}
                className={styles.image}
                sizes="(min-width: 980px) 58vw, 100vw"
              />
            </figure>
            <div className={styles.copy}>
              <p className={styles.kicker}>White-glove craft</p>
              <h2 id={`${service.slug}-visual`}>{service.visualTitle}</h2>
              <p className={styles.lead}>{service.visualLead}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
