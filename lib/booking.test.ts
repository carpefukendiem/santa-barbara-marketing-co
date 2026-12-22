import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { booking } from './booking'

describe('booking calendar', () => {
  it('embeds the active SBMC Discovery Call calendar', () => {
    assert.equal(booking.origin, 'https://link.sbmc.io')
    assert.equal(booking.calendarId, 'uWQ1f6dLxRJidjeDn7Cx')
    assert.equal(
      booking.embedSrc,
      'https://link.sbmc.io/widget/booking/uWQ1f6dLxRJidjeDn7Cx',
    )
    assert.equal(booking.scriptSrc, 'https://link.sbmc.io/js/form_embed.js')
    assert.equal(booking.embedSrc.includes('rankingsb.com'), false)
    assert.equal(booking.calendarId.includes('Zzp5TRRTwptdDEdra1wZ'), false)
  })
})
