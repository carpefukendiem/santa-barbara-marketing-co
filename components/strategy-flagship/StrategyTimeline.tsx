'use client'

import { useState } from 'react'
import { useReveal } from '@/lib/useReveal'
import styles from './strategy.module.css'

const STAGES = [
  {
    id: 'audit',
    num: 'Days 1 to 30',
    title: 'Audit, keyword gap map, and offer lock',
    body: 'We read the site, the listing, and the competitors a Santa Barbara buyer actually sees. The 90-day sequence names the first channel and the leaks to fix.',
  },
  {
    id: 'build',
    num: 'Days 31 to 60',
    title: 'Ship the conversion path and the listing',
    body: 'Website, Local SEO, and our CRM go live in the order the audit named. Ads wait if the page still cannot take the call.',
  },
  {
    id: 'measure',
    num: 'Days 61 to 90',
    title: 'Measure leads, then decide the next mix',
    body: 'Calls, forms, and booked work decide whether to hold, fix, or add a channel. The next 90 days are written down, not guessed.',
  },
] as const

export function StrategyTimeline() {
  const [active, setActive] = useState<(typeof STAGES)[number]['id']>('audit')
  const { ref, waiting } = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={styles.timeline}
      data-waiting={waiting ? '' : undefined}
    >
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
