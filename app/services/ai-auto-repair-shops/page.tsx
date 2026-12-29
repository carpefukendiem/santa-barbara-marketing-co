import { AiWave2Scaffold } from '@/components/ai-wave2/AiWave2Scaffold'
import { aiAutoRepairShops } from '@/content/ai-wave2'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: aiAutoRepairShops.title,
  description: aiAutoRepairShops.description,
  path: aiAutoRepairShops.path,
})

export default function AiAutoRepairShopsRoute() {
  return <AiWave2Scaffold page={aiAutoRepairShops} />
}
