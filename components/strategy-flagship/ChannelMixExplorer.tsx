'use client'

import { useMemo, useState } from 'react'
import { growthStages, type StageId } from '@/data/strategyFlagship'
import styles from './strategy.module.css'

export function ChannelMixExplorer() {
  const [stageId, setStageId] = useState<StageId>('launch')

  const stage = useMemo(() => {
    const match = growthStages.find((item) => item.id === stageId)
    return match ?? growthStages[0]
  }, [stageId])

  if (!stage) return null

  return (
    <div className={styles.previewer} data-channel-mix-explorer="">
      <div className={styles.previewerHead}>
        <p className={styles.previewerTitle}>
          Santa Barbara channel mix and 90-day growth roadmap
        </p>
        <p className={styles.previewerNote}>
          Switch the business stage. The mix, the sequence, and the pricing
          change with it. This is a working model of the plan, not a client
          report.
        </p>
      </div>

      <div className={styles.previewerControls}>
        <div className={styles.tabs} role="tablist" aria-label="Business stages">
          {growthStages.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`st-tab-${item.id}`}
              aria-selected={item.id === stageId}
              aria-controls="st-mix-panel"
              className={styles.tab}
              onClick={() => setStageId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className={styles.previewerBody}
        role="tabpanel"
        id="st-mix-panel"
        aria-labelledby={`st-tab-${stage.id}`}
      >
        <div className={styles.mixPanel}>
          <p className={styles.readoutLabel}>{stage.label}</p>
          <p className={styles.mixSummary}>{stage.summary}</p>
          <ul className={styles.mixList}>
            {stage.mix.map((channel) => (
              <li key={channel.id}>
                <div className={styles.mixHead}>
                  <strong>{channel.label}</strong>
                  <span>{channel.weight}%</span>
                </div>
                <div
                  className={styles.mixTrack}
                  aria-hidden="true"
                >
                  <span
                    className={styles.mixFill}
                    style={{ width: `${channel.weight}%` }}
                  />
                </div>
                <p>{channel.note}</p>
              </li>
            ))}
          </ul>
        </div>

        <aside className={styles.readout}>
          <p className={styles.readoutLabel}>Expected sequence</p>
          <ol className={styles.sequenceList}>
            {stage.sequence.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className={styles.readoutLabel}>Transparent pricing</p>
          <p className={styles.readoutFoot}>{stage.pricing}</p>
        </aside>
      </div>
    </div>
  )
}
