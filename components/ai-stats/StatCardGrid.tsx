import type { StatCard } from '@/content/ai-stats/data'
import { StatSources } from './StatSources'
import styles from './ai-stats.module.css'

export function StatCardGrid({ stats }: { stats: readonly StatCard[] }) {
  return (
    <div className={styles.statGrid}>
      {stats.map((stat) => (
        <article key={stat.id} className={styles.statCard}>
          <p className={styles.figure}>{stat.figure}</p>
          <p className={styles.statLabel}>{stat.label}</p>
          {stat.secondaryFigure && stat.secondaryLabel ? (
            <>
              <p className={styles.figure}>{stat.secondaryFigure}</p>
              <p className={styles.statLabel}>{stat.secondaryLabel}</p>
            </>
          ) : null}
          <StatSources sources={stat.sources} />
        </article>
      ))}
    </div>
  )
}
