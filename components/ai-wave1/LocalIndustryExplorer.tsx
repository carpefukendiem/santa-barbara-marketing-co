'use client'

import { useMemo, useState } from 'react'
import {
  localIndustries,
  type LocalIndustryId,
} from '@/data/aiWave1Pages'
import { AiWave1Photo } from '@/components/ai-wave1/AiWave1Photo'
import styles from './ai-wave1.module.css'

export function LocalIndustryExplorer() {
  const [active, setActive] = useState<LocalIndustryId>('home')
  const industry = useMemo(() => {
    return localIndustries.find((item) => item.id === active) ?? localIndustries[0]
  }, [active])

  if (!industry) return null

  return (
    <div data-industry-explorer="">
      <div className={`${styles.tabs} ${styles.lightTabs}`} role="tablist" aria-label="Local industries">
        {localIndustries.map((item) => (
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
      <div className={styles.photoSplit} style={{ marginTop: '1.5rem' }}>
        <AiWave1Photo photo={industry.photo} caption={industry.place} />
        <article className={styles.card}>
          <p className={styles.eyebrow}>{industry.place}</p>
          <h3 className={styles.h3}>{industry.label}</h3>
          <p>{industry.leak}</p>
          <p>
            <strong>First workflow. </strong>
            {industry.firstWorkflow}
          </p>
          <p>
            <strong>Human rule. </strong>
            {industry.humanRule}
          </p>
        </article>
      </div>
    </div>
  )
}
