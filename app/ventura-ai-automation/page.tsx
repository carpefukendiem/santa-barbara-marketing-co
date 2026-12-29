import { AiWave2Scaffold } from '@/components/ai-wave2/AiWave2Scaffold'
import { venturaAiAutomation } from '@/content/ai-wave2'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: venturaAiAutomation.title,
  description: venturaAiAutomation.description,
  path: venturaAiAutomation.path,
})

export default function VenturaAiAutomationRoute() {
  return <AiWave2Scaffold page={venturaAiAutomation} />
}
