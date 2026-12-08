import { NextResponse } from 'next/server'
import { insertFunnelEvent } from '@/lib/funnel/store'
import { sanitizeFunnelEvent } from '@/lib/funnel/sanitize'

export const runtime = 'nodejs'

const WINDOW_MS = 60_000
const MAX = 180
const hits = new Map<string, number[]>()

function allow(key: string): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((stamp) => stamp > now - WINDOW_MS)
  if (recent.length >= MAX) {
    hits.set(key, recent)
    return false
  }
  recent.push(now)
  hits.set(key, recent)
  return true
}

function clientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for')
  return forwarded?.split(',')[0]?.trim() || headers.get('x-real-ip') || 'unknown'
}

export async function POST(request: Request) {
  if (!allow(`analytics:${clientIp(request.headers)}`)) {
    return new NextResponse(null, { status: 429 })
  }

  let json: unknown
  try {
    json = await request.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const row = sanitizeFunnelEvent(json)
  if (!row) return NextResponse.json({ ok: false }, { status: 400 })

  try {
    await insertFunnelEvent(row)
  } catch (error) {
    console.error(
      '[analytics] store failed',
      error instanceof Error ? error.message.slice(0, 180) : 'unknown',
    )
    return new NextResponse(null, { status: 204 })
  }

  return new NextResponse(null, { status: 204 })
}
