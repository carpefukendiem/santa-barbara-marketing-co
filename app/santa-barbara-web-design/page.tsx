import { WebDesignFlagshipPage } from '@/components/web-design-flagship/WebDesignFlagshipPage'
import { WEB_DESIGN_PATH, webDesignMeta } from '@/data/webDesignFlagship'
import { buildMetadata, languageAlternates } from '@/lib/seo'

export const metadata = buildMetadata({
  title: webDesignMeta.title,
  description: webDesignMeta.description,
  path: WEB_DESIGN_PATH,
  languages: languageAlternates(
    WEB_DESIGN_PATH,
    '/es/diseno-web-santa-barbara',
  ),
})

export default function SantaBarbaraWebDesignRoute() {
  return <WebDesignFlagshipPage />
}
