'use client'

import { useState } from 'react'
import styles from './local-seo.module.css'

const STAGES = [
  {
    id: 'd30',
    num: 'Days 1 to 30',
    title: 'Technical audit, GBP, and master NAP',
    body: 'We read the pin, the listing, and the site as one system. Categories, service areas, hours, and the exact Name, Address, and Phone get locked before any citation work starts.',
  },
  {
    id: 'd60',
    num: 'Days 31 to 60',
    title: 'Citations, local pages, and schema',
    body: 'Hand-built listings go out to the directories that still matter. Local pages and JSON-LD are written so the site, the profile, and the entity graph agree.',
  },
  {
    id: 'd90',
    num: 'Days 61 to 90+',
    title: 'Authority, review velocity, and rank tracking',
    body: 'Review requests stay on a calendar. Photos and posts keep the listing alive. We track Map Pack movement and the calls that follow, then adjust.',
  },
] as const

export function ExecutionTimeline() {
  const [active, setActive] = useState<(typeof STAGES)[number]['id']>('d30')

  return (
    <div className={styles.timeline}>
      {STAGES.map((stage) => (
        <button
          key={stage.id}
          type="button"
          className={styles.stage}
          aria-pressed={stage.id === active}
          onClick={() => setActive(stage.id)}
        >
          <span className={styles.stageNum}>{stage.num}</span>
          <h3>{stage.title}</h3>
          <p>{stage.body}</p>
        </button>
      ))}
    </div>
  )
}
