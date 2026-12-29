import { AiStatsPage } from '@/components/ai-stats/AiStatsPage'
import { AI_STATS_META, AI_STATS_PATH } from '@/content/ai-stats/data'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: AI_STATS_META.titleBase,
  description: AI_STATS_META.description,
  path: AI_STATS_PATH,
})

export default function LocalAiSearchStatisticsRoute() {
  return <AiStatsPage />
}
