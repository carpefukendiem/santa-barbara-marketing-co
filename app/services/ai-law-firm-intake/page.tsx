import { AiWave2Scaffold } from '@/components/ai-wave2/AiWave2Scaffold'
import { aiLawFirmIntake } from '@/content/ai-wave2'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: aiLawFirmIntake.title,
  description: aiLawFirmIntake.description,
  path: aiLawFirmIntake.path,
})

export default function AiLawFirmIntakeRoute() {
  return <AiWave2Scaffold page={aiLawFirmIntake} />
}
