'use client'

import { useMemo, useState } from 'react'
import {
  bottleneckWorkflows,
  type BottleneckId,
} from '@/data/aiImplementationFlagship'
import styles from './ai-implementation.module.css'

export function WorkflowExplorer() {
  const [active, setActive] = useState<BottleneckId>('after-hours')
  const workflow = useMemo(() => {
    const match = bottleneckWorkflows.find((item) => item.id === active)
    return match ?? bottleneckWorkflows[0]
  }, [active])

  if (!workflow) return null

  return (
    <div className={styles.explorer} data-workflow-explorer="">
      <div className={styles.explorerHead}>
        <p className={styles.explorerTitle}>Where Is Your Business Leaking Time & Leads?</p>
        <p className={styles.explorerNote}>
          Pick a bottleneck. See the live step-by-step workflow we deploy inside
          your existing tools and Our CRM, with a clear human handoff.
        </p>
      </div>

      <div className={styles.tabs} role="tablist" aria-label="Business bottlenecks">
        {bottleneckWorkflows.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`bn-tab-${item.id}`}
            aria-selected={item.id === active}
            aria-controls="bn-panel"
            className={styles.tab}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        className={styles.explorerBody}
        role="tabpanel"
        id="bn-panel"
        aria-labelledby={`bn-tab-${workflow.id}`}
      >
        <div>
          <p className={styles.scene}>{workflow.scene}</p>
          <ol className={styles.stepList}>
            {workflow.steps.map((step, index) => (
              <li key={step.label} className={styles.stepItem}>
                <span className={styles.stepNum}>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <strong>{step.label}</strong>
                  <span>{step.detail}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <article className={styles.handoffCard}>
          <p className={styles.handoffLabel}>Human handoff</p>
          <p className={styles.handoffTitle}>When it should stop, it stops</p>
          <p>{workflow.crmNote}</p>
          <p>{workflow.handoff}</p>
          <div className={styles.chipRow}>
            <span className={styles.chip}>Our CRM</span>
            <span className={styles.chip}>Needs your OK</span>
            <span className={styles.chip}>Logged</span>
          </div>
        </article>
      </div>
    </div>
  )
}
