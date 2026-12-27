import type { FunnelEventName, FunnelEventRow } from '@/lib/funnel/types'

const CLICK_EVENTS: ReadonlySet<FunnelEventName> = new Set([
  'cta_click',
  'nav_click',
  'outbound_click',
  'tel_click',
  'mailto_click',
  'booking_click',
  'pricing_click',
  'checkout_click',
])

export type CountRow = { label: string; count: number; sessions: number }

export type FunnelStepReport = {
  label: string
  sessions: number
  fromPrevious: number | null
  dropOff: number | null
}

export type VariantReport = {
  variant: 'a' | 'b' | 'unset'
  visits: number
  formStarts: number
  formSubmits: number
  bookingClicks: number
  checkoutClicks: number
  conversion: number | null
}

export type AnalyticsReport = {
  from: string
  to: string
  visits: number
  pageViews: number
  formStarts: number
  formSubmits: number
  conversion: number | null
  bookingClicks: number
  pricingClicks: number
  checkoutClicks: number
  funnel: FunnelStepReport[]
  formSteps: Array<{ form: string; step: string; index: number; sessions: number; dropOff: number | null }>
  topPages: CountRow[]
  topClicks: CountRow[]
  sources: Array<{
    source: string
    medium: string
    campaign: string
    visits: number
    submits: number
  }>
  variants: VariantReport[]
  scroll: Array<{ depth: number; sessions: number }>
}

function sessionsWith(rows: FunnelEventRow[], event: FunnelEventName): Set<string> {
  const ids = new Set<string>()
  for (const row of rows) {
    if (row.event === event) ids.add(row.session_id)
  }
  return ids
}

function rate(part: number, whole: number): number | null {
  if (whole <= 0) return null
  return Number((part / whole).toFixed(4))
}

