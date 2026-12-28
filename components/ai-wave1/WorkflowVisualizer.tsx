'use client'

import { useMemo, useState } from 'react'
import {
  workflowStages,
  type WorkflowStageId,
} from '@/data/aiWave1Pages'
import styles from './ai-wave1.module.css'

export function WorkflowVisualizer() {
  const [active, setActive] = useState<WorkflowStageId>('lead')
  const stage = useMemo(() => {
    return workflowStages.find((item) => item.id === active) ?? workflowStages[0]
  }, [active])

  if (!stage) return null

  return (
    <div data-workflow-visualizer="">
      <div className={styles.pipeline} role="tablist" aria-label="Workflow stages">
        {workflowStages.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === active}
            aria-current={item.id === active ? 'true' : undefined}
            className={styles.stage}
            onClick={() => setActive(item.id)}
          >
            {index + 1}. {item.label}
            <small>{item.owner}</small>
          </button>
        ))}
      </div>
      <div className={styles.detailBox}>
        <h3 className={styles.h3}>{stage.label}</h3>
        <p>
          <strong>Trigger. </strong>
          {stage.trigger}
        </p>
        <p>
          <strong>Action. </strong>
          {stage.action}
        </p>
        <p>
          <strong>Owner. </strong>
          {stage.owner}
        </p>
      </div>
    </div>
  )
}
