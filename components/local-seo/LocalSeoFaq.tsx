'use client'

import { useState } from 'react'
import { localSeoFaqs } from '@/data/localSeoFlagship'
import styles from './local-seo.module.css'

export function LocalSeoFaq() {
  const [open, setOpen] = useState(0)

  return (
    <div className={styles.faqList}>
      {localSeoFaqs.map((item, index) => {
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
