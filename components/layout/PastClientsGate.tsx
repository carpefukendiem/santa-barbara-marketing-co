'use client'

import { usePathname } from 'next/navigation'
import { PastClientsStrip } from '@/components/sections/PastClientsStrip'

export function PastClientsGate() {
  const pathname = usePathname()
  if (pathname === '/local-ai-search-statistics') return null
  return <PastClientsStrip />
}
