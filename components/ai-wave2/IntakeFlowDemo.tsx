'use client'

import { useMemo, useState } from 'react'
import type { AiWave2IntakeStep } from '@/content/ai-wave2/types'
import styles from './ai-wave2.module.css'

export function IntakeFlowDemo({
  title,
  note,
  steps,
  testId,
}: {
  title: string
  note: string
  steps: readonly AiWave2IntakeStep[]
  testId: string
}) {
  const [active, setActive] = useState(steps[0]?.id ?? '')
  const step = useMemo(() => {
    return steps.find((item) => item.id === active) ?? steps[0]
  }, [active, steps])

  if (!step) return null

  return (
    <div className={styles.panel} data-interactive={testId}>
      <p className={styles.panelTitle}>{title}</p>
      <p className={styles.panelNote}>{note}</p>
      <div className={styles.tabs} role="tablist" aria-label={title}>
        {steps.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === active}
            className={styles.tab}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className={styles.stepMeta}>{step.prompt}</p>
      <p className={styles.stepMeta}>{step.capture}</p>
      <p className={styles.outcome}>{step.next}</p>
    </div>
  )
}
