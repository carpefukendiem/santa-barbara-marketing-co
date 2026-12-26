import { StrategyFlagshipPage } from '@/components/strategy-flagship/StrategyFlagshipPage'
import { STRATEGY_PATH, strategyMeta } from '@/data/strategyFlagship'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: strategyMeta.title,
  description: strategyMeta.description,
  path: STRATEGY_PATH,
})

export default function StrategyRoute() {
  return <StrategyFlagshipPage />
}