function top(map: Map<string, { count: number; sessions: Set<string> }>, limit: number): CountRow[] {
  return [...map.entries()]
    .map(([label, value]) => ({
      label,
      count: value.count,
      sessions: value.sessions.size,
    }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
    .slice(0, limit)
}

export function buildAnalyticsReport(
  rows: FunnelEventRow[],
  from: Date,
  to: Date,
): AnalyticsReport {
  const visitIds = sessionsWith(rows, 'page_view')
  const startIds = sessionsWith(rows, 'form_start')
  const stepIds = sessionsWith(rows, 'form_step')
  const submitIds = sessionsWith(rows, 'form_submit')
  const engaged = new Set<string>()
  for (const row of rows) {
    if (CLICK_EVENTS.has(row.event)) engaged.add(row.session_id)
  }

  const funnelDefs: Array<{ label: string; ids: Set<string> }> = [
    { label: 'Visits', ids: visitIds },
    { label: 'Clicks', ids: engaged },
    { label: 'Form starts', ids: startIds },
    { label: 'Form steps', ids: stepIds },
    { label: 'Form submits', ids: submitIds },
  ]
  const funnel: FunnelStepReport[] = funnelDefs.map((step, index) => {
    const previous = index === 0 ? null : funnelDefs[index - 1]?.ids.size ?? 0
    const sessions = step.ids.size
    return {
      label: step.label,
      sessions,
      fromPrevious: previous == null ? null : rate(sessions, previous),
      dropOff: previous == null ? null : Math.max(0, previous - sessions),
    }
  })

  const pages = new Map<string, { count: number; sessions: Set<string> }>()
  const clicks = new Map<string, { count: number; sessions: Set<string> }>()
  let pageViews = 0
  let bookingClicks = 0
  let pricingClicks = 0
  let checkoutClicks = 0
  const sources = new Map<
    string,
    { source: string; medium: string; campaign: string; visits: Set<string>; submits: Set<string> }
  >()
  const variants = new Map<
    VariantReport['variant'],
    {
      visits: Set<string>
      formStarts: Set<string>
      formSubmits: Set<string>
      bookingClicks: Set<string>
      checkoutClicks: Set<string>
    }
  >()
  const scroll = new Map<number, Set<string>>([
    [25, new Set()],
    [50, new Set()],
    [75, new Set()],
  ])
  const formStepSessions = new Map<string, { form: string; step: string; index: number; sessions: Set<string> }>()

  for (const row of rows) {
    const variant: VariantReport['variant'] = row.ab_variant === 'a' || row.ab_variant === 'b' ? row.ab_variant : 'unset'
    const bucket =
      variants.get(variant) ??
      {
        visits: new Set<string>(),
        formStarts: new Set<string>(),
        formSubmits: new Set<string>(),
        bookingClicks: new Set<string>(),
        checkoutClicks: new Set<string>(),
      }
    variants.set(variant, bucket)

    if (row.event === 'page_view') {
      pageViews += 1
      bucket.visits.add(row.session_id)
      const page = pages.get(row.path) ?? { count: 0, sessions: new Set<string>() }
      page.count += 1
      page.sessions.add(row.session_id)
      pages.set(row.path, page)
      const source = row.utm_source || '(direct)'
      const medium = row.utm_medium || '(none)'
      const campaign = row.utm_campaign || '(none)'
      const key = `${source}\u0000${medium}\u0000${campaign}`
      const sourceRow = sources.get(key) ?? {
        source,
        medium,
        campaign,
        visits: new Set<string>(),
        submits: new Set<string>(),
      }
      sourceRow.visits.add(row.session_id)
      sources.set(key, sourceRow)
    }
    if (CLICK_EVENTS.has(row.event)) {
      const label = `${row.event}: ${row.label || row.destination || row.path}`
      const click = clicks.get(label) ?? { count: 0, sessions: new Set<string>() }
      click.count += 1
      click.sessions.add(row.session_id)
      clicks.set(label, click)
    }
    if (row.event === 'booking_click') {
      bookingClicks += 1
      bucket.bookingClicks.add(row.session_id)
    }
    if (row.event === 'pricing_click') pricingClicks += 1
    if (row.event === 'checkout_click') {
      checkoutClicks += 1
      bucket.checkoutClicks.add(row.session_id)
    }
    if (row.event === 'form_start') bucket.formStarts.add(row.session_id)
    if (row.event === 'form_submit') {
      bucket.formSubmits.add(row.session_id)
      const source = row.utm_source || '(direct)'
      const medium = row.utm_medium || '(none)'
      const campaign = row.utm_campaign || '(none)'
      const key = `${source}\u0000${medium}\u0000${campaign}`
      const sourceRow = sources.get(key) ?? {
        source,
        medium,
        campaign,
        visits: new Set<string>(),
        submits: new Set<string>(),
      }
      sourceRow.submits.add(row.session_id)
      sources.set(key, sourceRow)
    }
    if (row.event === 'scroll_depth' && row.percent_scrolled != null) {
      scroll.get(row.percent_scrolled)?.add(row.session_id)
    }
    if (row.event === 'form_step' && row.step_name) {
      const form = row.form_name || 'form'
      const key = `${form}\u0000${row.step_name}`
      const current = formStepSessions.get(key) ?? {
        form,
        step: row.step_name,
        index: row.step_index ?? 0,
        sessions: new Set<string>(),
      }
      current.sessions.add(row.session_id)
      if (row.step_index != null) current.index = Math.min(current.index, row.step_index)
      formStepSessions.set(key, current)
    }
  }

  const stepsByForm = new Map<string, Array<{ form: string; step: string; index: number; sessions: number }>>()
  for (const value of formStepSessions.values()) {
    const list = stepsByForm.get(value.form) ?? []
    list.push({
      form: value.form,
      step: value.step,
      index: value.index,
      sessions: value.sessions.size,
    })
    stepsByForm.set(value.form, list)
  }
  const formSteps: AnalyticsReport['formSteps'] = []
  for (const list of stepsByForm.values()) {
    list.sort((a, b) => a.index - b.index || a.step.localeCompare(b.step))
    list.forEach((step, index) => {
      const previous = index === 0 ? null : list[index - 1]?.sessions ?? 0
      formSteps.push({
        ...step,
        dropOff: previous == null ? null : Math.max(0, previous - step.sessions),
      })
    })
  }

  const variantOrder: VariantReport['variant'][] = ['a', 'b', 'unset']
  const variantReports: VariantReport[] = variantOrder.map((variant) => {
    const bucket = variants.get(variant)
    const visits = bucket?.visits.size ?? 0
    const formSubmits = bucket?.formSubmits.size ?? 0
    return {
      variant,
      visits,
      formStarts: bucket?.formStarts.size ?? 0,
      formSubmits,
      bookingClicks: bucket?.bookingClicks.size ?? 0,
      checkoutClicks: bucket?.checkoutClicks.size ?? 0,
      conversion: rate(formSubmits, visits),
    }
  })

  return {
    from: from.toISOString(),
    to: to.toISOString(),
    visits: visitIds.size,
    pageViews,
    formStarts: startIds.size,
    formSubmits: submitIds.size,
    conversion: rate(submitIds.size, visitIds.size),
    bookingClicks,
    pricingClicks,
    checkoutClicks,
    funnel,
    formSteps,
    topPages: top(pages, 12),
    topClicks: top(clicks, 12),
    sources: [...sources.values()]
      .map((row) => ({
        source: row.source,
        medium: row.medium,
        campaign: row.campaign,
        visits: row.visits.size,
        submits: row.submits.size,
      }))
      .sort((a, b) => b.visits - a.visits || b.submits - a.submits || a.source.localeCompare(b.source))
      .slice(0, 20),
    variants: variantReports,
    scroll: [25, 50, 75].map((depth) => ({
      depth,
      sessions: scroll.get(depth)?.size ?? 0,
    })),
  }
}
