import assert from 'node:assert/strict'
import { afterEach, describe, it } from 'node:test'
import {
  DEMO_CLAIM_TAG,
  LAUNCH_DETAILS_TAG,
  isLaunchDetailsSubmission,
  parsePackedLaunchDetails,
  submitDemoLead,
  demoLeadSchema,
} from './demo-leads'
import { LEAD_DELIVERY_ERROR } from './lead-delivery'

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

describe('demo lead helpers', () => {
  it('detects launch details from the live packed payload', () => {
    const parsed = demoLeadSchema.parse({
      name: 'Ocean Nails',
      phone: '8055550100',
      note: [
        'Post-Payment Launch Details ($99/mo Demo Site)',
        'Domain: oceannails.com, registered at GoDaddy',
        'Tweaks before launch: Update the hours',
        'Contact email: owner@oceannails.com',
      ].join('\n'),
      business_slug: 'launch-details-ocean-nails',
      business_name: 'Ocean Nails',
    })
    assert.equal(isLaunchDetailsSubmission(parsed), true)
    assert.deepEqual(parsePackedLaunchDetails(parsed.note), {
      domain: 'oceannails.com, registered at GoDaddy',
      tweaks: 'Update the hours',
      email: 'owner@oceannails.com',
    })
  })
})

describe('submitDemoLead', () => {
  it('returns an error when CRM credentials are missing', async () => {
    delete process.env.GHL_PRIVATE_TOKEN
    delete process.env.GHL_LOCATION_ID
    const lead = demoLeadSchema.parse({
      name: 'Pat Owner',
      phone: '8055550100',
      business_slug: 'ocean-nails',
      business_name: 'Ocean Nails',
    })
    const result = await submitDemoLead(lead)
    assert.equal(result.ok, false)
    if (!result.ok) assert.equal(result.error, LEAD_DELIVERY_ERROR)
  })

  it('tags demo claims and writes the full note', async () => {
    process.env.GHL_PRIVATE_TOKEN = 'token'
    process.env.GHL_LOCATION_ID = 'yrvzyq2jB2me4Z23PFxP'
    const calls: Array<{ url: string; body: string }> = []
    globalThis.fetch = async (input, init) => {
      calls.push({ url: String(input), body: String(init?.body ?? '') })
      if (String(input).endsWith('/contacts/upsert')) {
        return jsonResponse({ contact: { id: 'demo_1' } })
      }
      return jsonResponse({ id: 'note_1' })
    }

    const lead = demoLeadSchema.parse({
      name: 'Pat Owner',
      phone: '8055550100',
      email: 'pat@example.com',
      best_time: 'Morning',
      note: 'Please keep the teal header.',
      business_slug: 'ocean-nails',
      business_name: 'Ocean Nails',
      demo_url: 'https://www.sbmc.io/demos/ocean-nails',
      page_url: 'https://www.sbmc.io/demos/claim?slug=ocean-nails',
      form_type: 'demo-claim',
    })
    const result = await submitDemoLead(lead)
    assert.equal(result.ok, true)

    const upsert = JSON.parse(calls[0]?.body ?? '{}') as {
      tags: string[]
      customFields: Array<{ key: string; field_value: string }>
    }
    assert.deepEqual(upsert.tags, [DEMO_CLAIM_TAG])
    assert.equal(
      upsert.customFields.some(
        (field) => field.key === 'lead_best_time' && field.field_value === 'Morning',
      ),
      true,
    )
    const note = JSON.parse(calls[1]?.body ?? '{}') as { body: string }
    assert.match(note.body, /Please keep the teal header/)
    assert.match(note.body, /pat@example.com/)
  })

  it('tags launch details and maps domain and tweaks', async () => {
    process.env.GHL_PRIVATE_TOKEN = 'token'
    process.env.GHL_LOCATION_ID = 'yrvzyq2jB2me4Z23PFxP'
    const calls: Array<{ url: string; body: string }> = []
    globalThis.fetch = async (input, init) => {
      calls.push({ url: String(input), body: String(init?.body ?? '') })
      if (String(input).endsWith('/contacts/upsert')) {
        return jsonResponse({ contact: { id: 'launch_1' } })
      }
      return jsonResponse({ id: 'note_1' })
    }

    const lead = demoLeadSchema.parse({
      name: 'Ocean Nails',
      phone: '8055550100',
      email: 'owner@oceannails.com',
      note: 'Domain and tweaks attached.',
      business_slug: 'launch-details-ocean-nails',
      business_name: 'Ocean Nails',
      form_type: 'launch-details',
      domain: 'oceannails.com',
      tweaks: 'Swap the hero photo',
      page_url: 'https://www.sbmc.io/demos/claim/welcome',
    })
    const result = await submitDemoLead(lead)
    assert.equal(result.ok, true)
    const upsert = JSON.parse(calls[0]?.body ?? '{}') as {
      tags: string[]
      customFields: Array<{ key: string; field_value: string }>
    }
    assert.deepEqual(upsert.tags, [LAUNCH_DETAILS_TAG])
    assert.equal(
      upsert.customFields.some(
        (field) => field.key === 'launch_domain' && field.field_value === 'oceannails.com',
      ),
      true,
    )
    assert.equal(
      upsert.customFields.some(
        (field) => field.key === 'launch_tweaks' && field.field_value === 'Swap the hero photo',
      ),
      true,
    )
  })
})
