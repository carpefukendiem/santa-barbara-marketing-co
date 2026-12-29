import { Button } from '@/components/ui/Button'
import type { AiWave2PageContent, AiWave2Section } from '@/content/ai-wave2/types'
import styles from './wave2-layouts.module.css'

export function Wave2Copy({
  page,
  section,
  hideHeading = false,
}: {
  page: AiWave2PageContent
  section: AiWave2Section
  hideHeading?: boolean
}) {
  return (
    <div className={styles.copy}>
      {hideHeading ? null : <h2 className={styles.h2}>{section.heading}</h2>}
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph} className={styles.body}>
          {paragraph}
        </p>
      ))}
      {section.subsections.map((subsection) => (
        <div key={subsection.heading} className={styles.subsection}>
          <h3 className={styles.h3}>{subsection.heading}</h3>
          {subsection.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.body}>
              {paragraph}
            </p>
          ))}
        </div>
      ))}
      {section.steps.length > 0 ? (
        <ol className={styles.plainSteps}>
          {section.steps.map((step) => (
            <li key={step.lead}>
              <strong>{step.lead}</strong> {step.text}
            </li>
          ))}
        </ol>
      ) : null}
      {section.table ? (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                {section.table.headers.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {section.ctaAfter ? (
        <div className={styles.ctaRow}>
          <Button href={page.ctaHref}>{page.ctaLabel}</Button>
        </div>
      ) : null}
    </div>
  )
}

export function sectionById(page: AiWave2PageContent, id: string): AiWave2Section {
  const section = page.sections.find((item) => item.id === id)
  if (!section) {
    throw new Error(`Missing section ${id} on ${page.path}`)
  }
  return section
}
