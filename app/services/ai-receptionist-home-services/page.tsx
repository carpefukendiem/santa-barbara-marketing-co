import { AiWave2Scaffold } from '@/components/ai-wave2/AiWave2Scaffold'
import { aiReceptionistHomeServices } from '@/content/ai-wave2'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: aiReceptionistHomeServices.title,
  description: aiReceptionistHomeServices.description,
  path: aiReceptionistHomeServices.path,
})

export default function AiReceptionistHomeServicesRoute() {
  return <AiWave2Scaffold page={aiReceptionistHomeServices} />
}
