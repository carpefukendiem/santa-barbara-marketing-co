'use client';

import { useEffect } from 'react';
import { useBundle } from '@/components/a-la-carte/BundleProvider';

export function ClearBundleOnSuccess() {
  const { clear, ready } = useBundle();

  useEffect(() => {
    if (!ready) return;
    clear();
  }, [clear, ready]);

  return null;
}
