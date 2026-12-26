'use client'

import { useState } from 'react'
import styles from './ai-implementation.module.css'

export function VoiceTranscriptCard() {
  return (
    <div className={styles.miniUi} data-showcase="voice">
      <div className={styles.miniHead}>
        <strong>Live call transcript</strong>
        <span>9:14 p.m.</span>
      </div>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>Caller</span>
        The water heater just died. Can someone come tonight?
      </p>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>Receptionist</span>
        I can book a morning slot or page the on-call tech if this is an emergency.
      </p>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>Our CRM</span>
        Job logged. Owner texted. Calendar hold at 8:00 a.m.
      </p>
    </div>
  )
}

export function SmsThreadCard() {
  return (
    <div className={styles.miniUi} data-showcase="sms">
      <div className={styles.miniHead}>
        <strong>Speed-to-lead thread</strong>
        <span>12 seconds</span>
      </div>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>Web form</span>
        Need a quote for a panel upgrade in Carpinteria.
      </p>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>SMS</span>
        Thanks. Is this a repair, a remodel, or a new install? We can hold Thursday at 10.
      </p>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>Our CRM</span>
        Lead qualified. Owner alert sent. Stage: Booked consult.
      </p>
    </div>
  )
}

export function PipelineBoardCard() {
  return (
    <div className={styles.miniUi} data-showcase="crm">
      <div className={styles.miniHead}>
        <strong>Our CRM pipeline</strong>
        <span>Updated just now</span>
      </div>
      <div className={styles.pipeline}>
        <div className={styles.pipeCol}>
          <strong>New</strong>
          <span>Missed call, Goleta</span>
        </div>
        <div className={styles.pipeCol}>
          <strong>Qualified</strong>
          <span>Panel upgrade, Thu 10</span>
        </div>
        <div className={styles.pipeCol}>
          <strong>Needs owner</strong>
          <span>Price question waiting</span>
        </div>
      </div>
    </div>
  )
}

export function QuoteApproveCard() {
  const [decision, setDecision] = useState<'pending' | 'approved' | 'held'>('pending')

  return (
    <div className={styles.miniUi} data-showcase="quote">
      <div className={styles.miniHead}>
        <strong>Quote follow-up draft</strong>
        <span>Needs your OK</span>
      </div>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>Draft</span>
        Checking in on Tuesday&apos;s estimate. Happy to answer questions or hold a start date.
      </p>
      <div className={styles.approveRow}>
        <button
          type="button"
          className={styles.pill}
          aria-pressed={decision === 'approved'}
          onClick={() => setDecision('approved')}
        >
          Approve send
        </button>
        <button
          type="button"
          className={styles.pill}
          aria-pressed={decision === 'held'}
          onClick={() => setDecision('held')}
        >
          Hold for me
        </button>
      </div>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>Status</span>
        {decision === 'approved'
          ? 'Approved. The follow-up is queued. The log stays in Our CRM.'
          : decision === 'held'
            ? 'Held. Nothing left the building. You own the next step.'
            : 'Waiting on a person. The draft does not send itself.'}
      </p>
    </div>
  )
}

export function InboxTriageCard() {
  return (
    <div className={styles.miniUi} data-showcase="ops">
      <div className={styles.miniHead}>
        <strong>Morning inbox triage</strong>
        <span>4 items</span>
      </div>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>New job</span>
        Reschedule request for Friday. Draft reply ready.
      </p>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>Existing customer</span>
        Asking if you work Saturdays. Answer is in the FAQ.
      </p>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>Escalate</span>
        Complaint about a missed window. Routed to the owner.
      </p>
    </div>
  )
}

export function SopAssistantCard() {
  return (
    <div className={styles.miniUi} data-showcase="assistant">
      <div className={styles.miniHead}>
        <strong>Company assistant</strong>
        <span>Source attached</span>
      </div>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>Staff question</span>
        Do we service Montecito on Sundays?
      </p>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>Answer</span>
        Sunday service is emergency-only. Source: Hours and service area SOP, section 2.
      </p>
      <p className={styles.bubble}>
        <span className={styles.bubbleMeta}>Unknown</span>
        A custom discount is not in the price sheet. Handed to the owner.
      </p>
    </div>
  )
}
