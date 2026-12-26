'use client'

import { useState } from 'react'
import styles from './strategy.module.css'

type VendorState = 'scattered' | 'system'

export function VendorSwitcher() {
  const [state, setState] = useState<VendorState>('system')
  const system = state === 'system'

  return (
    <div>
      <div
        className={styles.toggle}
        role="group"
        aria-label="Scattered vendors versus one growth system"
      >
        <button
          type="button"
          aria-pressed={state === 'scattered'}
          onClick={() => setState('scattered')}
        >
          Scattered Vendors
        </button>
        <button
          type="button"
          aria-pressed={state === 'system'}
          onClick={() => setState('system')}
        >
          One Santa Barbara Growth System
        </button>
      </div>

      <div className={styles.anatomyGrid}>
        <div className={styles.mockSite} data-vendor-state={state}>
          {system ? (
            <>
              <div className={styles.mockBar}>
                <strong>One growth system</strong>
                <span>Santa Barbara</span>
              </div>
              <div className={styles.mockHero}>
                <p>Website + Local SEO + Google Ads + Our CRM</p>
                <h3>One NAP, one offer, one 90-day scoreboard.</h3>
                <p>
                  The site takes the call. The listing agrees. Ads wait until
                  the page can convert. Every lead lands in our CRM.
                </p>
              </div>
              <div className={styles.mockForm}>
                <span>Website built to take the call</span>
                <span>Local SEO and Google Business Profile</span>
                <span>Search ads only when the phone can answer</span>
                <strong>Routed to our CRM</strong>
              </div>
              <div className={styles.mockTap}>Get started</div>
            </>
          ) : (
            <>
              <div className={styles.mockBarBusy}>
                <span>Web vendor</span>
                <span>SEO shop</span>
                <span>Ads freelancer</span>
                <span>Social intern</span>
                <span>Inbox</span>
              </div>
              <div className={styles.mockHeroBusy}>
                <p>Five logins, five reports</p>
                <h3>Nobody owns the lead after the click.</h3>
                <p>
                  The site, the listing, and the ads tell different stories.
                  Missed calls sit in voicemail.
                </p>
              </div>
              <div className={styles.mockPopup}>
                Each vendor reports a different number
              </div>
              <div className={styles.mockFooterHide}>
                Follow-up depends on someone checking email
              </div>
            </>
          )}
        </div>

        <div className={styles.anatomyPanel}>
          <h3>
            {system
              ? 'What one Santa Barbara growth system keeps aligned'
              : 'What scattered vendors leave unowned'}
          </h3>
          <ul className={styles.metricList}>
            {system ? (
              <>
                <li>
                  <strong>Website</strong>
                  <span>The first phone screen names the offer, hours, and a tap to call.</span>
                </li>
                <li>
                  <strong>Local SEO</strong>
                  <span>The listing, citations, and pages use the same NAP and cities.</span>
                </li>
                <li>
                  <strong>Google Ads</strong>
                  <span>Spend starts after the page and the phone path can convert.</span>
                </li>
                <li>
                  <strong>Our CRM</strong>
                  <span>Forms, missed calls, and the next step live in one full CRM.</span>
                </li>
              </>
            ) : (
              <>
                <li>
                  <strong>Website</strong>
                  <span>A pretty rebuild with no call path and no schema.</span>
                </li>
                <li>
                  <strong>Local SEO</strong>
                  <span>A national package that never looks at the Santa Barbara pin.</span>
                </li>
                <li>
                  <strong>Google Ads</strong>
                  <span>Clicks land on a slow page. Nobody tracks the missed call.</span>
                </li>
                <li>
                  <strong>Follow-up</strong>
                  <span>Leads sit in an inbox. Reports do not agree by Friday.</span>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}
