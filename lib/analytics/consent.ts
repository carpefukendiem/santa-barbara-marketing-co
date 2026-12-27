/**
 * Consent Mode v2 defaults. US marketing property, storage granted, no consent
 * banner. Runs in the document head before GTM.
 */
export const CONSENT_DEFAULT_SCRIPT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=window.gtag||gtag;gtag('consent','default',{'ad_storage':'granted','ad_user_data':'granted','ad_personalization':'granted','analytics_storage':'granted','wait_for_update':500});`
