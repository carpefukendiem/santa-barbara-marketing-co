import type { StatCard } from '@/content/ai-stats/data'
import { SourceLink } from './SourceLink'
import { StatSources } from './StatSources'
import styles from './ai-stats.module.css'

export function NapTable({ stats }: { stats: readonly StatCard[] }) {
  return (
    <>
    <div className={styles.napCards}>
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
    <div className={styles.tableWrap}>
      <table className={styles.napTable}>
        <caption className={styles.caption}>
          Directory, contact, and NAP signals from verified sources.
        </caption>
        <thead>
          <tr>
            <th scope="col">Figure</th>
            <th scope="col">What it measures</th>
            <th scope="col">Source</th>
            <th scope="col">Year</th>
          </tr>
        </thead>
        <tbody>
          {stats.map((stat) => {
            const source = stat.sources[0]
            return (
              <tr key={stat.id}>
                <td className={styles.figureCell}>{stat.figure}</td>
                <td>
                  {stat.label}
                  {stat.sampleSize ? (
                    <p className={styles.metaLine}>Sample: {stat.sampleSize}</p>
                  ) : null}
                  {stat.country ? (
                    <p className={styles.metaLine}>Country: {stat.country}</p>
                  ) : null}
                </td>
                <td>
                  {source ? (
                    <SourceLink href={source.originUrl}>{source.name}</SourceLink>
                  ) : null}
                </td>
                <td>{source?.year}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
    </>
  )
}
