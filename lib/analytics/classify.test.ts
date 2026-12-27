import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { classifyClick } from './classify'

const base = {
  currentHost: 'www.sbmc.io',
  bookingHosts: ['link.rankingsb.com'],
  inNav: false,
  isCta: false,
  text: '',
  href: '',
  buttonType: 'button',
}

describe('classifyClick', () => {
  it('records phone, email, and booking ahead of other labels', () => {
    assert.equal(
      classifyClick({ ...base, tag: 'a', href: 'tel:+18053077600', text: 'Call' })?.event,
      'tel_click',
    )
    assert.equal(
      classifyClick({ ...base, tag: 'a', href: 'mailto:info@sbmc.io', text: 'Email' })?.destination,
      'mailto',
    )
    assert.equal(
      classifyClick({
        ...base,
        tag: 'a',
        href: 'https://link.rankingsb.com/widget/bookings/discovery-call-8649',
        text: 'Book',
      })?.event,
      'booking_click',
    )
  })

  it('separates checkout, pricing, outbound, nav, and cta', () => {
    assert.equal(
      classifyClick({ ...base, tag: 'a', href: '/get-started#pricing', text: 'Start', isCta: true })
        ?.event,
      'checkout_click',
    )
    assert.equal(
      classifyClick({ ...base, tag: 'a', href: '/pricing', text: 'Pricing', inNav: true })?.event,
      'pricing_click',
    )
    assert.equal(
      classifyClick({ ...base, tag: 'a', href: 'https://example.com/go?q=1', text: 'Out' })
        ?.destination,
      'example.com',
    )
    assert.equal(
      classifyClick({ ...base, tag: 'a', href: '/services', text: 'Services', inNav: true })?.event,
      'nav_click',
    )
    assert.equal(
      classifyClick({ ...base, tag: 'button', href: '', text: 'Open menu' })?.event,
      'cta_click',
    )
  })

  it('classifies flagship booking, pricing, and checkout CTAs', () => {
    assert.equal(
      classifyClick({
        ...base,
        tag: 'a',
        href: '/book-a-call',
        text: 'Book a 20-Minute Call',
        isCta: true,
      })?.event,
      'booking_click',
    )
    assert.equal(
      classifyClick({
        ...base,
        tag: 'a',
        href: '/pricing',
        text: 'See pricing',
        isCta: true,
      })?.event,
      'pricing_click',
    )
    assert.equal(
      classifyClick({
        ...base,
        tag: 'a',
        href: '/get-started',
        text: 'Get started',
        isCta: true,
      })?.event,
      'checkout_click',
    )
    assert.equal(
      classifyClick({
        ...base,
        tag: 'button',
        href: '',
        text: 'Start the Local Lead Plan, $297 today',
      })?.event,
      'checkout_click',
    )
  })

  it('ignores submit buttons and ordinary content links', () => {
    assert.equal(
      classifyClick({ ...base, tag: 'button', buttonType: 'submit', text: 'Send message' }),
      null,
    )
    assert.equal(
      classifyClick({ ...base, tag: 'a', href: '/resources/some-guide', text: 'Read the guide' }),
      null,
    )
  })
})
