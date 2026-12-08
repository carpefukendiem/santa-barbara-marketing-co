'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { classifyClick } from '@/lib/analytics/classify'
import { mirrorLegacy, recordMarketingEvent } from '@/lib/analytics/beacon'
import { booking } from '@/lib/booking'

const SCROLL_DEPTHS = [25, 50, 75] as const

function labelOf(element: Element): string {
  const aria = element.getAttribute('aria-label')
  const raw = (aria || element.textContent || '').replace(/\s+/g, ' ').trim()
  if (raw.includes('@')) return ''
  return raw.slice(0, 80)
}

function bookingHost(): string {
  try {
    return new URL(booking.origin).hostname
  } catch {
    return ''
  }
}

function formName(form: Element): string {
  const named = form.getAttribute('data-form') || form.getAttribute('name') || form.id
  return (named || 'form').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40) || 'form'
}

/**
 * Page views, scroll depth, clicks, and form steps. Skips /admin.
 * The first dataLayer page_view is left to GTM so the document load is not counted twice.
 */
export function SiteTracker() {
  const pathname = usePathname()
  const lastPath = useRef<string | null>(null)
  const depths = useRef<Set<number>>(new Set())

  useEffect(() => {
    if (pathname === '/admin' || pathname.startsWith('/admin/')) return
    const firstLoad = lastPath.current == null
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    depths.current = new Set()
    try {
      const stampKey = `sbmc_pv:${pathname}`
      const now = Date.now()
      const prior = Number(window.sessionStorage.getItem(stampKey) || 0)
      if (now - prior < 1200) return
      window.sessionStorage.setItem(stampKey, String(now))
    } catch {
      // still record the view if storage is blocked
    }
    recordMarketingEvent(
      'page_view',
      { label: document.title.slice(0, 80) },
      { mirror: !firstLoad },
    )
  }, [pathname])

  useEffect(() => {
    if (pathname === '/admin' || pathname.startsWith('/admin/')) return

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max <= 1) return
      const percent = Math.min(100, Math.max(0, (window.scrollY / max) * 100))
      for (const depth of SCROLL_DEPTHS) {
        if (percent < depth || depths.current.has(depth)) continue
        const scrollKey = `sbmc_scroll:${pathname}:${depth}`
        try {
          if (window.sessionStorage.getItem(scrollKey) === '1') {
            depths.current.add(depth)
            continue
          }
          window.sessionStorage.setItem(scrollKey, '1')
        } catch {
          // record once in memory for this mount
        }
        depths.current.add(depth)
        recordMarketingEvent('scroll_depth', { percent_scrolled: depth })
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  useEffect(() => {
    if (pathname === '/admin' || pathname.startsWith('/admin/')) return
    const host = bookingHost()

    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const clickable = target.closest('a, button')
      if (!(clickable instanceof HTMLAnchorElement || clickable instanceof HTMLButtonElement)) return
      const href = clickable instanceof HTMLAnchorElement ? clickable.getAttribute('href') ?? '' : ''
      const classified = classifyClick({
        tag: clickable instanceof HTMLButtonElement ? 'button' : 'a',
        href,
        text: labelOf(clickable),
        inNav: Boolean(clickable.closest('nav, header, footer')),
        isCta: clickable.hasAttribute('data-cta') || clickable.className.includes('btn'),
        buttonType: clickable instanceof HTMLButtonElement ? clickable.type : undefined,
        currentHost: window.location.hostname,
        bookingHosts: host ? [host] : [],
      })
      if (!classified) return
      const label = labelOf(clickable)
      recordMarketingEvent(classified.event, { label, destination: classified.destination })
      if (classified.legacyEvent) {
        mirrorLegacy(classified.legacyEvent, { label, destination: classified.destination })
      }
    }

    const onFocus = (event: FocusEvent) => {
      const target = event.target
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) {
        return
      }
      if (target.type === 'hidden') return
      const form = target.closest('form, [data-form]')
      if (!form) return
      const name = formName(form)
      if (!form.hasAttribute('data-analytics-started')) {
        form.setAttribute('data-analytics-started', '1')
        recordMarketingEvent('form_start', { form_name: name })
      }
      const step = target.getAttribute('data-form-step')
      if (!step) return
      const mark = `data-analytics-step-${step}`
      if (form.hasAttribute(mark)) return
      form.setAttribute(mark, '1')
      const indexRaw = target.getAttribute('data-form-step-index')
      const stepIndex = indexRaw && /^\d+$/.test(indexRaw) ? Number(indexRaw) : null
      recordMarketingEvent('form_step', { form_name: name, step_name: step, step_index: stepIndex })
    }

    document.addEventListener('click', onClick, true)
    document.addEventListener('focusin', onFocus, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('focusin', onFocus, true)
    }
  }, [pathname])

  return null
}
