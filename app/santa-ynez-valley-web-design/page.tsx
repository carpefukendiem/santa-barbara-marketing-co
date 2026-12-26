import { SyvWebDesignFlagshipPage } from '@/components/syv-web-design-flagship/SyvWebDesignFlagshipPage'
import {
  SYV_WEB_DESIGN_PATH,
  syvWebDesignMeta,
} from '@/data/syvWebDesignFlagship'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: syvWebDesignMeta.title,
  description: syvWebDesignMeta.description,
  path: SYV_WEB_DESIGN_PATH,
})

export default function SantaYnezValleyWebDesignRoute() {
  return <SyvWebDesignFlagshipPage />
}
