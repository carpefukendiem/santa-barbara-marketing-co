'use client'

import { useState } from 'react'
import styles from './google-ads.module.css'

const STEPS = [
  {
    id: 'click',
    label: 'Ad click',
    body: 'The searcher taps the call asset or the landing-page phone button. The campaign and query stay attached.',
  },
  {
    id: 'record',
    label: 'Call recording',
    body: 'The conversation is recorded where the law and your shop policy allow, so a 12-second hang-up is not counted as a booked job.',
  },
  {
    id: 'crm',
    label: 'Our CRM',
    body: 'Source, query, landing page, and outcome land in our CRM. We read a sample of calls instead of trusting a click count.',
  },
] as const

export function CallAttributionCard() {
  const [step, setStep] = useState<(typeof STEPS)[number]['id']>('record')
  const current = STEPS.find((item) => item.id === step) ?? STEPS[0]

  return (
    <div className={styles.reviewCard}>
      <div className={styles.reviewSteps} role="group" aria-label="Call attribution workflow">
        {STEPS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={styles.reviewStep}
            aria-pressed={item.id === step}
            onClick={() => setStep(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className={styles.reviewBody}>{current?.body}</p>
    </div>
  )
}
