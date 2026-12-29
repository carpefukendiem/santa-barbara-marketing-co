import {
  AI_STATS_COPY,
  methodologyFirstPartyCoverage,
  methodologyKeptCount,
  methodologyLastVerificationPass,
  methodologyRejectedCount,
} from '@/content/ai-stats/data'
import { CtaLink } from './CtaLink'
import styles from './ai-stats.module.css'

export function MethodologyBox() {
  return (
    <section id="methodology" className={styles.section} aria-labelledby="methodology-heading">
      <div className={styles.shell}>
        <div className={styles.methodBox}>
          <h2 id="methodology-heading">{AI_STATS_COPY.methodologyHeading}</h2>
          <p className={styles.prose}>{AI_STATS_COPY.methodologyBody1}</p>
          <p className={styles.prose}>{AI_STATS_COPY.methodologyBody2}</p>
          <p className={styles.prose}>{AI_STATS_COPY.methodologyBody3}</p>
          <ul className={styles.checklist}>
            <li>
              <span>
                <strong>{AI_STATS_COPY.methodologyKeptLabel}</strong>{' '}
                {methodologyKeptCount}
              </span>
            </li>
            <li>
              <span>
                <strong>{AI_STATS_COPY.methodologyRejectedLabel}</strong>{' '}
                {methodologyRejectedCount}
              </span>
            </li>
            <li>
              <span>
                <strong>{AI_STATS_COPY.methodologyCoverageLabel}</strong>{' '}
                {methodologyFirstPartyCoverage}
              </span>
            </li>
            <li>
              <span>
                <strong>{AI_STATS_COPY.methodologyPassLabel}</strong>{' '}
                {methodologyLastVerificationPass}
              </span>
            </li>
          </ul>
          <p className={styles.signoff}>{AI_STATS_COPY.methodologySignoff}</p>
          <p className={styles.signoff}>{AI_STATS_COPY.methodologyNap}</p>
          <div className={styles.ctaStrip}>
            <p className={styles.prose}>{AI_STATS_COPY.methodologyCtaLead}</p>
            <CtaLink />
          </div>
        </div>
      </div>
    </section>
  )
}
