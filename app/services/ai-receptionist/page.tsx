import { AiReceptionistPage } from '@/components/ai-wave1/AiReceptionistPage'
import { AI_WAVE1_PATHS, aiReceptionistMeta } from '@/data/aiWave1Pages'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: aiReceptionistMeta.title,
  description: aiReceptionistMeta.description,
  path: AI_WAVE1_PATHS.receptionist,
})

export default function AiReceptionistRoute() {
  return <AiReceptionistPage />
}
