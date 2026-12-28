import { AiAutomationPage } from '@/components/ai-wave1/AiAutomationPage'
import { AI_WAVE1_PATHS, aiAutomationMeta } from '@/data/aiWave1Pages'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: aiAutomationMeta.title,
  description: aiAutomationMeta.description,
  path: AI_WAVE1_PATHS.automation,
})

export default function AiAutomationRoute() {
  return <AiAutomationPage />
}
