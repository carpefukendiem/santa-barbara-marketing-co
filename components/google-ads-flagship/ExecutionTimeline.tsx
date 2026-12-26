'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './google-ads.module.css'

const STAGES = [
  {
    id: 'd14',
    num: 'Days 1 to 14',
    title: 'Account and tracking setup',
    body: 'We take access to the Google Ads account you own, lock geo, write the first Search structure, and install call and form tracking before spend scales.',
  },
  {
    id: 'd45',
    num: 'Days 15 to 45',
    title: 'Search term pruning and bid tuning',
    body: 'Weekly search-term reviews add negatives. Bids move toward queries that produce calls. Waste that repeats gets cut, not explained away.',
  },
  {
    id: 'd90',
    num: 'Days 46 to 90+',
    title: 'Scaling winners',
    body: 'Budget follows the ad groups and landing pages that produce qualified conversations. We do not scale a campaign that cannot show its calls.',
  },
] as const

export function ExecutionTimeline() {
  const [active, setActive] = useState<(typeof STAGES)[number]['id']>('d14')
  const [revealed, setRevealed] = useState(false)
  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = rootRef.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={rootRef}
      className={styles.timeline}
      data-revealed={revealed ? '' : undefined}
    >
      {STAGES.map((stage) => (
        <button
          key={stage.id}
          type="button"
          className={styles.stage}
          aria-pressed={stage.id === active}
          onClick={() => setActive(stage.id)}
        >
          <span className={styles.stageNum}>{stage.num}</span>
          <h3>{stage.title}</h3>
          <p>{stage.body}</p>
        </button>
      ))}
    </div>
  )
}
