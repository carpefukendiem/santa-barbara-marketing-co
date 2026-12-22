import { ga4MeasurementId } from '@/lib/ga4';
import { gtmContainerId } from '@/lib/gtm';
import { DeferredThirdPartyScripts } from '@/components/seo/DeferredThirdPartyScripts';

/**
 * GTM + optional GA4. Queue stubs ship immediately so pre-load events are
 * never dropped. The container itself waits for first interaction or a
 * delayed idle fallback so it stays out of the initial TBT window.
 */
export function AnalyticsScripts() {
  const gtmId = gtmContainerId();
  const ga4Id = ga4MeasurementId();

  return (
    <>
      <script
        id="gtm-datalayer"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=window.gtag||gtag;`,
        }}
      />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
          height="0"
          width="0"
          className="hidden"
          title="Google Tag Manager"
        />
      </noscript>
      <DeferredThirdPartyScripts gtmId={gtmId} ga4Id={ga4Id} />
    </>
  );
}
