'use client'

import { useState } from 'react'
import styles from './google-ads.module.css'

type AnatomyState = 'before' | 'after'

export function CampaignAnatomySwitcher() {
  const [state, setState] = useState<AnatomyState>('after')

  return (
    <div>
      <div className={styles.toggle} role="group" aria-label="Campaign anatomy">
        <button
          type="button"
          aria-pressed={state === 'before'}
          onClick={() => setState('before')}
        >
          Before: Broad Match & Homepage Dump
        </button>
        <button
          type="button"
          aria-pressed={state === 'after'}
          onClick={() => setState('after')}
        >
          After: Exact-Intent Search + Tracked Landing Page
        </button>
      </div>

      <div className={styles.anatomyGrid}>
        <div className={styles.anatomyPanel}>
          <h3>
            {state === 'before'
              ? 'What a leaking account looks like'
              : 'What a tuned local campaign looks like'}
          </h3>
          {state === 'before' ? (
            <ul className={styles.metricList}>
              <li>
                <strong>Match type</strong>
                <span>Broad match on pretty keywords. Vacation, best, and DIY searches spend the budget.</span>
              </li>
              <li>
                <strong>Final URL</strong>
                <span>Every ad dumps onto the homepage. The query and the page do not match.</span>
              </li>
              <li>
                <strong>Geo</strong>
                <span>Presence or interest, plus a radius that swallows cities you will never drive to.</span>
              </li>
              <li>
                <strong>Tracking</strong>
                <span>A page view counts as a conversion. The phone stays quiet.</span>
              </li>
              <li>
                <strong>Search terms</strong>
                <span>No weekly negatives. Junk queries repeat until the card is empty.</span>
              </li>
            </ul>
          ) : (
            <ul className={styles.metricList}>
              <li>
                <strong>Match type</strong>
                <span>Exact and phrase on hire-intent searches. Broader match waits until negatives are in place.</span>
              </li>
              <li>
                <strong>Final URL</strong>
                <span>A landing page for that service, with a phone number a thumb can hit.</span>
              </li>
              <li>
                <strong>Geo</strong>
                <span>Santa Barbara, Goleta, Montecito, and Carpinteria when those cities are actually in scope.</span>
              </li>
              <li>
                <strong>Tracking</strong>
                <span>Call and form events. Our CRM records the source so a click is not treated as a job.</span>
              </li>
              <li>
                <strong>Search terms</strong>
                <span>DIY, jobs, and trip-planning queries sit on the negative-keyword shield.</span>
              </li>
            </ul>
          )}
        </div>

        <div className={styles.anatomyPanel}>
          <h3>{state === 'before' ? 'Homepage dump' : 'Tracked landing page'}</h3>
          {state === 'before' ? (
            <div className={styles.pageMock}>
              <p className={styles.mockUrl}>www.example-shop.com/</p>
              <p className={styles.mockTitle}>Welcome to our company</p>
              <p className={styles.mockCopy}>
                A brochure hero, a slider, and a contact form three screens down.
                The ad promised an emergency plumber. The page talks about the
                brand.
              </p>
              <p className={styles.mockWarn}>No call asset. No query match. No CRM source.</p>
            </div>
          ) : (
            <div className={styles.pageMock}>
              <p className={styles.mockUrl}>www.example-shop.com/santa-barbara-plumber</p>
              <p className={styles.mockTitle}>Emergency plumber in Santa Barbara</p>
              <p className={styles.mockCopy}>
                The headline repeats the search. The phone sits on the first
                screen. Hours, service area, and the next step are obvious.
              </p>
              <div className={styles.mockCtas}>
                <span>Call now</span>
                <span>Service area</span>
              </div>
              <p className={styles.mockOk}>Call tracked into our CRM with the query attached.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
