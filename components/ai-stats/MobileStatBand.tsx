import type { StatCard } from '@/content/ai-stats/data'
import { StatSources } from './StatSources'
import styles from './ai-stats.module.css'

export function MobileStatBand({ stats }: { stats: readonly StatCard[] }) {
  return (
    <div className={styles.mobileBand}>
      {stats.map((stat) => (
        <div key={stat.id} className={styles.mobileItem}>
          <p className={styles.figure}>{stat.figure}</p>
          <p className={styles.statLabel}>{stat.label}</p>
          <StatSources sources={stat.sources} />
          {stat.sampleSize ? (
            <p className={styles.metaLine}>Sample: {stat.sampleSize}</p>
          ) : null}
          {stat.country ? (
            <p className={styles.metaLine}>Country: {stat.country}</p>
          ) : null}
        </div>
      ))}
    </div>
  )
}
