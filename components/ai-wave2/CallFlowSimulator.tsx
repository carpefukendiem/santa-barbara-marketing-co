'use client'

import { useMemo, useState } from 'react'
import type { AiWave2CallScenario } from '@/content/ai-wave2/types'
import styles from './ai-wave2.module.css'

export function CallFlowSimulator({
  title,
  note,
  scenarios,
  testId,
}: {
  title: string
  note: string
  scenarios: readonly AiWave2CallScenario[]
  testId: string
}) {
  const [active, setActive] = useState(scenarios[0]?.id ?? '')
  const scenario = useMemo(() => {
    return scenarios.find((item) => item.id === active) ?? scenarios[0]
  }, [active, scenarios])

  if (!scenario) return null

  return (
    <div className={styles.panel} data-interactive={testId}>
      <p className={styles.panelTitle}>{title}</p>
      <p className={styles.panelNote}>{note}</p>
      <div className={styles.tabs} role="tablist" aria-label={title}>
        {scenarios.map((item) => (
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
      <p className={styles.outcome}>
        {scenario.clock} · {scenario.caller}
      </p>
      <ol className={styles.transcript}>
        {scenario.lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ol>
      <p className={styles.outcome}>{scenario.outcome}</p>
    </div>
  )
}
