'use client'

import { useState } from 'react'
import styles from './local-seo.module.css'

type AnatomyState = 'before' | 'after'

const BEFORE = [
  {
    title: 'Maps visibility',
    body: 'The listing sits under the fold. Nearby competitors take the first three cards.',
  },
  {
    title: 'Mobile click to call',
    body: 'The phone button is buried. A visitor deciding in the parking lot calls someone else.',
  },
  {
    title: 'Review trust',
    body: 'The last review is old. The profile looks quiet, even if the work is good.',
  },
  {
    title: 'Citation consistency',
    body: 'Name, suite, or phone drift across directories. Google has to guess which record is real.',
  },
  {
    title: 'AI search citation',
    body: 'Assistants skip a thin entity. There is no clean LocalBusiness, Service, or FAQ graph to quote.',
  },
] as const

const AFTER = [
  {
    title: 'Maps visibility',
    body: 'The listing holds a top 3 Map Pack slot for the searches the pin can actually win.',
  },
  {
    title: 'Mobile click to call',
    body: 'Call, Directions, and Website sit on the first Maps screen.',
  },
  {
    title: 'Review trust',
    body: 'Recent, specific reviews and owner replies show the business is active this month.',
  },
  {
    title: 'Citation consistency',
    body: 'Google, Apple Maps, Bing, Yelp, and the rest of the set repeat one exact NAP.',
  },
  {
    title: 'AI search citation',
    body: 'JSON-LD for LocalBusiness, Service, and FAQPage matches the visible page, so assistants can cite the entity.',
  },
] as const

export function SearchAnatomySwitcher() {
  const [state, setState] = useState<AnatomyState>('after')
  const rows = state === 'before' ? BEFORE : AFTER

  return (
    <div>
      <div className={styles.toggle} role="group" aria-label="Search anatomy">
        <button
          type="button"
          aria-pressed={state === 'before'}
          onClick={() => setState('before')}
        >
          Before: Buried on Page 2
        </button>
        <button
          type="button"
          aria-pressed={state === 'after'}
          onClick={() => setState('after')}
        >
          After: Top 3 Map Pack + AI Answer
        </button>
      </div>

      <div className={styles.anatomyGrid}>
        <div className={styles.anatomyPanel}>
          <h3>
            {state === 'before'
              ? 'What a buried listing looks like'
              : 'What a top 3 listing looks like'}
          </h3>
          <ul className={styles.metricList}>
            {rows.map((row) => (
              <li key={row.title}>
                <strong>{row.title}</strong>
                <span>{row.body}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.anatomyPanel}>
          <h3>{state === 'before' ? 'Page 2 Maps card' : 'Map Pack card'}</h3>
          <ul className={styles.metricList}>
            {state === 'before' ? (
              <>
                <li>
                  <strong>Competitor in the pack</strong>
                  <span>Call and Directions sit on the first Maps screen.</span>
                </li>
                <li>
                  <strong>Competitor in the pack</strong>
                  <span>The top 3 take the taps before anyone scrolls.</span>
                </li>
                <li>
                  <strong>Your listing</strong>
                  <span>Visible only after the pack. No first-screen Call button.</span>
                </li>
                <li>
                  <strong>Search result</strong>
                  <span>Organic links sit below ads and Maps. Most taps never arrive.</span>
                </li>
                <li>
                  <strong>AI answer</strong>
                  <span>A thin entity is easy to skip. Assistants quote a clearer source.</span>
                </li>
              </>
            ) : (
              <>
                <li>
                  <strong>Your listing</strong>
                  <span>Top 3. Call, Directions, and Website are on the card.</span>
                </li>
                <li>
                  <strong>Nearby competitor</strong>
                  <span>Still visible, but your listing holds a pack slot.</span>
                </li>
                <li>
                  <strong>Nearby competitor</strong>
                  <span>The first screen now includes your phone and site.</span>
                </li>
                <li>
                  <strong>AI answer</strong>
                  <span>The same NAP, services, and FAQs are available to quote.</span>
                </li>
                <li>
                  <strong>Review trust</strong>
                  <span>Recent owner replies show the listing is tended this month.</span>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}
