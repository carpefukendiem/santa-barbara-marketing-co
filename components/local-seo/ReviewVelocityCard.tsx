'use client'

import { useState } from 'react'
import styles from './local-seo.module.css'

const STEPS = [
  {
    id: 'job',
    label: 'Job closed',
    body: 'The work is marked complete in our CRM. The request waits until the customer has the finished job in hand.',
  },
  {
    id: 'ask',
    label: 'Review request',
    body: 'Our CRM sends a short, honest ask. We do not gate reviews or write them for the customer.',
  },
  {
    id: 'reply',
    label: 'Owner reply',
    body: 'A specific reply goes back on the listing, in your voice, so the profile looks tended rather than abandoned.',
  },
] as const

export function ReviewVelocityCard() {
  const [step, setStep] = useState<(typeof STEPS)[number]['id']>('ask')
  const current = STEPS.find((item) => item.id === step) ?? STEPS[0]

  return (
    <div className={styles.reviewCard}>
      <div className={styles.reviewSteps} role="group" aria-label="Review request workflow">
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
