'use client'

import { useState } from 'react'
import styles from './google-ads.module.css'

const CITIES = [
  {
    id: 'santa-barbara',
    label: 'Santa Barbara',
    note: 'Presence targeting for people in the city. A tourist researching next fall is a different campaign, if you sell to visitors at all.',
  },
  {
    id: 'goleta',
    label: 'Goleta',
    note: 'Goleta queries stay in Goleta. A downtown radius should not buy Old Town clicks you cannot serve this week.',
  },
  {
    id: 'montecito',
    label: 'Montecito',
    note: 'Montecito is a tight overlay on real service terms, not a vanity keyword with a county-wide radius.',
  },
  {
    id: 'carpinteria',
    label: 'Carpinteria',
    note: 'Carpinteria stays in the fence when you actually drive there. Ventura stays out unless that city is in scope.',
  },
] as const

export function GeoFenceCard() {
  const [active, setActive] = useState<(typeof CITIES)[number]['id']>('santa-barbara')
  const current = CITIES.find((item) => item.id === active) ?? CITIES[0]

  return (
    <div>
      <div className={styles.pills} role="group" aria-label="Service-area geo fence">
        {CITIES.map((city) => (
          <button
            key={city.id}
            type="button"
            className={styles.pill}
            aria-pressed={active === city.id}
            onClick={() => setActive(city.id)}
          >
            {city.label}
          </button>
        ))}
      </div>
      <p className={styles.pillStatus}>{current.note}</p>
    </div>
  )
}
