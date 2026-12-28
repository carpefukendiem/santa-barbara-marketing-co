'use client'

import { useMemo, useState } from 'react'
import {
  callScenarios,
  type CallScenarioId,
} from '@/data/aiWave1Pages'
import styles from './ai-wave1.module.css'

export function CallHandlingSimulator() {
  const [active, setActive] = useState<CallScenarioId>('after-hours')
  const scenario = useMemo(() => {
    return callScenarios.find((item) => item.id === active) ?? callScenarios[0]
  }, [active])

  if (!scenario) return null

  return (
    <div className={styles.panel} data-call-simulator="">
      <p className={styles.panelTitle}>24/7 call-handling simulator</p>
      <p className={styles.panelNote}>
        Switch the scenario. This is a scripted preview of missed-call recovery,
        not a live phone line.
      </p>
      <div className={styles.tabs} role="tablist" aria-label="Call scenarios">
        {callScenarios.map((item) => (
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
