'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const FRAMES = [
  {
    src: '/images/work/gizzmovest/desktop.webp',
    alt: 'GizzMoVest homepage, a scroll-driven maker site.',
    label: 'Maker showroom',
  },
  {
    src: '/images/work/enso-mma/desktop.webp',
    alt: 'Enso MMA homepage, a Santa Barbara gym site.',
    label: 'Gym',
  },
  {
    src: '/images/work/mastercraft-motors/desktop.webp',
    alt: 'Mastercraft Motors homepage, a Santa Barbara auto shop site.',
    label: 'Auto shop',
  },
  {
    src: '/images/work/freds-upholstery/desktop.webp',
    alt: "Fred's Upholstery homepage, a Santa Barbara shop site.",
    label: 'Showroom',
  },
] as const

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)')
  media.addEventListener('change', onStoreChange)
  return () => media.removeEventListener('change', onStoreChange)
}

function getReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getReducedMotionServer() {
  return false
}

export function WalkInScroll() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer,
  )

  useEffect(() => {
    if (reduceMotion) return
    const node = ref.current
    if (!node) return
    const onScroll = () => {
      const rect = node.getBoundingClientRect()
      const travel = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height - window.innerHeight, 1)))
      const next = Math.min(FRAMES.length - 1, Math.floor(travel * FRAMES.length))
      setActive(next)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduceMotion])

  const frame = FRAMES[active] ?? FRAMES[0]

  return (
    <div ref={ref} className={reduceMotion ? '' : 'lg:min-h-[220vh]'}>
      <div className="lg:sticky lg:top-28">
        <div className="overflow-hidden border border-rule bg-navy">
          <Image
            src={frame.src}
            alt={frame.alt}
            width={1440}
            height={900}
            className="h-auto w-full"
            sizes="(min-width: 1024px) 70vw, 100vw"
          />
        </div>
        <p className="mt-4 text-lg text-navy">
          {frame.label}
          {reduceMotion ? '' : '. Scroll to walk the next room.'}
        </p>
        <ol className="mt-4 flex flex-wrap gap-2">
          {FRAMES.map((item, index) => (
            <li key={item.label}>
              <button
                type="button"
                onClick={() => setActive(index)}
                className={
                  index === active
                    ? 'rounded-full bg-navy px-4 py-2 text-base text-white'
                    : 'rounded-full border border-navy/15 px-4 py-2 text-base text-navy'
                }
              >
                {item.label}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
