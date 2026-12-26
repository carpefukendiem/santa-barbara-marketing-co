import { GoogleAdsFlagshipPage } from '@/components/google-ads-flagship/GoogleAdsFlagshipPage'
import { GOOGLE_ADS_PATH, googleAdsMeta } from '@/data/googleAdsFlagship'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: googleAdsMeta.title,
  description: googleAdsMeta.description,
  path: GOOGLE_ADS_PATH,
})

export default function SantaBarbaraGoogleAdsRoute() {
  return <GoogleAdsFlagshipPage />
}
