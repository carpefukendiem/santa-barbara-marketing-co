import Link from 'next/link'
import { AI_STATS_CTA, AI_STATS_FAQS } from '@/content/ai-stats/data'
import { RichCopy } from './RichCopy'
import styles from './ai-stats.module.css'

export function AiStatsFaq() {
  return (
    <div className={styles.faqList}>
      {AI_STATS_FAQS.map((faq) => (
        <details key={faq.id} className={styles.faqItem}>
          <summary>
            <h3>{faq.question}</h3>
          </summary>
          {faq.includeCta ? (
            <p>
              <RichCopy text={faq.answerMarkdown} />{' '}
              <Link href={AI_STATS_CTA.href}>{AI_STATS_CTA.label}</Link>
            </p>
          ) : (
            <p>
              <RichCopy text={faq.answerMarkdown} />
            </p>
          )}
        </details>
      ))}
    </div>
  )
}
