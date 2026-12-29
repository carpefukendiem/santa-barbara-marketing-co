'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AI_STATS_CTA, AI_STATS_FAQS } from '@/content/ai-stats/data'
import { RichCopy } from './RichCopy'
import styles from './ai-stats.module.css'

export function AiStatsFaq() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({})

  return (
    <div className={styles.faqList}>
      {AI_STATS_FAQS.map((faq) => (
        <details
          key={faq.id}
          className={styles.faqItem}
          onToggle={(event) => {
            const open = event.currentTarget.open
            setOpenIds((current) => ({ ...current, [faq.id]: open }))
          }}
        >
          <summary aria-expanded={openIds[faq.id] === true}>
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
