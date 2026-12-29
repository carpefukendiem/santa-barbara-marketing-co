import Link from 'next/link'
import { AI_STATS_CTA } from '@/content/ai-stats/data'
import styles from './ai-stats.module.css'

export function CtaLink({ className }: { className?: string }) {
  return (
    <Link href={AI_STATS_CTA.href} className={className ?? styles.cta}>
      {AI_STATS_CTA.label}
    </Link>
  )
}
