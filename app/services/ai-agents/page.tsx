import { AiAgentsPage } from '@/components/ai-wave1/AiAgentsPage'
import { AI_WAVE1_PATHS, aiAgentsMeta } from '@/data/aiWave1Pages'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: aiAgentsMeta.title,
  description: aiAgentsMeta.description,
  path: AI_WAVE1_PATHS.agents,
})

export default function AiAgentsRoute() {
  return <AiAgentsPage />
}
