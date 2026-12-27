import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { AnalyticsDashboard } from '@/components/admin/AnalyticsDashboard'
import { loginAnalyticsAdmin, logoutAnalyticsAdmin } from '@/app/admin/analytics/actions'
import { fetchAbSummary, summarizeAbSummary, type AbVariantStats } from '@/lib/ab/store'
import {
  ANALYTICS_ADMIN_COOKIE,
  analyticsAdminConfigured,
  verifyAnalyticsAdminCookie,
} from '@/lib/funnel/admin-auth'
import { loadAnalyticsReport } from '@/lib/funnel/store'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Site analytics',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
}

const RANGES = ['7', '30', '90'] as const
type RangeId = (typeof RANGES)[number]

function rangeFrom(value: string | undefined, now: Date): { id: RangeId; from: Date; to: Date } {
  const id: RangeId = value === '30' || value === '90' ? value : '7'
  const days = Number(id)
  return { id, from: new Date(now.getTime() - days * 24 * 60 * 60 * 1000), to: now }
}

function noticeCopy(notice: string | undefined): string | null {
  if (notice === 'missing') return 'Set ANALYTICS_DASHBOARD_PASSWORD before signing in.'
  if (notice === 'limited') return 'Too many attempts. Try again in a minute.'
  if (notice === 'denied') return 'That password is not correct.'
  return null
}

function errorCopy(error: 'not_configured' | 'migration_missing' | 'query_failed'): string {
  if (error === 'migration_missing') {
    return 'Apply supabase/migrations/20261208_sbmc_analytics_events.sql, then set ANALYTICS_REPORT_SECRET to the same value stored as report_secret. No counts are shown until that read path works.'
  }
  if (error === 'not_configured') {
    return 'Events can be stored, but this page cannot read them yet. Set ANALYTICS_REPORT_SECRET to match report_secret, or set SUPABASE_SERVICE_ROLE_KEY. No stand-in numbers are shown.'
  }
  return 'The event store did not answer. No stand-in numbers are shown.'
}

export default async function AnalyticsAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string; notice?: string }>
}) {
  const params = await searchParams
  const jar = await cookies()
  const authed = await verifyAnalyticsAdminCookie(jar.get(ANALYTICS_ADMIN_COOKIE)?.value)
  const notice = noticeCopy(params.notice)

  if (!authed) {
    return (
      <main className="gate">
        <style>{DASH_CSS}</style>
        <p className="kicker">SBMC</p>
        <h1>Site analytics</h1>
        <p>This dashboard is private. Sign in with the analytics password.</p>
        {notice ? <p className="warn">{notice}</p> : null}
        {!analyticsAdminConfigured() ? (
          <p className="warn">Set ANALYTICS_DASHBOARD_PASSWORD before signing in.</p>
        ) : (
          <form action={loginAnalyticsAdmin} className="login">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoComplete="current-password" required />
            <button type="submit">Sign in</button>
          </form>
        )}
      </main>
    )
  }

  const { id, from, to } = rangeFrom(params.range, new Date())
  const loaded = await loadAnalyticsReport(from, to)
  let ab: AbVariantStats[] | null = null
  let abError: string | null = null
  try {
    const summary = await fetchAbSummary()
    ab = summarizeAbSummary(summary.rows)
  } catch {
    abError = 'The homepage test store did not answer.'
  }

  const when = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date())

  return (
    <main className="page">
      <style>{DASH_CSS}</style>
      <header className="top">
        <div>
          <p className="kicker">SBMC</p>
          <h1>Site analytics</h1>
          <p>
            Anonymous session counts. No names, emails, or phone numbers are stored here. Updated {when} Pacific.
          </p>
        </div>
        <form action={logoutAnalyticsAdmin}>
          <button type="submit" className="ghost">
            Log out
          </button>
        </form>
      </header>
      <nav className="ranges" aria-label="Date range">
        {RANGES.map((item) => (
          <a key={item} href={`/admin/analytics?range=${item}`} aria-current={item === id ? 'page' : undefined}>
            {item} days
          </a>
        ))}
      </nav>
      {loaded.ok ? (
        <AnalyticsDashboard report={loaded.report} source={loaded.source} range={id} ab={ab} abError={abError} />
      ) : (
        <p className="warn">{errorCopy(loaded.error)}</p>
      )}
    </main>
  )
}

const DASH_CSS = `
.page, .gate { margin: 0 auto; max-width: 1080px; padding: 32px 20px 80px; color: #111418; background: #f7f1e6; font: 18px/1.5 system-ui, sans-serif; min-height: 100vh; }
.gate { max-width: 480px; }
h1 { font-size: 40px; line-height: 1.15; margin: 8px 0 12px; }
h2 { font-size: 28px; line-height: 1.2; margin: 0 0 8px; }
h3 { font-size: 22px; margin: 20px 0 8px; }
p, td, th, a, button, label, input { font-size: 18px; }
.kicker { letter-spacing: 0.14em; text-transform: uppercase; font-size: 14px; font-weight: 700; margin: 0; }
.lede, .note { color: #3e4652; }
.note { background: #fff; border: 1px solid #e4d8c4; border-radius: 12px; padding: 12px 14px; }
.warn { color: #6b3a12; background: #fff4e4; border: 1px solid #e4c48a; border-radius: 12px; padding: 12px 14px; }
.top, .ranges { display: flex; flex-wrap: wrap; gap: 12px 20px; align-items: flex-end; justify-content: space-between; }
.ranges { margin: 20px 0; }
.ranges a { color: #0b1f33; text-decoration: none; border-bottom: 2px solid transparent; padding-bottom: 2px; }
.ranges a[aria-current="page"] { border-color: #d9a441; font-weight: 700; }
section { margin-top: 36px; }
.tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-top: 16px; }
.tile { background: #fff; border: 1px solid #e4d8c4; border-radius: 14px; padding: 14px 16px; }
.tile-label { margin: 0; font-size: 14px; letter-spacing: 0.04em; text-transform: uppercase; color: #3e4652; }
.tile-value { margin: 6px 0 0; font-size: 32px; line-height: 1.1; }
.stack { display: grid; gap: 12px; }
.funnel-row, .bar-row { background: #fff; border: 1px solid #e4d8c4; border-radius: 12px; padding: 12px 14px; }
.funnel-label, .bar-label, .funnel-meta { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.funnel-meta { color: #3e4652; font-size: 16px; margin-top: 6px; }
.track { height: 14px; background: #efe6d4; border-radius: 999px; margin-top: 8px; overflow: hidden; }
.fill { height: 14px; background: #0b1f33; border-radius: 999px; }
table { width: 100%; border-collapse: collapse; background: #fff; }
th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #e4d8c4; vertical-align: top; }
th { font-size: 14px; letter-spacing: 0.04em; text-transform: uppercase; color: #3e4652; }
.login { display: grid; gap: 8px; margin-top: 20px; }
input { font: inherit; padding: 12px 14px; border-radius: 10px; border: 1px solid #cabb9f; background: #fff; }
button { font: inherit; background: #0b1f33; color: #f7f1e6; border: 0; border-radius: 999px; padding: 12px 18px; cursor: pointer; }
button.ghost { background: transparent; color: #0b1f33; border: 1px solid #0b1f33; }
@media (max-width: 720px) {
  .page, .gate { padding: 20px 14px 64px; }
  h1 { font-size: 32px; }
  table { display: block; overflow-x: auto; }
}
`
