'use client'

import { useState } from 'react'
import { junkQueries } from '@/data/googleAdsFlagship'
import styles from './google-ads.module.css'

export function NegativeKeywordShield() {
  const [active, setActive] = useState<(typeof junkQueries)[number]['id']>(
    junkQueries[0].id,
  )
  const current = junkQueries.find((item) => item.id === active) ?? junkQueries[0]

  return (
    <div>
      <div className={styles.pills} role="group" aria-label="Blocked junk queries">
        {junkQueries.map((item) => (
          <button
            key={item.id}
            type="button"
            className={styles.pill}
            aria-pressed={active === item.id}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className={styles.pillStatus}>{current.reason}</p>
    </div>
  )
}
