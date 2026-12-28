'use client'

import { useState } from 'react'
import styles from './ai-implementation.module.css'

type SwitchState = 'before' | 'after'

const BEFORE = [
  {
    title: 'After-hours calls',
    body: 'Voicemail. The caller hangs up and taps the next shop on Maps.',
  },
  {
    title: 'Quote follow-up',
    body: 'The estimate lives on a sticky note. Nobody checks in until the job is gone.',
  },
  {
    title: 'Inbox and calendar',
    body: 'Reschedules, vendor mail, and new jobs share one pile. Lunch is when someone sorts it.',
  },
  {
    title: 'Same questions',
    body: 'Staff repeat hours, service area, and trip fees all day from memory.',
  },
  {
    title: 'Record of the lead',
    body: 'The thread is in a personal phone. Morning staff start from zero.',
  },
] as const

const AFTER = [
  {
    title: 'After-hours calls',
    body: 'The receptionist answers, qualifies, books, and logs the job in Our CRM.',
  },
  {
    title: 'Quote follow-up',
    body: 'A same-day draft waits for your OK. Open estimates stay visible as tasks.',
  },
  {
    title: 'Inbox and calendar',
    body: 'Intent is sorted. Replies are drafted. Reminders go out. Exceptions escalate.',
  },
  {
    title: 'Same questions',
    body: 'The company assistant answers from your SOPs and price sheet, with the source.',
  },
  {
    title: 'Record of the lead',
    body: 'Every interaction is logged. A person still approves what leaves the building.',
  },
] as const

export function WorkflowSwitcher() {
  const [state, setState] = useState<SwitchState>('after')
  const rows = state === 'before' ? BEFORE : AFTER

  return (
    <div>
      <div className={styles.toggle} role="group" aria-label="Manual scramble versus AI-assisted workflow">
        <button
          type="button"
          aria-pressed={state === 'before'}
          onClick={() => setState('before')}
        >
          Before: Voicemail, Sticky Notes & Dropped Quotes
        </button>
        <button
          type="button"
          aria-pressed={state === 'after'}
          onClick={() => setState('after')}
        >
          After: Instant Response, Tracked CRM & Human Approval
        </button>
      </div>

      <div className={styles.anatomyGrid}>
        <div className={styles.anatomyPanel}>
          <p className={styles.anatomyTitle}>
            {state === 'before'
              ? 'What the scramble looks like'
              : 'What the assisted workflow looks like'}
          </p>
          <ul className={styles.metricList}>
            {rows.map((row) => (
              <li key={row.title}>
                <strong>{row.title}</strong>
                <span>{row.body}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.anatomyPanel}>
          <p className={styles.anatomyTitle}>{state === 'before' ? 'Tonight, unmanaged' : 'Tonight, with a handoff'}</p>
          <ul className={styles.metricList}>
            {state === 'before' ? (
              <>
                <li>
                  <strong>9:14 p.m. call</strong>
                  <span>Voicemail. No text. No booking. No owner alert.</span>
                </li>
                <li>
                  <strong>Open estimate</strong>
                  <span>Sent Tuesday. Still sitting. The other shop already followed up.</span>
                </li>
                <li>
                  <strong>Morning inbox</strong>
                  <span>Twelve unread threads. Nobody knows which one is urgent.</span>
                </li>
                <li>
                  <strong>Staff question</strong>
                  <span>Hours and service area answered from memory, and not always the same way.</span>
                </li>
              </>
            ) : (
              <>
                <li>
                  <strong>9:14 p.m. call</strong>
                  <span>Answered, qualified, booked for 8:00 a.m., logged in Our CRM.</span>
                </li>
                <li>
                  <strong>Open estimate</strong>
                  <span>Follow-up draft waiting on your OK. The quote is a task, not a sticky note.</span>
                </li>
                <li>
                  <strong>Morning inbox</strong>
                  <span>New jobs, existing customers, and escalations are already sorted.</span>
                </li>
                <li>
                  <strong>Staff question</strong>
                  <span>Answered from the SOP, with the source line attached.</span>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}
