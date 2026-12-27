import { type ReactNode } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FooterGate } from '@/components/layout/FooterGate';
import { ChromeGate } from '@/components/layout/ChromeGate';
import { SkipLink } from '@/components/layout/SkipLink';
import { StickyMobileCta } from '@/components/layout/StickyMobileCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { PublicTags } from '@/components/analytics/PublicTags';
import { BookCallProvider } from '@/components/booking/BookCallModal';
import { BundleRoot } from '@/components/a-la-carte/BundleRoot';
import { PastClientsStrip } from '@/components/sections/PastClientsStrip';
import { DeferredChatWidget } from '@/components/seo/DeferredChatWidget';
import { SiteTrackers } from '@/components/analytics/SiteTrackers';
import { sitewideGraph } from '@/lib/schema';

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <PublicTags />
      <ChromeGate bare={children}>
        <BookCallProvider>
          <BundleRoot>
            <JsonLd data={sitewideGraph()} />
            <SkipLink />
            <Header />
            <main id="main">{children}</main>
            <PastClientsStrip />
            <FooterGate full={<Footer />} minimal={<Footer minimal />} />
            <StickyMobileCta />
            <SiteTrackers />
            <DeferredChatWidget />
          </BundleRoot>
        </BookCallProvider>
      </ChromeGate>
    </>
  );
}
