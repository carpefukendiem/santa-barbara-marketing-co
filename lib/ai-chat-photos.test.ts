import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'

const ROOT = process.cwd()

function read(relative: string) {
  return readFileSync(join(ROOT, relative), 'utf8')
}

describe('ai chat photo page', () => {
  const page = read('app/services/ai-chat/page.tsx')
  const photos = read('components/ai-chat/AiChatPhotos.tsx')
  const images = read('data/images.ts')

  it('uses the site-audit photos and the slot alt text', () => {
    assert.match(images, /\/images\/site-audit\/ai-chat\/hero\.webp/)
    assert.match(
      images,
      /A shop owner in a sage apron working on a laptop at a wooden flower-shop counter, warm daylight\./,
    )
    assert.match(photos, /\/images\/site-audit\/ai-chat\/body-1\.webp/)
    assert.match(photos, /\/images\/site-audit\/ai-chat\/body-2\.webp/)
    assert.match(photos, /\/images\/site-audit\/ai-chat\/body-3\.webp/)
    assert.match(
      photos,
      /A salon owner behind a pale counter talking with a customer, product shelves and dried flowers behind them\./,
    )
    assert.match(
      photos,
      /A shop owner in glasses leaning on a glass counter and holding a phone, shelves of bottles behind him\./,
    )
    assert.match(
      photos,
      /A smiling shop host in an orange apron holding a tablet behind a wooden counter\./,
    )
  })

  it('keeps priority on the hero and lazy-loads the body photos', () => {
    assert.match(photos, /priority/)
    assert.match(photos, /loading="lazy"/)
    assert.match(photos, /sizes=/)
    assert.match(photos, /aspect-\[16\/10\]/)
    assert.match(photos, /object-\[38%_50%\]/)
    assert.equal(photos.includes('aspect-[4/5]'), false)
    assert.equal(page.includes('hero-ai-chat.webp'), false)
    assert.equal(photos.includes('hero-ai-chat.webp'), false)
  })

  it('keeps prices, sticker labels, and illustrative captions off the page', () => {
    const source = `${page}\n${photos}`
    assert.equal(/\$\d/.test(source), false)
    assert.equal(/illustrative/i.test(source), false)
    assert.equal(/proof board/i.test(source), false)
  })
})
