'use client'

import { useMemo, useState } from 'react'
import type { AiWave2CompareSide } from '@/content/ai-wave2/types'
import styles from './ai-wave2.module.css'

export function ReceptionistCompareToggle({
  title,
  note,
  sides,
}: {
  title: string
  note: string
  sides: readonly AiWave2CompareSide[]
}) {
  const [active, setActive] = useState<AiWave2CompareSide['id']>(
    sides[0]?.id ?? 'ai-receptionist',
  )
  const side = useMemo(() => {
    return sides.find((item) => item.id === active) ?? sides[0]
  }, [active, sides])

  if (!side) return null

  return (
    <div className={styles.panel} data-interactive="receptionist-compare-toggle">
      <p className={styles.panelTitle}>{title}</p>
      <p className={styles.panelNote}>{note}</p>
      <div className={styles.tabs} role="tablist" aria-label={title}>
        {sides.map((item) => (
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
      <dl>
        {side.points.map((point) => (
          <div key={`${side.id}-${point.label}-${point.value}`}>
            <dt>{point.label}</dt>
            <dd>{point.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
