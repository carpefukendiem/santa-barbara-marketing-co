'use client'

import { mirrorToDataLayer, pushAnalytics } from '@/lib/analytics'
import { readAbVariant } from '@/lib/ab/client'
import { captureAttribution } from '@/lib/attribution'

const SESSION_COOKIE = 'sbmc_sid'
const SESSION_MAX_AGE = 30 * 60

export function analyticsSessionId(): string {
  if (typeof document === 'undefined') return ''
  const match = document.cookie.match(new RegExp(`(?:^|; )${SESSION_COOKIE}=([^;]*)`))
  let id = ''
  if (match?.[1]) {
    try {
      id = decodeURIComponent(match[1])
    } catch {
      id = match[1]
    }
  }
  if (!/^[0-9a-f-]{36}$/i.test(id)) id = crypto.randomUUID()
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${SESSION_COOKIE}=${id}; Max-Age=${SESSION_MAX_AGE}; Path=/; SameSite=Lax${secure}`
  return id
}

export function analyticsDevice(): 'mobile' | 'tablet' | 'desktop' {
  const width = window.innerWidth
  if (width < 768) return 'mobile'
  if (width < 1024) return 'tablet'
  return 'desktop'
}

export function recordMarketingEvent(
  event: string,
  fields: Record<string, string | number | null> = {},
  options: { mirror?: boolean } = {},
): void {
  if (typeof window === 'undefined') return
  const path = window.location.pathname
  if (path === '/admin' || path.startsWith('/admin/')) return
  const attribution = captureAttribution(path, window.location.search)
  const variant = readAbVariant() ?? ''
  const body = JSON.stringify({
    event,
    path,
    session_id: analyticsSessionId(),
    ab_variant: variant,
    utm_source: attribution.utm_source,
    utm_medium: attribution.utm_medium,
    utm_campaign: attribution.utm_campaign,
    gclid: attribution.gclid,
    device: analyticsDevice(),
    ...fields,
  })
  try {
    if (typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([body], { type: 'application/json' })
      if (navigator.sendBeacon('/api/analytics/track', blob)) {
        if (options.mirror !== false) {
          pushAnalytics(event, {
            page_path: path,
            ab_variant: variant,
            ...attribution,
            ...fields,
          })
        }
        return
      }
    }
  } catch {
    // fetch below
  }
  void fetch('/api/analytics/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: true,
  }).catch(() => undefined)
  if (options.mirror !== false) {
    pushAnalytics(event, {
      page_path: path,
      ab_variant: variant,
      ...attribution,
      ...fields,
    })
  }
}

export function mirrorLegacy(event: string, fields: Record<string, string | number | null>) {
  const path = window.location.pathname
  const attribution = captureAttribution(path, window.location.search)
  mirrorToDataLayer(event, {
    page_path: window.location.pathname,
    ab_variant: readAbVariant() ?? '',
    ...attribution,
    ...fields,
  })
}
