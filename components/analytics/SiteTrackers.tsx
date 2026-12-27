'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';

const AbTracker = dynamic(
  () =>
    import('@/components/analytics/AbTracker').then((mod) => mod.AbTracker),
  { ssr: false },
);

export function SiteTrackers() {
  return (
    <Suspense fallback={null}>
      <AbTracker />
    </Suspense>
  );
}
