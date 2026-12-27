import { buildAnalyticsReport, type AnalyticsReport } from '@/lib/funnel/report'
import type { FunnelEventRow } from '@/lib/funnel/types'

export type AnalyticsRead =
  | { ok: true; report: AnalyticsReport; source: 'memory' | 'supabase' }
  | { ok: false; error: 'not_configured' | 'migration_missing' | 'query_failed' }

/**
 * Next can load this module twice (route handler and server component).
 * A module-level array would hide events from the dashboard in dev.
 */
function memoryStore(): FunnelEventRow[] {
  const host = globalThis as typeof globalThis & { __sbmcAnalyticsEvents?: FunnelEventRow[] }
  if (!host.__sbmcAnalyticsEvents) host.__sbmcAnalyticsEvents = []
  return host.__sbmcAnalyticsEvents
}

type SupabaseConfig = { url: string; anon: string | null; service: string | null }

function supabaseConfig(): SupabaseConfig | null {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, '')
  if (!url) return null
  const anon = process.env.SUPABASE_ANON_KEY?.trim() || null
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || null
  if (!anon && !service) return null
  return { url, anon, service }
}

export function analyticsStoreMode(): 'supabase' | 'memory' {
  return supabaseConfig() ? 'supabase' : 'memory'
}

function insertKey(config: SupabaseConfig): string | null {
  return config.anon ?? config.service
}

export async function insertFunnelEvent(row: FunnelEventRow): Promise<void> {
  const config = supabaseConfig()
  if (!config) {
    const memory = memoryStore()
    memory.push({ ...row, created_at: row.created_at || new Date().toISOString() })
    if (memory.length > 5000) memory.splice(0, memory.length - 5000)
    return
  }
  const key = insertKey(config)
  if (!key) throw new Error('Supabase key missing')
  const response = await fetch(`${config.url}/rest/v1/sbmc_analytics_events`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      session_id: row.session_id,
      event: row.event,
      path: row.path,
      label: row.label,
      destination: row.destination,
      ab_variant: row.ab_variant,
      utm_source: row.utm_source,
      utm_medium: row.utm_medium,
      utm_campaign: row.utm_campaign,
      gclid: row.gclid,
      device: row.device,
      form_name: row.form_name,
      step_name: row.step_name,
      step_index: row.step_index,
      percent_scrolled: row.percent_scrolled,
    }),
  })
  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(`Supabase insert failed (${response.status}): ${detail.slice(0, 180)}`)
  }
}

const SELECT_COLUMNS = [
  'created_at',
  'session_id',
  'event',
  'path',
  'label',
  'destination',
  'ab_variant',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'gclid',
  'device',
  'form_name',
  'step_name',
  'step_index',
  'percent_scrolled',
].join(',')

function asRows(value: unknown): FunnelEventRow[] {
  if (!Array.isArray(value)) return []
  const rows: FunnelEventRow[] = []
  for (const item of value) {
    if (!item || typeof item !== 'object') continue
    const row = item as FunnelEventRow
    if (typeof row.event !== 'string' || typeof row.session_id !== 'string') continue
    rows.push({
      ...row,
      gclid: typeof row.gclid === 'string' ? row.gclid : '',
    })
  }
  return rows
}

async function readViaRpc(
  config: SupabaseConfig,
  from: Date,
  to: Date,
): Promise<FunnelEventRow[] | 'missing' | 'failed'> {
  const secret = process.env.ANALYTICS_REPORT_SECRET?.trim()
  const key = config.anon ?? config.service
  if (!secret || !key) return 'missing'
  const response = await fetch(`${config.url}/rest/v1/rpc/sbmc_analytics_events_read`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      p_secret: secret,
      p_from: from.toISOString(),
      p_to: to.toISOString(),
    }),
    cache: 'no-store',
  })
  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    if (response.status === 404 || detail.includes('PGRST202') || detail.includes('sbmc_analytics_events_read')) {
      return 'missing'
    }
    return 'failed'
  }
  const json: unknown = await response.json()
  return asRows(json)
}

async function readViaService(
  config: SupabaseConfig,
  from: Date,
  to: Date,
): Promise<FunnelEventRow[] | 'failed'> {
  if (!config.service) return 'failed'
  const params = new URLSearchParams({
    select: SELECT_COLUMNS,
    order: 'created_at.desc',
    limit: '8000',
    and: `(created_at.gte.${from.toISOString()},created_at.lt.${to.toISOString()})`,
  })
  const response = await fetch(`${config.url}/rest/v1/sbmc_analytics_events?${params.toString()}`, {
    headers: {
      apikey: config.service,
      Authorization: `Bearer ${config.service}`,
    },
    cache: 'no-store',
  })
  if (!response.ok) return 'failed'
  const json: unknown = await response.json()
  return asRows(json)
}

export async function loadAnalyticsReport(from: Date, to: Date): Promise<AnalyticsRead> {
  const config = supabaseConfig()
  if (!config) {
    const rows = memoryStore().filter((row) => {
      const at = new Date(row.created_at).getTime()
      return at >= from.getTime() && at < to.getTime()
    })
    return { ok: true, source: 'memory', report: buildAnalyticsReport(rows, from, to) }
  }

  try {
    const rpc = await readViaRpc(config, from, to)
    if (Array.isArray(rpc)) {
      return { ok: true, source: 'supabase', report: buildAnalyticsReport(rpc, from, to) }
    }
    if (rpc === 'failed' && !config.service) {
      return { ok: false, error: 'query_failed' }
    }
    if (config.service) {
      const rows = await readViaService(config, from, to)
      if (rows === 'failed') {
        return { ok: false, error: rpc === 'missing' ? 'migration_missing' : 'query_failed' }
      }
      return { ok: true, source: 'supabase', report: buildAnalyticsReport(rows, from, to) }
    }
    return { ok: false, error: rpc === 'missing' ? 'migration_missing' : 'not_configured' }
  } catch {
    return { ok: false, error: 'query_failed' }
  }
}
