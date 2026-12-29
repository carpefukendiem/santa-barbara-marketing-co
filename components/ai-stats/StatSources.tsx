import type { SourceLink as SourceLinkData } from '@/content/ai-stats/data'
import { SourceLink } from './SourceLink'
import { sourceYearSuffix } from './sourceYear'
import styles from './ai-stats.module.css'

export function StatSources({ sources }: { sources: readonly SourceLinkData[] }) {
  return (
    <p className={styles.metaLine}>
      {sources.map((source, index) => (
        <span key={`${source.originUrl}-${index}`}>
          {index > 0 ? '; ' : null}
          <SourceLink href={source.originUrl}>{source.name}</SourceLink>
          {sourceYearSuffix(source.name, source.year)}
        </span>
      ))}
    </p>
  )
}
