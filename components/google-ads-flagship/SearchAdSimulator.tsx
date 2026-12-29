'use client'

import { useMemo, useState } from 'react'
import { verticalAds, type VerticalId } from '@/data/googleAdsFlagship'
import styles from './google-ads.module.css'

export function SearchAdSimulator() {
  const [active, setActive] = useState<VerticalId>('plumbing-hvac')
  const vertical = useMemo(() => {
    const match = verticalAds.find((item) => item.id === active)
    return match ?? verticalAds[0]
  }, [active])

  if (!vertical) return null

  const { ad } = vertical

  return (
    <div className={styles.simulator} data-ad-simulator="">
      <div className={styles.simHead}>
        <div>
          <p className={styles.simTitle}>Live search ad and call tracking</p>
          <p className={styles.simNote}>
            A working model of a tuned Santa Barbara Search ad. Switch the
            vertical. This is not a live client account.
          </p>
        </div>
      </div>

      <div className={styles.tabs} role="tablist" aria-label="Local service verticals">
        {verticalAds.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`gads-tab-${item.id}`}
            aria-selected={item.id === active}
            aria-controls="gads-panel"
            className={styles.tab}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        className={styles.simBody}
        role="tabpanel"
        id="gads-panel"
        aria-labelledby={`gads-tab-${vertical.id}`}
      >
        <article className={styles.serp}>
          <p className={styles.serpQuery}>Google search: {ad.query}</p>
          <p className={styles.sponsored}>Sponsored</p>
          <p className={styles.displayUrl}>{ad.displayUrl}</p>
          <p className={styles.adHeadline}>{ad.headline}</p>
          <p className={styles.adCopy}>{ad.description}</p>
          <div className={styles.adAssets}>
            <span>{ad.callLabel}</span>
            <span>{ad.location}</span>
          </div>
          <ul className={styles.sitelinks}>
            {ad.sitelinks.map((link) => (
              <li key={link}>{link}</li>
            ))}
          </ul>
          <div className={styles.shield}>
            <p className={styles.shieldLabel}>Negative-keyword shield</p>
            <div className={styles.shieldPills}>
              {ad.negatives.map((term) => (
                <span key={term}>{term}</span>
              ))}
            </div>
            <p className={styles.shieldBlock}>
              Blocked: {ad.blockedQuery}
            </p>
          </div>
        </article>

        <aside className={styles.crmCard}>
          <p className={styles.crmKicker}>Our CRM</p>
          <p className={styles.crmTitle}>Call attribution</p>
          <dl className={styles.crmList}>
            <div>
              <dt>Source</dt>
              <dd>{ad.crmSource}</dd>
            </div>
            <div>
              <dt>Query</dt>
              <dd>{ad.query}</dd>
            </div>
            <div>
              <dt>Landing page</dt>
              <dd>{ad.displayUrl}</dd>
            </div>
            <div>
              <dt>Call asset</dt>
              <dd>{ad.callLabel}</dd>
            </div>
          </dl>
          <p className={styles.crmNote}>{ad.crmNote}</p>
        </aside>
      </div>
    </div>
  )
}
