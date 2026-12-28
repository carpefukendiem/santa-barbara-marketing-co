import { AiWave2Scaffold } from '@/components/ai-wave2/AiWave2Scaffold'
import { aiReceptionistVsAnswering } from '@/content/ai-wave2'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: aiReceptionistVsAnswering.title,
  description: aiReceptionistVsAnswering.description,
  path: aiReceptionistVsAnswering.path,
  noIndex: true,
  robotsFollow: true,
})

export default function AiReceptionistVsAnsweringRoute() {
  return <AiWave2Scaffold page={aiReceptionistVsAnswering} />
}
