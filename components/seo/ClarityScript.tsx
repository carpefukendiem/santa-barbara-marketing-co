import Script from 'next/script';
import { clarityBootstrapScript } from '@/lib/clarity';

/** Site-wide Microsoft Clarity. The stub queues calls made before the tag loads. */
export function ClarityScript() {
  return (
    <Script
      id="microsoft-clarity"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: clarityBootstrapScript() }}
    />
  );
}
