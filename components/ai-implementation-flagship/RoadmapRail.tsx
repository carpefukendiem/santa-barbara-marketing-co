'use client'

import { useState } from 'react'
import { pilotRail, roadmapSteps } from '@/data/aiImplementationFlagship'
import styles from './ai-implementation.module.css'

export function RoadmapSteps() {
  return (
    <div className={styles.timeline}>
      {roadmapSteps.map((step) => (
        <article key={step.num} className={styles.stage}>
          <span className={styles.stageNum}>Step {step.num}</span>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </article>
      ))}
    </div>
  )
}

export function PilotRail() {
  const [active, setActive] = useState<(typeof pilotRail)[number]['id']>('call')

  return (
    <div className={`${styles.timeline} ${styles.pilotRail}`}>
      {pilotRail.map((stage) => (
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
