import type { StatCard } from '@/content/ai-stats/data'
import { StatSources } from './StatSources'
import styles from './ai-stats.module.css'

export function ChapterStatCards({ stats }: { stats: readonly StatCard[] }) {
  return (
    <div className={styles.chapterCards}>
      {stats.map((stat) => (
        <article key={stat.id} className={styles.statCard}>
          <p className={styles.figure}>{stat.figure}</p>
          <p className={styles.statLabel}>{stat.label}</p>
          <StatSources sources={stat.sources} />
          {stat.sampleSize ? (
            <p className={styles.metaLine}>Sample: {stat.sampleSize}</p>
          ) : null}
          {stat.country ? (
            <p className={styles.metaLine}>Country: {stat.country}</p>
          ) : null}
        </article>
      ))}
    </div>
  )
}
