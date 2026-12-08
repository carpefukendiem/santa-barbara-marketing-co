import { createHmac, timingSafeEqual } from 'node:crypto'

export const ANALYTICS_ADMIN_COOKIE = 'sbmc_analytics_admin'
export const ANALYTICS_ADMIN_MAX_AGE_SEC = 60 * 60 * 12

type CookiePayload = { exp: number }

function password(): string {
  return process.env.ANALYTICS_DASHBOARD_PASSWORD?.trim() ?? ''
}

export function analyticsAdminConfigured(): boolean {
  return password().length > 0
}

function signPayload(payload: string): string {
  return createHmac('sha256', password()).update(payload).digest('base64url')
}

export function signAnalyticsAdminCookie(now = Date.now()): string {
  const body: CookiePayload = { exp: now + ANALYTICS_ADMIN_MAX_AGE_SEC * 1000 }
  const payload = Buffer.from(JSON.stringify(body)).toString('base64url')
  return `${payload}.${signPayload(payload)}`
}

export function verifyAnalyticsAdminCookie(value: string | undefined, now = Date.now()): boolean {
  if (!value || !analyticsAdminConfigured()) return false
  const parts = value.split('.')
  if (parts.length !== 2) return false
  const [payload, sig] = parts
  if (!payload || !sig) return false
  const expected = signPayload(payload)
  const left = Buffer.from(sig)
  const right = Buffer.from(expected)
  if (left.length !== right.length) return false
  if (!timingSafeEqual(left, right)) return false
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as CookiePayload
    return typeof parsed.exp === 'number' && parsed.exp > now
  } catch {
    return false
  }
}

export function passwordsMatch(input: string, expected: string): boolean {
  const left = Buffer.from(input)
  const right = Buffer.from(expected)
  if (left.length !== right.length) {
    timingSafeEqual(left, left)
    return false
  }
  return timingSafeEqual(left, right)
}
