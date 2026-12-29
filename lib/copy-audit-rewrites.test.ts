import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'

const ROOT = process.cwd()

const VISIT =
  'No walk-ins. Meetings are remote or on-site at your business. Our office is at 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.'

function read(relative: string): string {
  return readFileSync(join(ROOT, relative), 'utf8')
}

describe('copy audit rewrites', () => {
  it('uses a 20-minute booking call outside pricing', () => {
    const booking = read('app/book-a-call/page.tsx')
    assert.match(
      booking,
      /Book a free 20-minute call with a local marketing team\. No pitch deck\./,
    )
    assert.match(
      booking,
      /Twenty minutes\. We look at your visibility before we talk and bring a short list of what we would do first\./,
    )
    assert.equal(booking.includes('30-minute'), false)
    assert.equal(booking.includes('Thirty minutes'), false)

    const faqs = read('data/faqs.ts')
    assert.equal(faqs.includes('thirty minutes'), false)
    assert.equal(faqs.includes('Thirty minutes'), false)
    assert.match(faqs, /twenty minutes/)
    assert.match(faqs, /Twenty minutes/)
  })

  it('uses the exact visit sentence on service-area and about pages', () => {
    for (const relative of [
      'app/service-areas/page.tsx',
      'app/about/page.tsx',
      'app/about/ruben-ruiz/page.tsx',
    ]) {
      assert.equal(read(relative).includes(VISIT), true, relative)
    }

    const serviceAreas = read('app/service-areas/page.tsx')
    assert.match(serviceAreas, /FAQAccordion/)
    assert.match(serviceAreas, /faqPageSchema\(faqs\)/)
  })

  it('states the citation campaign scope as 40+ directories', () => {
    for (const relative of [
      'data/a-la-carte-services.ts',
      'components/a-la-carte/CitationGraphics.tsx',
      'components/a-la-carte/LocalCitationCampaignPage.tsx',
    ]) {
      const text = read(relative)
      assert.equal(text.includes('25 to 40'), false, relative)
      assert.match(text, /40\+/)
    }
    assert.match(read('data/localSeoFlagship.ts'), /40\+ directories/)
  })

  it('keeps Fred ranks and the quoted review, and adds matching FAQ schema', () => {
    const page = read('app/work/freds-upholstery/page.tsx')
    const data = read('data/fredsUpholsteryCaseStudy.ts')
    assert.match(page, /faqPageSchema\(fredsFaqs\)/)
    assert.match(page, /What does the boat upholstery rank grid show\?/)
    assert.match(page, /How were these Google Maps ranks measured\?/)
    assert.equal(page.includes('About this graphic'), false)
    assert.equal(page.includes('How we measured'), false)
    assert.match(
      data,
      /How Fred's Upholstery ranks #1 on Google Maps for boat upholstery in Santa Barbara\. See the rank grid, the real numbers, and what runs behind it\./,
    )
    assert.match(data, /12 of 14 Santa Barbara points ranked #1/)
  })

  it('keeps the AI receptionist cost image alt free of the Voice AI price', () => {
    const images = read('data/images.ts')
    assert.equal(images.includes('SBMC Voice AI at $99/mo'), false)
    assert.match(images, /human answered answering service and a dedicated front desk/)
    assert.equal(images.includes('$300 to $800'), false)
    assert.equal(images.includes('$3,500'), false)
  })

  it('keeps pricing and the answering-service comparison on their current copy', () => {
    assert.match(read('components/pricing/PricingPage.tsx'), /\$99\/mo/)
    assert.match(
      read('app/resources/ai-receptionist-vs-answering-service/page.tsx'),
      /\$99\/mo/,
    )
  })
})
