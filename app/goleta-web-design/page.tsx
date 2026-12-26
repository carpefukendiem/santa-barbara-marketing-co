import { GoletaWebDesignFlagshipPage } from '@/components/goleta-web-design-flagship/GoletaWebDesignFlagshipPage'
import {
  GOLETA_WEB_DESIGN_PATH,
  goletaWebDesignMeta,
} from '@/data/goletaWebDesignFlagship'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: goletaWebDesignMeta.title,
  description: goletaWebDesignMeta.description,
  path: GOLETA_WEB_DESIGN_PATH,
})

export default function GoletaWebDesignRoute() {
  return <GoletaWebDesignFlagshipPage />
}
