import {
  AI_STATS_COPY,
  firstPartyDisplay,
  firstPartySampleTooThin,
} from '@/content/ai-stats/data'
import { CtaLink } from './CtaLink'
import styles from './ai-stats.module.css'

function MetricCards({
  items,
}: {
  items: typeof firstPartyDisplay.citationAudit | typeof firstPartyDisplay.searchConsole | typeof firstPartyDisplay.aiReferrals
}) {
  return (
    <div className={styles.metricGrid}>
      {items.map((item) => (
        <article key={item.row.id} className={styles.metricCard}>
          <p className={styles.originalLabel}>Our own data</p>
          <p className={styles.figure}>{item.row.figure}</p>
          <p className={styles.statLabel}>{item.pageLabel}</p>
          <p className={styles.metaLine}>Cases: {item.pageCases}</p>
          <p className={styles.metaLine}>Date range: {item.pageRange}</p>
          <p className={styles.metaLine}>Source: {item.pageSource}</p>
        </article>
      ))}
    </div>
  )
}

export function FirstPartyBand() {
  if (firstPartySampleTooThin) return null

  return (
    <section id="sbmc-data" className={styles.firstParty} aria-labelledby="first-party-heading">
      <div className={styles.shell}>
        <p className={styles.originalLabel}>Original Research</p>
        <h2 id="first-party-heading">{AI_STATS_COPY.firstPartyHeading}</h2>
        <p className={styles.prose}>{AI_STATS_COPY.firstPartyBody}</p>

        <h3 className={styles.subheadBlock}>{AI_STATS_COPY.firstPartyAuditHeading}</h3>
        <p className={styles.prose}>{AI_STATS_COPY.firstPartyAuditBody}</p>
        <MetricCards items={firstPartyDisplay.citationAudit} />
        <p className={styles.prose}>{AI_STATS_COPY.firstPartyAuditNote}</p>

        <h3 className={styles.subheadBlock}>{AI_STATS_COPY.firstPartySearchHeading}</h3>
        <p className={styles.prose}>{AI_STATS_COPY.firstPartySearchBody}</p>
        <MetricCards items={firstPartyDisplay.searchConsole} />
        <p className={styles.prose}>{AI_STATS_COPY.firstPartySearchNote}</p>

        <h3 className={styles.subheadBlock}>{AI_STATS_COPY.firstPartyAiHeading}</h3>
        <p className={styles.prose}>{AI_STATS_COPY.firstPartyAiBody}</p>
        <MetricCards items={firstPartyDisplay.aiReferrals} />
        <p className={styles.prose}>{AI_STATS_COPY.firstPartyAiNote}</p>

        <div className={styles.ctaStrip}>
          <p className={styles.prose}>{AI_STATS_COPY.firstPartyCtaLead}</p>
          <CtaLink />
        </div>
      </div>
    </section>
  )
}
