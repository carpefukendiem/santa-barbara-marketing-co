'use client'

import { useState } from 'react'
import styles from './local-seo.module.css'

const DIRECTORIES = ['Google', 'Apple Maps', 'Bing', 'Yelp', '40+ directories'] as const

export function NapLockPills() {
  const [active, setActive] = useState<(typeof DIRECTORIES)[number]>('Google')

  return (
    <div>
      <div className={styles.pills} role="group" aria-label="Citation directories">
        {DIRECTORIES.map((name) => (
          <button
            key={name}
            type="button"
            className={styles.pill}
            aria-pressed={active === name}
            onClick={() => setActive(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <p className={styles.pillStatus}>
        {active} locked to one exact Name, Address, and Phone.
      </p>
    </div>
  )
}
