export const ANALYTICS_ADMIN_COOKIE = 'sbmc_analytics_admin'
export const ANALYTICS_ADMIN_MAX_AGE_SEC = 60 * 60 * 12

type CookiePayload = { exp: number }

const encoder = new TextEncoder()

function password(): string {
  return process.env.ANALYTICS_DASHBOARD_PASSWORD?.trim() ?? ''
}

export function analyticsAdminConfigured(): boolean {
  return password().length > 0
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}

function fromBase64Url(value: string): Uint8Array | null {
  try {
    const padded = value.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((value.length + 3) % 4)
    const binary = atob(padded)
    const out = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i)
    return out
  } catch {
    return null
  }
}

function timingSafeEqual(left: Uint8Array, right: Uint8Array): boolean {
  if (left.length !== right.length) return false
  let diff = 0
  for (let i = 0; i < left.length; i += 1) {
    diff |= (left[i] ?? 0) ^ (right[i] ?? 0)
  }
  return diff === 0
}

async function hmacSha256(secret: string, payload: string): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(payload))
  return new Uint8Array(signature)
}

async function sha256(value: string): Promise<Uint8Array> {
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(value))
  return new Uint8Array(digest)
}

export async function signAnalyticsAdminCookie(now = Date.now()): Promise<string> {
  const body: CookiePayload = { exp: now + ANALYTICS_ADMIN_MAX_AGE_SEC * 1000 }
  const payload = toBase64Url(encoder.encode(JSON.stringify(body)))
  const signature = toBase64Url(await hmacSha256(password(), payload))
  return `${payload}.${signature}`
}

export async function verifyAnalyticsAdminCookie(
  value: string | undefined,
  now = Date.now(),
): Promise<boolean> {
  if (!value || !analyticsAdminConfigured()) return false
  const parts = value.split('.')
  if (parts.length !== 2) return false
  const [payload, sig] = parts
  if (!payload || !sig) return false
  const expected = await hmacSha256(password(), payload)
  const actual = fromBase64Url(sig)
  if (!actual || !timingSafeEqual(actual, expected)) return false
  const decoded = fromBase64Url(payload)
  if (!decoded) return false
  try {
    const parsed = JSON.parse(new TextDecoder().decode(decoded)) as CookiePayload
    return typeof parsed.exp === 'number' && parsed.exp > now
  } catch {
    return false
  }
}

export async function passwordsMatch(input: string, expected: string): Promise<boolean> {
  const left = await sha256(input)
  const right = await sha256(expected)
  return timingSafeEqual(left, right)
}
