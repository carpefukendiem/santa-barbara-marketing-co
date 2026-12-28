import { AiWorkflowPage } from '@/components/ai-wave1/AiWorkflowPage'
import { AI_WAVE1_PATHS, aiWorkflowMeta } from '@/data/aiWave1Pages'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: aiWorkflowMeta.title,
  description: aiWorkflowMeta.description,
  path: AI_WAVE1_PATHS.workflow,
})

export default function AiWorkflowRoute() {
  return <AiWorkflowPage />
}
