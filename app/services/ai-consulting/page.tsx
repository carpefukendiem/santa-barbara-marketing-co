import { AiConsultingPage } from '@/components/ai-wave1/AiConsultingPage'
import { AI_WAVE1_PATHS, aiConsultingMeta } from '@/data/aiWave1Pages'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: aiConsultingMeta.title,
  description: aiConsultingMeta.description,
  path: AI_WAVE1_PATHS.consulting,
})

export default function AiConsultingRoute() {
  return <AiConsultingPage />
}
