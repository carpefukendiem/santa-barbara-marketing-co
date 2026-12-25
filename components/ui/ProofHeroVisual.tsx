'use client';

import Image from 'next/image';
import { useEffect, useRef, type PointerEvent } from 'react';
import type { SiteImage } from '@/data/images';
import { HERO_IMAGE_QUALITY } from '@/lib/heroImage';
import styles from './proof-hero.module.css';

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function ProofHeroVisual({ image }: { image: SiteImage }) {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const section = frame.closest('section');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = clamp(-rect.top / Math.max(rect.height, 1), 0, 1);
      frame.style.setProperty('--hero-y', `${progress * -14}px`);
      frame.style.setProperty('--hero-scale', String(1 - progress * 0.028));
    };
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frame = event.currentTarget;
    const rect = frame.getBoundingClientRect();
    frame.style.setProperty(
      '--sheen-x',
      `${((event.clientX - rect.left) / rect.width) * 100}%`,
    );
    frame.style.setProperty(
      '--sheen-y',
      `${((event.clientY - rect.top) / rect.height) * 100}%`,
    );
    frame.dataset.sheen = 'on';
  };

  return (
    <div
      ref={frameRef}
      className={styles.frame}
      data-proof-frame=""
      onPointerMove={onPointerMove}
      onPointerLeave={(event) => {
        event.currentTarget.dataset.sheen = 'off';
      }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority
        fetchPriority="high"
        loading="eager"
        quality={HERO_IMAGE_QUALITY}
        sizes="(max-width: 1024px) 100vw, 48vw"
        className={styles.image}
      />
      <span className={styles.sheen} aria-hidden="true" />
    </div>
  );
}
