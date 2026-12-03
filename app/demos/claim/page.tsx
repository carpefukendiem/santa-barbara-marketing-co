import type { Metadata } from 'next'
import { DemoClaimForm } from '@/components/demos/DemoClaimForm'

export const metadata: Metadata = {
  title: { absolute: 'Make this site yours' },
  robots: { index: false, follow: false },
}

type PageProps = {
  searchParams: Promise<{ slug?: string; name?: string }>
}

export default async function DemoClaimPage({ searchParams }: PageProps) {
  const params = await searchParams
  const businessSlug = (params.slug ?? '').trim()
  const businessName = (params.name ?? '').trim()
  const ready = businessSlug.length > 0 && businessName.length > 0

  return (
    <main className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-lg px-5 py-16 sm:px-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-stone">
          Santa Barbara Marketing Co.
        </p>
        <h1 className="mt-3 font-display text-3xl font-medium tracking-tight text-navy">
          Make this site yours
        </h1>
        <p className="mt-4 text-base leading-relaxed text-stone">
          {ready
            ? `Tell us how to reach you about ${businessName}.`
            : 'This link is missing the business. Go back to the preview and use Make it mine again.'}
        </p>
        {ready ? (
          <div className="mt-8">
            <DemoClaimForm businessSlug={businessSlug} businessName={businessName} />
          </div>
        ) : null}
      </div>
    </main>
  )
}
