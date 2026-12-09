'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Scroll hint only. The element is visible on the server and with no
 * JavaScript. We never start at opacity 0: a full-page capture, a reader
 * with reduced motion, and a failed IntersectionObserver all keep the copy.
 * `waiting` asks CSS for a short slide, and only when the reader allows motion.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options?: IntersectionObserverInit,
) {
  const ref = useRef<T | null>(null);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = node.getBoundingClientRect();
    const onScreen = rect.top < window.innerHeight * 0.96 && rect.bottom > 0;
    if (onScreen) return;

    const frame = window.requestAnimationFrame(() => setWaiting(true));
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      setWaiting(false);
    };
    const fallback = window.setTimeout(show, 700);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px 12% 0px', ...options },
    );
    observer.observe(node);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, [options]);

  return { ref, waiting };
}
