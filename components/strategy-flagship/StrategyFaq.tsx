'use client'

import { useState } from 'react'
import { strategyFaqs } from '@/data/strategyFlagship'
import styles from './strategy.module.css'

export function StrategyFaq() {
  const [open, setOpen] = useState(0)

  return (
    <div className={styles.faqList}>
      {strategyFaqs.map((item, index) => {
        const isOpen = open === index
        return (
          <div key={item.question} className={styles.faqItem}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : index)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{isOpen ? '-' : '+'}</span>
              </button>
            </h3>
            {isOpen ? <p>{item.answer}</p> : null}
          </div>
        )
      })}
    </div>
  )
}
