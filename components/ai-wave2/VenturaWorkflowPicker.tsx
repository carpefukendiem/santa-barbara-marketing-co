'use client'

import { useMemo, useState } from 'react'
import styles from './ai-wave2.module.css'

export function VenturaWorkflowPicker({
  title,
  note,
  options,
}: {
  title: string
  note: string
  options: readonly {
    id: string
    label: string
    summary: string
    firstPath: string
  }[]
}) {
  const [active, setActive] = useState(options[0]?.id ?? '')
  const option = useMemo(() => {
    return options.find((item) => item.id === active) ?? options[0]
  }, [active, options])

  if (!option) return null

  return (
    <div className={styles.panel} data-interactive="ventura-workflow-picker">
      <p className={styles.panelTitle}>{title}</p>
      <p className={styles.panelNote}>{note}</p>
      <div className={styles.tabs} role="tablist" aria-label={title}>
        {options.map((item) => (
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
      <p className={styles.stepMeta}>{option.summary}</p>
      <p className={styles.outcome}>{option.firstPath}</p>
    </div>
  )
}
