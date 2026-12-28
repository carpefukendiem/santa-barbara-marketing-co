'use client'

import { useMemo, useState } from 'react'
import styles from './ai-wave1.module.css'

export function HoursSavedEstimator() {
  const [missedCalls, setMissedCalls] = useState(12)
  const [followUpHours, setFollowUpHours] = useState(6)
  const [replyDelay, setReplyDelay] = useState(90)

  const estimate = useMemo(() => {
    const recovered = Math.round(missedCalls * 0.35)
    const hoursBack = Math.round((followUpHours * 0.45 + missedCalls * 0.12) * 10) / 10
    const fasterBy = Math.max(5, Math.round(replyDelay * 0.7))
    return { recovered, hoursBack, fasterBy }
  }, [followUpHours, missedCalls, replyDelay])

  return (
    <div className={styles.panel} data-hours-estimator="">
      <p className={styles.panelTitle}>Hours-saved and response-speed estimator</p>
      <p className={styles.panelNote}>
        Move the inputs to sketch a week. These are customizable estimates, not
        guaranteed metrics.
      </p>

      <div className={styles.sliderRow}>
        <label htmlFor="missed-calls">
          Missed calls per week
          <span>{missedCalls}</span>
        </label>
        <input
          id="missed-calls"
          type="range"
          min={2}
          max={40}
          value={missedCalls}
          onChange={(event) => setMissedCalls(Number(event.target.value))}
        />
      </div>

      <div className={styles.sliderRow}>
        <label htmlFor="follow-up-hours">
          Staff hours on follow-up
          <span>{followUpHours}</span>
        </label>
        <input
          id="follow-up-hours"
          type="range"
          min={1}
          max={20}
          value={followUpHours}
          onChange={(event) => setFollowUpHours(Number(event.target.value))}
        />
      </div>

      <div className={styles.sliderRow}>
        <label htmlFor="reply-delay">
          Current first-reply delay, minutes
          <span>{replyDelay}</span>
        </label>
        <input
          id="reply-delay"
          type="range"
          min={10}
          max={240}
          step={5}
          value={replyDelay}
          onChange={(event) => setReplyDelay(Number(event.target.value))}
        />
      </div>

      <div className={styles.metrics}>
        <div className={styles.metric}>
          <strong>{estimate.hoursBack}</strong>
          <span>Estimated staff hours returned in a week</span>
        </div>
        <div className={styles.metric}>
          <strong>{estimate.recovered}</strong>
          <span>Estimated missed calls that could get a same-hour reply</span>
        </div>
        <div className={styles.metric}>
          <strong>{estimate.fasterBy} min</strong>
          <span>Estimated minutes cut from first response</span>
        </div>
        <div className={styles.metric}>
          <strong>Custom</strong>
          <span>Every figure changes when you change the inputs</span>
        </div>
      </div>

      <p className={styles.disclaimer}>
        Planning sketch only. Not a guarantee, a forecast, or a client result.
      </p>
    </div>
  )
}
