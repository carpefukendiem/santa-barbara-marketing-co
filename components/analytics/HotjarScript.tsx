import Script from 'next/script'
import { hotjarBootstrapScript, hotjarSiteId } from '@/lib/analytics/hotjar'

/** Hotjar loads only when NEXT_PUBLIC_HOTJAR_ID is a numeric site id. */
export function HotjarScript() {
  const siteId = hotjarSiteId()
  if (!siteId) return null
  return (
    <Script id="hotjar" strategy="lazyOnload">
      {hotjarBootstrapScript(siteId)}
    </Script>
  )
}
