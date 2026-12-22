'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';

const AttributionCapture = dynamic(
  () =>
    import('@/components/analytics/AttributionCapture').then(
      (mod) => mod.AttributionCapture,
    ),
  { ssr: false },
);

const AbTracker = dynamic(
  () =>
    import('@/components/analytics/AbTracker').then((mod) => mod.AbTracker),
  { ssr: false },
);

export function SiteTrackers() {
  return (
    <>
      <Suspense fallback={null}>
        <AttributionCapture />
      </Suspense>
      <Suspense fallback={null}>
        <AbTracker />
      </Suspense>
    </>
  );
}
