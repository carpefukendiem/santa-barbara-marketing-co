import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { buildAnalyticsReport } from './report'
import { sanitizeFunnelEvent } from './sanitize'
import type { FunnelEventRow } from './types'

function row(partial: Partial<FunnelEventRow> & Pick<FunnelEventRow, 'event' | 'session_id'>): FunnelEventRow {
  return {
    created_at: '2026-12-08T12:00:00.000Z',
    path: '/',
    label: '',
    destination: '',
    ab_variant: '',
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    gclid: '',
    device: 'desktop',
    form_name: '',
    step_name: '',
    step_index: null,
    percent_scrolled: null,
    ...partial,
  }
}

describe('analytics report', () => {
  it('counts visits, email campaigns, form drop-off, and variant conversion from real rows', () => {
    const rows: FunnelEventRow[] = [
      row({ event: 'page_view', session_id: 's1', path: '/', utm_source: 'cold', utm_medium: 'email', utm_campaign: 'dec', ab_variant: 'a' }),
      row({ event: 'page_view', session_id: 's1', path: '/contact', utm_source: 'cold', utm_medium: 'email', utm_campaign: 'dec', ab_variant: 'a' }),
      row({ event: 'cta_click', session_id: 's1', label: 'Book', ab_variant: 'a' }),
      row({ event: 'form_start', session_id: 's1', form_name: 'contact', ab_variant: 'a' }),
      row({ event: 'form_step', session_id: 's1', form_name: 'contact', step_name: 'details', step_index: 1, ab_variant: 'a' }),
      row({ event: 'form_step', session_id: 's1', form_name: 'contact', step_name: 'message', step_index: 3, ab_variant: 'a' }),
      row({ event: 'form_submit', session_id: 's1', form_name: 'contact', utm_source: 'cold', utm_medium: 'email', utm_campaign: 'dec', ab_variant: 'a' }),
      row({ event: 'page_view', session_id: 's2', path: '/', ab_variant: 'b' }),
      row({ event: 'form_start', session_id: 's2', form_name: 'contact', ab_variant: 'b' }),
      row({ event: 'checkout_click', session_id: 's2', label: 'Start the plan', ab_variant: 'b' }),
    ]
    const report = buildAnalyticsReport(rows, new Date('2026-12-01'), new Date('2026-12-09'))
    assert.equal(report.visits, 2)
    assert.equal(report.pageViews, 3)
    assert.equal(report.formStarts, 2)
    assert.equal(report.formSubmits, 1)
    assert.equal(report.conversion, 0.5)
    assert.equal(report.checkoutClicks, 1)
    assert.equal(report.funnel[0]?.sessions, 2)
    assert.equal(report.funnel[3]?.dropOff, 1)
    assert.equal(report.funnel[4]?.sessions, 1)
    assert.equal(report.sources[0]?.source, 'cold')
    assert.equal(report.sources[0]?.medium, 'email')
    assert.equal(report.sources[0]?.submits, 1)
    const details = report.formSteps.find((step) => step.step === 'details')
    const message = report.formSteps.find((step) => step.step === 'message')
    assert.equal(details?.sessions, 1)
    assert.equal(message?.dropOff, 0)
    assert.equal(report.variants.find((item) => item.variant === 'a')?.conversion, 1)
    assert.equal(report.variants.find((item) => item.variant === 'b')?.formSubmits, 0)
  })
})

describe('sanitizeFunnelEvent', () => {
  it('drops addresses and admin paths', () => {
    const session = '11111111-1111-4111-8111-111111111111'
    assert.equal(
      sanitizeFunnelEvent({
        event: 'page_view',
        session_id: session,
        path: '/admin/analytics',
      }),
      null,
    )
    const kept = sanitizeFunnelEvent({
      event: 'mailto_click',
      session_id: session,
      path: '/contact',
      label: 'info@sbmc.io',
      destination: 'mailto',
      utm_source: 'newsletter',
      utm_medium: 'email',
      utm_campaign: 'dec',
      gclid: 'TESTCLICK',
      ab_variant: 'b',
    })
    assert.equal(kept?.label, '')
    assert.equal(kept?.utm_medium, 'email')
    assert.equal(kept?.gclid, 'TESTCLICK')
    assert.equal(kept?.ab_variant, 'b')
    assert.equal(kept?.destination, 'mailto')
  })
})
