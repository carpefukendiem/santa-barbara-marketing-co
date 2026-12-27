import { FUNNEL_EVENTS, type DeviceClass, type FunnelEventName, type FunnelEventRow } from '@/lib/funnel/types'

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const SLUG_RE = /^[a-z0-9_-]{1,40}$/

function clip(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, max)
}

function noEmail(value: string): string {
  if (value.includes('@')) return ''
  return value
}

function pathOf(value: unknown): string {
  const raw = clip(value, 240)
  if (!raw.startsWith('/') || raw.startsWith('//')) return ''
  const path = raw.split(/[?#]/)[0] ?? ''
  if (!path.startsWith('/') || path.includes('@')) return ''
  if (path === '/admin' || path.startsWith('/admin/')) return ''
  return path.slice(0, 200)
}

function slug(value: unknown): string {
  const raw = clip(value, 40).toLowerCase()
  return SLUG_RE.test(raw) ? raw : ''
}

export function sanitizeFunnelEvent(input: unknown): FunnelEventRow | null {
  if (!input || typeof input !== 'object') return null
  const body = input as Record<string, unknown>
  if (typeof body.event !== 'string' || !(FUNNEL_EVENTS as readonly string[]).includes(body.event)) {
    return null
  }
  const sessionId = clip(body.session_id, 80).toLowerCase()
  if (!UUID_RE.test(sessionId)) return null
  const path = pathOf(body.path)
  if (!path) return null

  const deviceRaw = clip(body.device, 16)
  const device: DeviceClass =
    deviceRaw === 'mobile' || deviceRaw === 'tablet' || deviceRaw === 'desktop' ? deviceRaw : ''

  const variantRaw = clip(body.ab_variant, 8)
  const ab_variant: FunnelEventRow['ab_variant'] =
    variantRaw === 'a' || variantRaw === 'b' ? variantRaw : ''

  let step_index: number | null = null
  if (typeof body.step_index === 'number' && Number.isInteger(body.step_index)) {
    if (body.step_index >= 0 && body.step_index <= 20) step_index = body.step_index
  }

  let percent_scrolled: number | null = null
  if (body.percent_scrolled === 25 || body.percent_scrolled === 50 || body.percent_scrolled === 75) {
    percent_scrolled = body.percent_scrolled
  }

  const destination = noEmail(clip(body.destination, 120))

  return {
    created_at: new Date().toISOString(),
    session_id: sessionId,
    event: body.event as FunnelEventName,
    path,
    label: noEmail(clip(body.label, 80)),
    destination,
    ab_variant,
    utm_source: noEmail(clip(body.utm_source, 120)),
    utm_medium: noEmail(clip(body.utm_medium, 120)),
    utm_campaign: noEmail(clip(body.utm_campaign, 120)),
    gclid: noEmail(clip(body.gclid, 240)),
    device,
    form_name: slug(body.form_name),
    step_name: slug(body.step_name),
    step_index,
    percent_scrolled,
  }
}
