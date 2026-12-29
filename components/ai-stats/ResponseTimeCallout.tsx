import type { StatCard } from '@/content/ai-stats/data'
import { StatSources } from './StatSources'
import styles from './ai-stats.module.css'

function CalloutMeta({ stat }: { stat: StatCard }) {
  return (
    <>
      <StatSources sources={stat.sources} />
      {stat.sampleSize ? <p className={styles.metaLine}>Sample: {stat.sampleSize}</p> : null}
      {stat.country ? <p className={styles.metaLine}>Country: {stat.country}</p> : null}
    </>
  )
}

export function ResponseTimeCallout({ stats }: { stats: readonly StatCard[] }) {
  const [lead, ...rest] = stats
  if (!lead) return null

  return (
    <div className={styles.calloutGrid}>
      <article className={`${styles.callout} ${styles.calloutLead}`}>
        <p className={styles.figure}>{lead.figure}</p>
        <p className={styles.statLabel}>{lead.label}</p>
        <p className={styles.calloutCompare}>
          <span>within 5 minutes</span>
          <span>at 30 minutes</span>
          <span>odds of contacting drop 100 times</span>
        </p>
        <CalloutMeta stat={lead} />
      </article>
      {rest.map((stat) => (
        <article key={stat.id} className={styles.statCard}>
          <p className={styles.figure}>{stat.figure}</p>
          <p className={styles.statLabel}>{stat.label}</p>
          <CalloutMeta stat={stat} />
        </article>
      ))}
    </div>
  )
}
