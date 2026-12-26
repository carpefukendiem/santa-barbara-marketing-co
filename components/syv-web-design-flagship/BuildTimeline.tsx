'use client'

import { useState } from 'react'
import { useReveal } from '@/lib/useReveal'
import styles from './syv-web-design.module.css'

const STAGES = [
  {
    id: 'discovery',
    num: 'Step 1',
    title: 'Discovery and Valley Keyword Map',
    body: 'We map the searches that produce visits and calls in Solvang, Santa Ynez, Los Olivos, Buellton, and Ballard, then lock the sitemap, NAP, and offer pages.',
  },
  {
    id: 'design',
    num: 'Step 2',
    title: 'Custom Design, Copy, and Mobile QA',
    body: 'Original layout, readable type, and copy for the first phone screen. We check tap targets and the 390 pixel view before the laptop polish.',
  },
  {
    id: 'launch',
    num: 'Step 3',
    title: 'Launch, Schema, CRM, and Ongoing Care',
    body: 'The site goes live with local schema, forms routed to our CRM, hosting, and updates. A marketing site is typically live in 30 days once assets are in.',
  },
] as const

export function BuildTimeline() {
  const [active, setActive] = useState<(typeof STAGES)[number]['id']>('discovery')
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
