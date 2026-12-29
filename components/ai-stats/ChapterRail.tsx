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

function headerOffset(): number {
  return window.innerWidth >= 1100 ? 136 : 88
}

function sectionAtOffset(): string {
  const last = CHAPTER_NAV[CHAPTER_NAV.length - 1]
  const scrolledToBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  if (scrolledToBottom && last) return last.id

  const offset = headerOffset()
  let current: string = CHAPTER_NAV[0].id
  for (const item of CHAPTER_NAV) {
    const node = document.getElementById(item.id)
    if (!node) continue
    if (node.getBoundingClientRect().top <= offset) current = item.id
  }
  return current
}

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
    let frame = 0
    const update = () => {
      frame = 0
      setCurrent(sectionAtOffset())
    }
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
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
