'use client'

import { useState } from 'react'
import styles from './goleta-web-design.module.css'

type BuildState = 'before' | 'after'

export function BuildSwitcher() {
  const [state, setState] = useState<BuildState>('after')
  const after = state === 'after'

  return (
    <div>
      <div className={styles.toggle} role="group" aria-label="DIY template versus custom Goleta build">
        <button
          type="button"
          aria-pressed={state === 'before'}
          onClick={() => setState('before')}
        >
          Slow DIY Template
        </button>
        <button
          type="button"
          aria-pressed={state === 'after'}
          onClick={() => setState('after')}
        >
          Custom Goleta Build
        </button>
      </div>

      <div className={styles.anatomyGrid}>
        <div className={styles.mockSite} data-build-state={state}>
          {after ? (
            <>
              <div className={styles.mockBar}>
                <strong>Hollister Home Repair</strong>
                <span>Goleta</span>
              </div>
              <div className={styles.mockHero}>
                <p>Same-day repair</p>
                <h3>Call now. The number stays on screen.</h3>
                <p>Custom build, local schema, and a form that reaches our CRM.</p>
              </div>
              <div className={styles.mockForm}>
                <span>Name</span>
                <span>Phone</span>
                <span>What needs fixing?</span>
                <strong>Send to our CRM</strong>
              </div>
              <div className={styles.mockTap}>Tap to call</div>
            </>
          ) : (
            <>
              <div className={styles.mockBarBusy}>
                <span>Home</span>
                <span>About</span>
                <span>Blog</span>
                <span>Gallery</span>
                <span>Shop</span>
                <span>More</span>
              </div>
              <div className={styles.mockHeroBusy}>
                <p>Welcome to our website</p>
                <h3>A slider, a popup, and a phone number in the footer.</h3>
                <p>Plugin pile, uncompressed photos, and a form with nine fields.</p>
              </div>
              <div className={styles.mockPopup}>Subscribe before you can call</div>
              <div className={styles.mockFooterHide}>Phone buried in the footer</div>
            </>
          )}
        </div>

        <div className={styles.anatomyPanel}>
          <h3>
            {after
              ? 'What the custom Goleta build keeps on screen'
              : 'What the slow DIY template hides'}
          </h3>
          <ul className={styles.metricList}>
            {after ? (
              <>
                <li>
                  <strong>Mobile first screen</strong>
                  <span>Headline, hours, and tap to call sit above the fold in Old Town or Isla Vista.</span>
                </li>
                <li>
                  <strong>Speed</strong>
                  <span>Build target LCP 0.9s. No slider, no unused plugin CSS on Hollister.</span>
                </li>
                <li>
                  <strong>Lead routing</strong>
                  <span>A 3-field form and missed calls land in our CRM.</span>
                </li>
                <li>
                  <strong>Local SEO and schema</strong>
                  <span>LocalBusiness, Service, and FAQPage match the visible page.</span>
                </li>
              </>
            ) : (
              <>
                <li>
                  <strong>Mobile first screen</strong>
                  <span>A popup covers the number. The visitor opens the next listing.</span>
                </li>
                <li>
                  <strong>Speed</strong>
                  <span>Hero video and plugin scripts stall on a phone near campus.</span>
                </li>
                <li>
                  <strong>Lead routing</strong>
                  <span>The form emails an inbox. Missed calls go to voicemail.</span>
                </li>
                <li>
                  <strong>Local SEO and schema</strong>
                  <span>Thin pages, missing schema, and a NAP that does not match the listing.</span>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}
