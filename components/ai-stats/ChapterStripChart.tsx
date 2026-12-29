import type { StatCard } from '@/content/ai-stats/data'
import { StatSources } from './StatSources'
import styles from './ai-stats.module.css'

function filledPercent(figure: string): number | null {
  const match = figure.trim().match(/^(\d+(?:\.\d+)?)%$/)
  if (!match?.[1]) return null
  const value = Number(match[1])
  if (!Number.isFinite(value)) return null
  return Math.max(0, Math.min(100, value))
}

export function ChapterStripChart({ stats }: { stats: readonly StatCard[] }) {
  return (
    <div>
      <div
        className={styles.strip}
        role="img"
        aria-label="Local discovery channel comparison from verified sources."
      >
        {stats.map((stat) => {
          const percent = filledPercent(stat.figure)
          return (
            <div key={stat.id} className={styles.stripRow}>
              <div className={styles.stripHead}>
                <p className={styles.figure}>{stat.figure}</p>
                <div className={styles.stripTrack} aria-hidden="true">
                  <div
                    className={percent === null ? styles.stripFillPending : styles.stripFill}
                    style={percent === null ? undefined : { width: `${percent}%` }}
                  />
                </div>
              </div>
              <p className={styles.statLabel}>{stat.label}</p>
            </div>
          )
        })}
      </div>
      {stats.map((stat) => (
        <div key={`${stat.id}-cite`} className={styles.caption}>
          <StatSources sources={stat.sources} />
          {stat.sampleSize ? <p>Sample: {stat.sampleSize}</p> : null}
          {stat.country ? <p>Country: {stat.country}</p> : null}
        </div>
      ))}
    </div>
  )
}
