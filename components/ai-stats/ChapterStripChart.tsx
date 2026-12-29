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
    <figure className={styles.stripFigure}>
      <div className={styles.strip}>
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
              <div className={styles.caption}>
                <StatSources sources={stat.sources} />
                {stat.sampleSize ? <p>Sample: {stat.sampleSize}</p> : null}
                {stat.country ? <p>Country: {stat.country}</p> : null}
              </div>
            </div>
          )
        })}
      </div>
      <figcaption className={styles.caption}>
        Local discovery channels, side by side. Each bar is a share of consumers; sources and
        years are listed under each bar.
      </figcaption>
      <details className={styles.chartTable}>
        <summary>View as table</summary>
        <table role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">Figure</th>
              <th scope="col" role="columnheader">What it measures</th>
              <th scope="col" role="columnheader">Source</th>
              <th scope="col" role="columnheader">Year</th>
              <th scope="col" role="columnheader">Sample</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {stats.map((stat) => {
              const source = stat.sources[0]
              return (
                <tr key={`${stat.id}-table`} role="row">
                  <td role="cell" data-label="Figure">{stat.figure}</td>
                  <td role="cell" data-label="What it measures">{stat.label}</td>
                  <td role="cell" data-label="Source">{source?.name}</td>
                  <td role="cell" data-label="Year">{source?.year}</td>
                  <td role="cell" data-label="Sample">{stat.sampleSize}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
