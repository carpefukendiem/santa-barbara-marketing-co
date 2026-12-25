'use client'

import { useState } from 'react'
import {
  COMPARE_COLUMNS,
  COMPARE_COST_BARS,
  COMPARE_DELIVERABLES,
  COMPARE_ROWS,
  type CompareColumnId,
  type CompareFocus,
} from '@/data/compare'
import styles from './compare.module.css'

const FOCUS_OPTIONS: Array<{ id: CompareFocus; label: string }> = [
  { id: 'all', label: 'Show all three' },
  { id: 'sbmc', label: 'SBMC' },
  { id: 'agency', label: 'Typical agency' },
  { id: 'diy', label: 'DIY builders' },
]

function dimmed(focus: CompareFocus, column: CompareColumnId): boolean {
  return focus !== 'all' && focus !== column
}

export function CompareExperience() {
  const [focus, setFocus] = useState<CompareFocus>('all')
  const maxCost = Math.max(...COMPARE_COST_BARS.map((bar) => bar.monthly), 1)

  return (
    <div>
      <div className={styles.focusRow} role="group" aria-label="Highlight a column">
        {FOCUS_OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`${styles.focusBtn} ${focus === option.id ? styles.focusBtnActive : ''}`}
            aria-pressed={focus === option.id}
            onClick={() => setFocus(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className={styles.cards}>
        {COMPARE_COLUMNS.map((column) => (
          <article
            key={column.id}
            className={[
              styles.card,
              column.id === 'sbmc' ? styles.cardFeatured : '',
              dimmed(focus, column.id) ? styles.cardDim : '',
              focus === column.id ? styles.cardFocus : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <h3 className={styles.cardName}>{column.name}</h3>
            <p className={styles.cardPrice}>{column.price}</p>
            <p className={styles.cardNote}>{column.note}</p>
          </article>
        ))}
      </div>

      <figure className={styles.graphic} style={{ marginTop: '1.75rem' }}>
        <div className={styles.graphicHead}>
          <p className={styles.graphicKicker}>Cost vs deliverables</p>
          <p className={styles.graphicTitle}>
            Monthly sticker next to what actually ships with the work
          </p>
        </div>
        <div className={styles.bars}>
          {COMPARE_COST_BARS.map((bar) => (
            <div
              key={bar.id}
              className={[
                dimmed(focus, bar.id) ? styles.barDim : '',
                focus === bar.id ? styles.barFocus : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <div className={styles.barMeta}>
                <span>{bar.label}</span>
                <span>{bar.display}</span>
              </div>
              <div className={styles.track}>
                <div
                  className={[
                    styles.fill,
                    bar.id === 'agency' ? styles.fillAgency : '',
                    bar.id === 'diy' ? styles.fillDiy : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={{ width: `${Math.max(8, (bar.monthly / maxCost) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className={styles.checks}>
          {COMPARE_DELIVERABLES.map((row) => (
            <div key={row.label} className={styles.checkRow}>
              <p className={styles.checkLabel}>{row.label}</p>
              {(['sbmc', 'agency', 'diy'] as const).map((column) => (
                <span
                  key={column}
                  className={`${styles.pill} ${row[column] ? styles.yes : styles.no}`}
                  style={{ opacity: dimmed(focus, column) ? 0.72 : 1 }}
                >
                  {column === 'sbmc' ? 'SBMC' : column === 'agency' ? 'Agency' : 'DIY'}:{' '}
                  {row[column] ? 'Yes' : 'No'}
                </span>
              ))}
            </div>
          ))}
        </div>
        <figcaption className="border-t border-rule px-5 py-4 text-base leading-relaxed text-stone">
          Agency monthly cost is drawn at the middle of a $1,500 to $3,500 range
          so the bars can be compared. DIY is drawn small because the sticker is
          low. The missing deliverables are the real cost. This graphic is a
          planning aid, not a quote from another company.
        </figcaption>
      </figure>

      <div className={styles.desktopTable} style={{ marginTop: '1.75rem' }}>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption>Santa Barbara marketing agency comparison</caption>
            <thead>
              <tr>
                <th scope="col">What you are buying</th>
                <th scope="col" className={dimmed(focus, 'sbmc') ? styles.colDim : undefined}>
                  SBMC, The Local Lead Plan
                </th>
                <th scope="col" className={dimmed(focus, 'agency') ? styles.colDim : undefined}>
                  Typical local agency
                </th>
                <th scope="col" className={dimmed(focus, 'diy') ? styles.colDim : undefined}>
                  DIY builders
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td className={dimmed(focus, 'sbmc') ? styles.colDim : undefined}>
                    {row.sbmc}
                  </td>
                  <td className={dimmed(focus, 'agency') ? styles.colDim : undefined}>
                    {row.agency}
                  </td>
                  <td className={dimmed(focus, 'diy') ? styles.colDim : undefined}>
                    {row.diy}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={styles.stack} style={{ marginTop: '1.75rem' }}>
        {COMPARE_ROWS.map((row) => (
          <article key={row.label} className={styles.stackCard}>
            <h3 className={styles.stackTitle}>{row.label}</h3>
            {(
              [
                ['sbmc', 'Santa Barbara Marketing Co', row.sbmc],
                ['agency', 'Typical local agency', row.agency],
                ['diy', 'DIY builders', row.diy],
              ] as Array<[CompareColumnId, string, string]>
            ).map(([column, name, body]) => (
              <div
                key={column}
                className={styles.stackItem}
                style={{ opacity: dimmed(focus, column) ? 0.72 : 1 }}
              >
                <p className={styles.stackName}>{name}</p>
                <p className={styles.stackBody}>{body}</p>
              </div>
            ))}
          </article>
        ))}
      </div>
    </div>
  )
}
