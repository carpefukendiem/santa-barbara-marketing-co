'use client'

import { usePathname } from 'next/navigation'
import { AnalyticsScripts } from '@/components/seo/AnalyticsScripts'
import { HotjarScript } from '@/components/analytics/HotjarScript'
import { SiteTracker } from '@/components/analytics/SiteTracker'

/** GTM, Hotjar, and first-party tracking. Omitted on the private dashboard. */
export function PublicTags() {
  const pathname = usePathname()
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return null
  return (
    <>
      <AnalyticsScripts />
      <HotjarScript />
      <SiteTracker />
    </>
  )
}
