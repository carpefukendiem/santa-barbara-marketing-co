import { SantaBarbaraAiPage } from '@/components/ai-wave1/SantaBarbaraAiPage'
import { AI_WAVE1_PATHS, santaBarbaraAiMeta } from '@/data/aiWave1Pages'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: santaBarbaraAiMeta.title,
  description: santaBarbaraAiMeta.description,
  path: AI_WAVE1_PATHS.santaBarbara,
})

export default function SantaBarbaraAiAutomationRoute() {
  return <SantaBarbaraAiPage />
}
