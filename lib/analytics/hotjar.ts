const HOTJAR_ID_PATTERN = /^\d{5,12}$/

/** Public Hotjar site id. Empty or invalid values load nothing. Never invent an id. */
export function hotjarSiteId(): string | null {
  const id = process.env.NEXT_PUBLIC_HOTJAR_ID?.trim() ?? ''
  if (!HOTJAR_ID_PATTERN.test(id)) return null
  return id
}

export function hotjarBootstrapScript(siteId: string): string {
  if (!HOTJAR_ID_PATTERN.test(siteId)) {
    throw new Error('Invalid Hotjar site id')
  }
  return `(function(h,o,t,j,a,r){h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};h._hjSettings={hjid:${siteId},hjsv:6};a=o.getElementsByTagName('head')[0];r=o.createElement('script');r.async=1;r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;a.appendChild(r);})(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');`
}
