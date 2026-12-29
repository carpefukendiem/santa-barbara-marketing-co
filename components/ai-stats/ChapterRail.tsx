'use client'

import { useEffect, useState } from 'react'
import styles from './ai-stats.module.css'

export const CHAPTER_NAV = [
  { id: 'quick-answer', label: 'Quick Answer' },
  { id: 'sbmc-data', label: 'SBMC first-party data' },
  { id: 'top-6', label: 'The 6 most useful numbers' },
  { id: 'ch-1', label: 'Discovery' },
  { id: 'ch-2', label: 'AI search' },
  { id: 'ch-3', label: 'Reviews and GBP' },
  { id: 'ch-4', label: 'Directories and NAP' },
  { id: 'ch-5', label: 'Mobile websites' },
  { id: 'ch-6', label: 'Lead response' },
  { id: 'methodology', label: 'How we checked' },
  { id: 'faq', label: 'FAQ' },
] as const

function NavList({ current }: { current: string }) {
  return (
    <ol>
      {CHAPTER_NAV.map((item, index) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={current === item.id ? 'location' : undefined}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span>{item.label}</span>
          </a>
        </li>
      ))}
    </ol>
  )
}

export function ChapterRail() {
  const [current, setCurrent] = useState<string>(CHAPTER_NAV[0].id)

  useEffect(() => {
    const nodes = CHAPTER_NAV.map((item) => document.getElementById(item.id)).filter(
      (node): node is HTMLElement => node !== null,
    )
    if (nodes.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setCurrent(visible.target.id)
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.1, 0.25, 0.5] },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <details className={styles.mobileToc}>
        <summary>On this page</summary>
        <nav aria-label="On this page">
          <NavList current={current} />
        </nav>
      </details>
      <aside className={styles.rail}>
        <nav aria-label="On this page">
          <p>On this page</p>
          <NavList current={current} />
        </nav>
      </aside>
    </>
  )
}
