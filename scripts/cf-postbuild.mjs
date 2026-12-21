// Writes a Workers Static Assets _headers file so files served directly from
// public/ get the same headers next.config.ts gives them on Vercel.
import { writeFileSync } from 'node:fs'

const common = [
  '  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload',
  '  X-Content-Type-Options: nosniff',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '  X-Frame-Options: DENY',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(self "https://link.rankingsb.com")',
]
const out = ['/*', ...common, '', '/demos-static/*', '  X-Robots-Tag: noindex, nofollow', '', '/demo-previews/*', '  ! Cache-Control', '  Cache-Control: public, max-age=86400', '  X-Robots-Tag: noindex, nofollow', ''].join('\n')
writeFileSync('.open-next/assets/_headers', out)
console.log('wrote .open-next/assets/_headers')
