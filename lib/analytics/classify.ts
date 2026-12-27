/** Click classification for the marketing site. Pure: no DOM, no PII. */

export const CLICK_EVENTS = [
  'cta_click',
  'nav_click',
  'outbound_click',
  'tel_click',
  'mailto_click',
  'booking_click',
  'pricing_click',
  'checkout_click',
] as const

export type ClickEventName = (typeof CLICK_EVENTS)[number]

export type ClickClassification = {
  event: ClickEventName
  /** Path, "tel", "mailto", or an external hostname. Never a full address or query. */
  destination: string
  /** Older dataLayer name already used on the site, when it differs. */
  legacyEvent?: 'phone_click' | 'email_click' | 'book_a_call_click'
}

export type ClickInput = {
  tag: 'a' | 'button'
  href: string
  text: string
  inNav: boolean
  isCta: boolean
  buttonType?: string
  currentHost: string
  bookingHosts: string[]
}

const CHECKOUT_TEXT = /\b(checkout|enroll|enrol)\b|start the (local lead )?plan/i
const PRICING_HREFS = new Set(['/pricing', '/local-lead-plan'])

function safePath(href: string): string {
  const trimmed = href.trim()
  if (!trimmed.startsWith('/')) return ''
  if (trimmed.startsWith('//')) return ''
  const path = trimmed.split(/[?#]/)[0] ?? ''
  if (!path.startsWith('/') || path.includes('@')) return ''
  return path.slice(0, 200)
}

function externalHost(href: string, currentHost: string): string | null {
  try {
    const url = new URL(href)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    const host = url.hostname.toLowerCase()
    if (!host || host === currentHost.toLowerCase()) return null
    return host.slice(0, 120)
  } catch {
    return null
  }
}

function isBooking(href: string, bookingHosts: string[]): boolean {
  const path = safePath(href)
  if (path === '/book-a-call' || path.startsWith('/book-a-call/')) return true
  const host = externalHost(href, '')
  if (!host) return false
  return bookingHosts.some((entry) => entry.toLowerCase() === host)
}

export function classifyClick(input: ClickInput): ClickClassification | null {
  const href = input.href.trim()
  const type = (input.buttonType ?? '').toLowerCase()
  if (input.tag === 'button' && type === 'submit') return null

  if (href.toLowerCase().startsWith('tel:')) {
    return { event: 'tel_click', destination: 'tel', legacyEvent: 'phone_click' }
  }
  if (href.toLowerCase().startsWith('mailto:')) {
    return { event: 'mailto_click', destination: 'mailto', legacyEvent: 'email_click' }
  }

  if (isBooking(href, input.bookingHosts)) {
    return {
      event: 'booking_click',
      destination: '/book-a-call',
      legacyEvent: 'book_a_call_click',
    }
  }

  const path = safePath(href)
  const text = input.text.replace(/\s+/g, ' ').trim()

  if (path === '/get-started' || path.startsWith('/get-started/') || CHECKOUT_TEXT.test(text)) {
    if (input.tag === 'button' || path.startsWith('/get-started') || input.isCta) {
      return { event: 'checkout_click', destination: path || 'checkout' }
    }
  }

  if (PRICING_HREFS.has(path)) {
    return { event: 'pricing_click', destination: path }
  }

  const host = href.startsWith('http://') || href.startsWith('https://')
    ? externalHost(href, input.currentHost)
    : null
  if (host) {
    return { event: 'outbound_click', destination: host }
  }

  if (input.tag === 'a' && input.inNav && path) {
    return { event: 'nav_click', destination: path }
  }

  if (input.tag === 'button' || input.isCta) {
    return { event: 'cta_click', destination: path }
  }

  return null
}
