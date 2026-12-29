import type { StatCard } from '@/content/ai-stats/data'
import { StatSources } from './StatSources'
import styles from './ai-stats.module.css'

function ClickComparison({ figure }: { figure: string }) {
  const match = figure.match(/^(\d+)% vs (\d+)%$/)
  if (!match?.[1] || !match[2]) return null
  const withSummary = Number(match[1])
  const withoutSummary = Number(match[2])
  const scale = Math.max(withSummary, withoutSummary)

  return (
    <div className={styles.compareBars}>
      <p className={styles.compareRow}>
        <span>{match[1]}%</span>
        <span>when an AI summary appeared</span>
      </p>
      <div className={styles.compareTrack} aria-hidden="true">
        <div className={styles.compareFill} style={{ width: `${(withSummary / scale) * 100}%` }} />
      </div>
      <p className={styles.compareRow}>
        <span>{match[2]}%</span>
        <span>when it did not</span>
      </p>
      <div className={styles.compareTrack} aria-hidden="true">
        <div className={styles.compareFill} style={{ width: `${(withoutSummary / scale) * 100}%` }} />
      </div>
    </div>
  )
}

export function ChapterStatCards({ stats }: { stats: readonly StatCard[] }) {
  return (
    <div className={styles.chapterCards}>
      {stats.map((stat) => (
        <article key={stat.id} className={styles.statCard}>
          <p className={styles.figure}>{stat.figure}</p>
          <p className={styles.statLabel}>{stat.label}</p>
          <ClickComparison figure={stat.figure} />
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
