import { businessId } from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'
import { aiAutoRepairShops } from './ai-auto-repair-shops'
import { aiDentalMedSpa } from './ai-dental-med-spa'
import { aiLawFirmIntake } from './ai-law-firm-intake'
import { aiReceptionistHomeServices } from './ai-receptionist-home-services'
import { aiReceptionistVsAnswering } from './ai-receptionist-vs-answering'
import type { AiWave2PageContent } from './types'
import { venturaAiAutomation } from './ventura-ai-automation'

export type { AiWave2PageContent } from './types'

export const AI_WAVE2_PAGES = [
  aiReceptionistHomeServices,
  aiDentalMedSpa,
  aiLawFirmIntake,
  aiAutoRepairShops,
  venturaAiAutomation,
  aiReceptionistVsAnswering,
] as const satisfies readonly AiWave2PageContent[]

export const AI_WAVE2_PATHS = AI_WAVE2_PAGES.map((page) => page.path)

export const AI_WAVE2_INDEXABLE_PAGES = AI_WAVE2_PAGES.filter(
  (page) => page.noIndex === false,
)

export const AI_WAVE2_INDEXABLE_PATHS = AI_WAVE2_INDEXABLE_PAGES.map(
  (page) => page.path,
)

export const relatedWave2Links = AI_WAVE2_INDEXABLE_PAGES.map((page) => ({
  href: page.path,
  label: page.relatedLabel,
}))

export function getAiWave2Page(path: string): AiWave2PageContent | undefined {
  return AI_WAVE2_PAGES.find((page) => page.path === path)
}

export function aiWave2ServiceSchema(page: AiWave2PageContent) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service' as const,
    name: page.serviceName,
    serviceType: page.serviceType,
    description: page.description,
    url: absoluteUrl(page.path),
    provider: { '@id': businessId() },
    areaServed: {
      '@type': 'AdministrativeArea',
      name:
        page.path === '/ventura-ai-automation'
          ? 'Ventura, CA'
          : 'Santa Barbara County, CA',
    },
  }
}

export {
  aiAutoRepairShops,
  aiDentalMedSpa,
  aiLawFirmIntake,
  aiReceptionistHomeServices,
  aiReceptionistVsAnswering,
  venturaAiAutomation,
}
