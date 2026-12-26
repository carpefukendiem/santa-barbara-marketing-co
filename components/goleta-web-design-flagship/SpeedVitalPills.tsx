'use client'

import { useState } from 'react'
import { speedTargets } from '@/data/goletaWebDesignFlagship'
import styles from './goleta-web-design.module.css'

export function SpeedVitalPills() {
  const [active, setActive] = useState<(typeof speedTargets)[number]['id']>('lcp')
  const current = speedTargets.find((item) => item.id === active) ?? speedTargets[0]

  return (
    <div>
      <div className={styles.pills} role="group" aria-label="Speed and Core Web Vitals">
        {speedTargets.map((item) => (
          <button
            key={item.id}
            type="button"
            className={styles.pill}
            aria-pressed={active === item.id}
            onClick={() => setActive(item.id)}
          >
            {item.label} {item.value}
          </button>
        ))}
      </div>
      <p className={styles.pillStatus}>{current?.detail}</p>
    </div>
  )
}
