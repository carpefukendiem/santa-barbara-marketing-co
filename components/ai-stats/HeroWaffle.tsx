import { firstPartyDisplay } from '@/content/ai-stats/data'
import styles from './ai-stats.module.css'

const COLS = 13
const SIZE = 22
const GAP = 7

function parseAuditFigure(figure: string): {
  percent: string
  count: string
  filled: number
  total: number
} {
  const match = figure.match(/^(\d+(?:\.\d+)?)% \((\d+) of (\d+)\)$/)
  if (!match?.[1] || !match[2] || !match[3]) {
    throw new Error(`Unexpected first-party figure: ${figure}`)
  }
  return {
    percent: `${match[1]}%`,
    count: `(${match[2]} of ${match[3]})`,
    filled: Number(match[2]),
    total: Number(match[3]),
  }
}

export function HeroWaffle({ compact = false }: { compact?: boolean }) {
  const item = firstPartyDisplay.citationAudit[0]
  if (!item) return null

  const parsed = parseAuditFigure(item.row.figure)
  const other = parsed.total - parsed.filled
  const rows = Math.ceil(parsed.total / COLS)
  const width = COLS * (SIZE + GAP) - GAP
  const height = rows * (SIZE + GAP) - GAP

  return (
    <figure className={compact ? `${styles.waffle} ${styles.waffleCompact}` : styles.waffle}>
      <p className={styles.waffleKicker}>SBMC first-party data</p>
      <div className={styles.waffleHead}>
        <p className={styles.waffleFigure}>{parsed.percent}</p>
        <p className={styles.waffleCount}>{parsed.count}</p>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Grid of ${parsed.total} squares, one per listing record in the SBMC audit. ${parsed.filled} of ${parsed.total} are highlighted: ${item.row.figure} had an address that differed from the reference address.`}
      >
        {Array.from({ length: parsed.total }, (_, index) => {
          const col = index % COLS
          const row = Math.floor(index / COLS)
          const filled = index < parsed.filled
          return (
            <rect
              key={index}
              x={col * (SIZE + GAP)}
              y={row * (SIZE + GAP)}
              width={SIZE}
              height={SIZE}
              rx="4"
              fill={filled ? '#d99a3d' : 'none'}
              stroke={filled ? 'none' : 'rgba(247,241,230,.55)'}
              strokeWidth="1.5"
            />
          )
        })}
      </svg>
      <ul className={styles.waffleLegend}>
        <li>
          <span className={styles.waffleSwatch} aria-hidden="true" />
          Address differed from the reference address ({parsed.filled})
        </li>
        <li>
          <span className={`${styles.waffleSwatch} ${styles.waffleSwatchEmpty}`} aria-hidden="true" />
          Other listing records in the audit ({other})
        </li>
      </ul>
      <p className={styles.waffleLabel}>{item.pageLabel}</p>
      <figcaption className={styles.waffleCaption}>
        Our own data. Cases: {item.pageCases}. Date range: {item.pageRange}. Source:{' '}
        {item.pageSource}. Selected sample; should not be generalized to all local businesses.
      </figcaption>
      <p className={styles.waffleSourceCue}>
        Source: {item.pageSource}, {item.pageRange}.
      </p>
      <details className={styles.waffleTable}>
        <summary>View as table</summary>
        <table>
          <thead>
            <tr>
              <th scope="col">Group</th>
              <th scope="col">Listing records</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Address differed from the reference address</td>
              <td>{parsed.filled}</td>
            </tr>
            <tr>
              <td>Other listing records in the audit</td>
              <td>{other}</td>
            </tr>
            <tr>
              <td>Total</td>
              <td>{parsed.total}</td>
            </tr>
          </tbody>
        </table>
      </details>
    </figure>
  )
}
