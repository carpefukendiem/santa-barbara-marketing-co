'use client';

import { Suspense, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import { PublicTags } from '@/components/analytics/PublicTags';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SkipLink } from '@/components/layout/SkipLink';
import { StickyMobileCta } from '@/components/layout/StickyMobileCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { AttributionCapture } from '@/components/analytics/AttributionCapture';
import { AbTracker } from '@/components/analytics/AbTracker';
import { BookCallProvider } from '@/components/booking/BookCallModal';
import { PastClientsStrip } from '@/components/sections/PastClientsStrip';
import { GhlChatWidget } from '@/components/seo/GhlChatWidget';
import { sitewideGraph } from '@/lib/schema';

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isDemo = pathname === '/demos' || pathname.startsWith('/demos/');
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');

  if (isAdmin) {
    return <>{children}</>;
  }

  if (isDemo) {
    return (
      <>
        <PublicTags />
        {children}
      </>
    );
  }

  return (
    <>
      <PublicTags />
      <Analytics />
      <BookCallProvider>
        <JsonLd data={sitewideGraph()} />
        <SkipLink />
        <Header />
        <main id="main">{children}</main>
        <PastClientsStrip />
        <Footer />
        <StickyMobileCta />
        <Suspense fallback={null}>
          <AttributionCapture />
        </Suspense>
        <Suspense fallback={null}>
          <AbTracker />
        </Suspense>
        <GhlChatWidget />
      </BookCallProvider>
    </>
  );
}
