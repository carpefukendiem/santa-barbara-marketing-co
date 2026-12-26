import { LocalSeoFlagshipPage } from '@/components/local-seo/LocalSeoFlagshipPage'
import { LOCAL_SEO_PATH, localSeoMeta } from '@/data/localSeoFlagship'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: localSeoMeta.title,
  description: localSeoMeta.description,
  path: LOCAL_SEO_PATH,
})

export default function LocalSeoRoute() {
  return <LocalSeoFlagshipPage />
}
