import assert from 'node:assert/strict'
import { afterEach, describe, it } from 'node:test'
import { submitWebsiteLead } from './ghl'
import { LEAD_DELIVERY_ERROR } from './lead-delivery'
import type { ContactInput } from './schemas'

const lead: ContactInput = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  phone: '8055550100',
  businessName: 'Analytical Engines',
  message: 'Please send a quote for local SEO.',
  interest: 'digital',
  pagePath: '/contact',
  pageUrl: 'https://www.sbmc.io/contact?utm_source=google',
  startedAt: Date.now() - 5_000,
  attribution: {
    utm_source: 'google',
    utm_medium: 'cpc',
    utm_campaign: 'brand',
    utm_content: '',
    utm_term: '',
    gclid: 'CLICK123',
    first_landing_page: '/?utm_source=google&gclid=CLICK123',
  },
}

const originalFetch = globalThis.fetch
const originalEnv = { ...process.env }

afterEach(() => {
  globalThis.fetch = originalFetch
  for (const key of Object.keys(process.env)) {
    if (!(key in originalEnv)) delete process.env[key]
  }
  Object.assign(process.env, originalEnv)
})

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

describe('submitWebsiteLead', () => {
  it('returns an error when CRM credentials are missing', async () => {
    delete process.env.GHL_PRIVATE_TOKEN
    delete process.env.GHL_LOCATION_ID
    delete process.env.LEAD_PROVIDER
    delete process.env.LEAD_WEBHOOK_URL

    const result = await submitWebsiteLead(lead, '/contact')
    assert.equal(result.ok, false)
    if (!result.ok) {
      assert.equal(result.error, LEAD_DELIVERY_ERROR)
      assert.match(result.error, /\(805\) 307-7600/)
    }
  })

  it('upserts the contact, writes a full note, and omits gclid from custom fields', async () => {
    process.env.GHL_PRIVATE_TOKEN = 'token'
    process.env.GHL_LOCATION_ID = 'yrvzyq2jB2me4Z23PFxP'
    const calls: Array<{ url: string; body: string }> = []

    globalThis.fetch = async (input, init) => {
      const url = String(input)
      const body = String(init?.body ?? '')
      calls.push({ url, body })
      if (url.endsWith('/contacts/upsert')) {
        return jsonResponse({ contact: { id: 'contact_1' } })
      }
      if (url.endsWith('/notes')) {
        return jsonResponse({ id: 'note_1' })
      }
      return jsonResponse({ ok: true })
    }

    const result = await submitWebsiteLead(lead, '/contact')
    assert.equal(result.ok, true)

    const upsert = calls.find((call) => call.url.endsWith('/contacts/upsert'))
    assert.ok(upsert)
    const payload = JSON.parse(upsert.body) as {
      customFields: Array<{ key: string; field_value: string }>
      tags: string[]
    }
    assert.equal(payload.customFields.some((field) => field.key === 'gclid'), false)
    assert.equal(
      payload.customFields.some(
        (field) => field.key === 'lead_page_url' && field.field_value === lead.pageUrl,
      ),
      true,
    )
    assert.equal(
      payload.customFields.some(
        (field) => field.key === 'lead_form_type' && field.field_value === 'contact',
      ),
      true,
    )
    assert.equal(payload.tags.includes('website-lead'), true)

    const note = calls.find((call) => call.url.endsWith('/notes'))
    assert.ok(note)
    const noteBody = JSON.parse(note.body) as { body: string }
    assert.match(noteBody.body, /Please send a quote for local SEO/)
    assert.match(noteBody.body, /https:\/\/www\.sbmc\.io\/contact/)
    assert.match(noteBody.body, /Form type: contact/)
    assert.match(noteBody.body, /gclid: CLICK123/)
  })

  it('retries upsert without custom fields when the first upsert fails', async () => {
    process.env.GHL_PRIVATE_TOKEN = 'token'
    process.env.GHL_LOCATION_ID = 'yrvzyq2jB2me4Z23PFxP'
    let upserts = 0

    globalThis.fetch = async (input, init) => {
      const url = String(input)
      if (url.endsWith('/contacts/upsert')) {
        upserts += 1
        const payload = JSON.parse(String(init?.body ?? '{}')) as { customFields?: unknown }
        if (upserts === 1) {
          assert.ok(payload.customFields)
          return jsonResponse({ message: 'unknown field' }, 422)
        }
        assert.equal(payload.customFields, undefined)
        return jsonResponse({ contact: { id: 'contact_2' } })
      }
      return jsonResponse({ id: 'note_2' })
    }

    const result = await submitWebsiteLead(lead, '/contact')
    assert.equal(result.ok, true)
    assert.equal(upserts, 2)
  })
})
