'use client';

import { useEffect } from 'react';
import { deferUntilInteraction } from '@/lib/deferUntilInteraction';
import { clarityBootstrapScript } from '@/lib/clarity';

type DeferredThirdPartyScriptsProps = {
  gtmId?: string;
  ga4Id?: string | null;
  loadClarity?: boolean;
};

function injectGtm(gtmId: string) {
  if (document.querySelector(`script[data-sbmc-gtm="${gtmId}"]`)) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    'gtm.start': new Date().getTime(),
    event: 'gtm.js',
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
  script.setAttribute('data-sbmc-gtm', gtmId);
  const first = document.getElementsByTagName('script')[0];
  first?.parentNode?.insertBefore(script, first);
}

function injectGa4(ga4Id: string) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('js', new Date());
  window.gtag('config', ga4Id);
}

function injectClarity() {
  if (document.querySelector('script[data-sbmc-clarity]')) return;
  const marker = document.createElement('script');
  marker.setAttribute('data-sbmc-clarity', '1');
  marker.text = clarityBootstrapScript();
  document.head.appendChild(marker);
}

/** Loads GTM / Clarity after first interaction or a delayed idle fallback. */
export function DeferredThirdPartyScripts({
  gtmId,
  ga4Id,
  loadClarity = false,
}: DeferredThirdPartyScriptsProps) {
  useEffect(() => {
    return deferUntilInteraction(() => {
      if (gtmId) injectGtm(gtmId);
      if (ga4Id) injectGa4(ga4Id);
      if (loadClarity) injectClarity();
    });
  }, [gtmId, ga4Id, loadClarity]);

  return null;
}
