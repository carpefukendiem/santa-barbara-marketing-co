import { AiWave2Scaffold } from '@/components/ai-wave2/AiWave2Scaffold'
import { aiReceptionistVsAnsweringService } from '@/content/ai-receptionist-vs-answering-service'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: aiReceptionistVsAnsweringService.title,
  description: aiReceptionistVsAnsweringService.description,
  path: aiReceptionistVsAnsweringService.path,
})

export default function AiReceptionistVsAnsweringServiceRoute() {
  return <AiWave2Scaffold page={aiReceptionistVsAnsweringService} />
}
