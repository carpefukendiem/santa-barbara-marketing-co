import { AiWave2Scaffold } from '@/components/ai-wave2/AiWave2Scaffold'
import { aiDentalMedSpa } from '@/content/ai-wave2'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: aiDentalMedSpa.title,
  description: aiDentalMedSpa.description,
  path: aiDentalMedSpa.path,
})

export default function AiDentalMedSpaRoute() {
  return <AiWave2Scaffold page={aiDentalMedSpa} />
}
