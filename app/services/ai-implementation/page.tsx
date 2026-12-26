import { AiImplementationFlagshipPage } from '@/components/ai-implementation-flagship/AiImplementationFlagshipPage'
import {
  AI_IMPLEMENTATION_PATH,
  aiImplementationMeta,
} from '@/data/aiImplementationFlagship'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: aiImplementationMeta.title,
  description: aiImplementationMeta.description,
  path: AI_IMPLEMENTATION_PATH,
})

export default function AiImplementationRoute() {
  return <AiImplementationFlagshipPage />
}
