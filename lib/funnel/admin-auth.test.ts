import assert from 'node:assert/strict'
import { afterEach, describe, it } from 'node:test'
import {
  passwordsMatch,
  signAnalyticsAdminCookie,
  verifyAnalyticsAdminCookie,
} from './admin-auth'

const ORIGINAL = process.env.ANALYTICS_DASHBOARD_PASSWORD

afterEach(() => {
  if (ORIGINAL === undefined) delete process.env.ANALYTICS_DASHBOARD_PASSWORD
  else process.env.ANALYTICS_DASHBOARD_PASSWORD = ORIGINAL
})

describe('analytics admin cookie', () => {
  it('accepts a signed cookie and rejects a tampered one', async () => {
    process.env.ANALYTICS_DASHBOARD_PASSWORD = 'test-password'
    const cookie = await signAnalyticsAdminCookie(1_000)
    assert.equal(await verifyAnalyticsAdminCookie(cookie, 1_000), true)
    assert.equal(await verifyAnalyticsAdminCookie(`${cookie}x`, 1_000), false)
    assert.equal(await verifyAnalyticsAdminCookie(cookie, 1_000 + 13 * 60 * 60 * 1000), false)
  })

  it('compares passwords without accepting a mismatch', async () => {
    assert.equal(await passwordsMatch('same', 'same'), true)
    assert.equal(await passwordsMatch('same', 'other'), false)
  })
})
