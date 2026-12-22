'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const GhlChatWidget = dynamic(
  () =>
    import('@/components/seo/GhlChatWidget').then((mod) => mod.GhlChatWidget),
  { ssr: false },
);

/**
 * Keep the chat widget out of the initial hydration bundle. Mount it after
 * first interaction or a short idle delay, matching the previous loader.
 */
export function DeferredChatWidget() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const activate = () => {
      setReady(true);
      cleanup();
    };

    const onInteract = () => activate();

    const cleanup = () => {
      window.removeEventListener('scroll', onInteract);
      window.removeEventListener('pointerdown', onInteract);
      window.removeEventListener('keydown', onInteract);
      if (idleId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };

    window.addEventListener('scroll', onInteract, { once: true, passive: true });
    window.addEventListener('pointerdown', onInteract, { once: true });
    window.addEventListener('keydown', onInteract, { once: true });

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(activate, { timeout: 4000 });
    } else {
      timeoutId = setTimeout(activate, 3500);
    }

    return cleanup;
  }, [ready]);

  if (!ready) return null;
  return <GhlChatWidget />;
}
