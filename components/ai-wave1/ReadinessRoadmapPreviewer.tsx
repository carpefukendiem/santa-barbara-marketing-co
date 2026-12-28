'use client'

import { useMemo, useState } from 'react'
import {
  consultingBottlenecks,
  roadmapPreview,
  teamSizes,
  type BottleneckId,
  type TeamSizeId,
} from '@/data/aiWave1Pages'
import styles from './ai-wave1.module.css'

export function ReadinessRoadmapPreviewer() {
  const [team, setTeam] = useState<TeamSizeId>('small')
  const [bottleneck, setBottleneck] = useState<BottleneckId>('phones')
  const preview = useMemo(
    () => roadmapPreview(team, bottleneck),
    [bottleneck, team],
  )

  return (
    <div data-roadmap-previewer="">
      <div className={`${styles.tabs} ${styles.lightTabs}`} role="tablist" aria-label="Team size">
        {teamSizes.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === team}
            className={styles.tab}
            onClick={() => setTeam(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        className={`${styles.tabs} ${styles.lightTabs}`}
        role="tablist"
        aria-label="Primary bottleneck"
      >
        {consultingBottlenecks.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === bottleneck}
            className={styles.tab}
            onClick={() => setBottleneck(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className={styles.roadmapCols}>
        <article className={styles.dayCard}>
          <h3 className={styles.h3}>Day 30</h3>
          <p>{preview.day30}</p>
        </article>
        <article className={styles.dayCard}>
          <h3 className={styles.h3}>Day 60</h3>
          <p>{preview.day60}</p>
        </article>
        <article className={styles.dayCard}>
          <h3 className={styles.h3}>Day 90</h3>
          <p>{preview.day90}</p>
        </article>
      </div>
      <p className={styles.sectionCopy}>
        Preview only. The written roadmap is scoped on the discovery call.
      </p>
    </div>
  )
}
