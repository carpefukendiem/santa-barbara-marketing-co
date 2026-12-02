'use client';

import { useEffect } from 'react';
import type { HomepageVariantId } from '@/data/homepage-variants';
import { claritySet, clarityVariantLabel } from '@/lib/clarity';

const MAX_ATTEMPTS = 50;
const RETRY_MS = 100;

/**
 * Tag the homepage session with the variant this render already resolved
 * (cookie, ?variant= force, or bot fallback). One set per mount.
 */
export function ClarityHomepageVariant({
  variant,
}: {
  variant: HomepageVariantId;
}) {
  useEffect(() => {
    const label = clarityVariantLabel(variant);
    let cancelled = false;
    let attempts = 0;
    let timer = 0;

    const tick = () => {
      if (cancelled) return;
      if (claritySet('hp_variant', label)) return;
      attempts += 1;
      if (attempts >= MAX_ATTEMPTS) return;
      timer = window.setTimeout(tick, RETRY_MS);
    };

    // Defer so a strict-mode remount cancels the first schedule before it fires.
    timer = window.setTimeout(tick, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [variant]);

  return null;
}
