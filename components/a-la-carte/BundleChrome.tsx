'use client';

import { useEffect, useId, useRef } from 'react';
import { ALaCartePayButton } from '@/components/a-la-carte/ALaCartePayButton';
import { CheckoutCta } from '@/components/a-la-carte/CheckoutCta';
import { useBundle } from '@/components/a-la-carte/BundleProvider';
import { checkoutUrlFor, localCitationCampaign } from '@/data/a-la-carte-services';
import { formatBundleUsd } from '@/lib/a-la-carte-bundle';
import { CITATION_BUNDLE_NOTE } from '@/lib/a-la-carte-checkout';
import styles from './bundle.module.css';

export function BundleChrome() {
  const {
    summary,
    drawerOpen,
    openDrawer,
    closeDrawer,
    remove,
    ready,
  } = useBundle();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = summary.services.length;

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [closeDrawer, drawerOpen]);

  useEffect(() => {
    if (!ready) return;
    document.body.style.paddingBottom = count > 0 ? '5.75rem' : '';
    return () => {
      document.body.style.paddingBottom = '';
    };
  }, [count, ready]);

  if (!ready || count === 0) return null;

  const citationOnly =
    count === 1 && summary.services[0]?.slug === 'local-citation-campaign';
  const citationInBundle = summary.services.some(
    (service) => service.slug === 'local-citation-campaign',
  );
  const citationMixed = citationInBundle && !citationOnly;

  return (
    <>
      {drawerOpen ? null : (
        <div className={styles.bar} role="region" aria-label="Service bundle">
          <button
            type="button"
            className={styles.barButton}
            onClick={openDrawer}
          >
            <span className={styles.barCount}>{count}</span>
            <span>
              {count === 1 ? '1 service in bundle' : `${count} services in bundle`}
            </span>
            <span className={styles.barTotal}>
              {formatBundleUsd(summary.dueToday)} due today
            </span>
          </button>
        </div>
      )}

      {drawerOpen ? (
        <div className={styles.overlay}>
          <button
            type="button"
            className={styles.backdrop}
            aria-label="Close service bundle"
            onClick={closeDrawer}
          />
          <aside
            className={styles.drawer}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            <div className={styles.drawerHead}>
              <div>
                <p className={styles.kicker}>White-glove bundle</p>
                <h2 id={titleId}>Your service bundle</h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                className={styles.closeButton}
                onClick={closeDrawer}
              >
                Close
              </button>
            </div>

            <ul className={styles.itemList}>
              {summary.services.map((service) => (
                <li key={service.slug}>
                  <div>
                    <p className={styles.itemName}>{service.name}</p>
                    <p className={styles.itemPrice}>{service.priceLabel}</p>
                  </div>
                  <button
                    type="button"
                    className={styles.removeButton}
                    onClick={() => remove(service.slug)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <div className={styles.totals}>
              <div>
                <p>Due today</p>
                <p>{formatBundleUsd(summary.dueToday)}</p>
              </div>
              <div>
                <p>Monthly recurring</p>
                <p>{formatBundleUsd(summary.monthlyNow)}</p>
              </div>
            </div>

            {summary.citationMaintenanceLater ? (
              <p className={styles.note}>
                {citationMixed
                  ? CITATION_BUNDLE_NOTE
                  : 'Local Citation Campaign maintenance of $49/mo starts on Day 91. Cancel anytime.'}
              </p>
            ) : null}

            {summary.includesGoogleAds || summary.includesSocialAds ? (
              <p className={styles.note}>
                {summary.includesGoogleAds && summary.includesSocialAds
                  ? 'Ad spend is paid directly to Google and Meta. It is not included in these totals.'
                  : summary.includesGoogleAds
                    ? 'Ad spend is paid directly to Google. It is not included in these totals.'
                    : 'Ad spend is paid directly to Meta. It is not included in these totals.'}
              </p>
            ) : null}

            {citationOnly ? (
              <CheckoutCta
                href={checkoutUrlFor(localCitationCampaign)}
                className={styles.checkoutCta}
              >
                Start my citation campaign
              </CheckoutCta>
            ) : (
              <ALaCartePayButton
                serviceSlugs={summary.services.map((item) => item.slug)}
                className={styles.checkoutCta}
              >
                Checkout this bundle
              </ALaCartePayButton>
            )}
            <a href="tel:8053077600" className={styles.talkLink}>
              Prefer to talk first? Call (805) 307-7600
            </a>
          </aside>
        </div>
      ) : null}
    </>
  );
}
