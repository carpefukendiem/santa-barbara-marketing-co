'use client'

import { Suspense } from 'react'
import { usePathname } from 'next/navigation'
import { AnalyticsScripts } from '@/components/seo/AnalyticsScripts'
import { AttributionCapture } from '@/components/analytics/AttributionCapture'
import { HotjarScript } from '@/components/analytics/HotjarScript'
import { SiteTracker } from '@/components/analytics/SiteTracker'

/** GTM, Hotjar, attribution, and first-party tracking. Omitted on the private dashboard. */
export function PublicTags() {
  const pathname = usePathname()
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return null
  return (
    <>
      <AnalyticsScripts />
      <HotjarScript />
      <Suspense fallback={null}>
        <AttributionCapture />
      </Suspense>
      <SiteTracker />
    </>
  )
}
