import { Button } from '@/components/ui/Button'
import { standardPrimaryCta, standardSecondaryCta } from '@/data/navigation'

export function DualCta({
  className,
  tone = 'light',
  primaryLabel,
  secondaryLabel,
  primaryHref,
  secondaryHref,
  showSecondary = true,
}: {
  className?: string
  tone?: 'light' | 'dark'
  primaryLabel?: string
  secondaryLabel?: string
  primaryHref?: string
  secondaryHref?: string
  showSecondary?: boolean
}) {
  return (
    <div className={className ?? 'flex flex-col items-start gap-4 sm:flex-row sm:items-center'}>
      <Button href={primaryHref ?? standardPrimaryCta.href}>
        {primaryLabel ?? standardPrimaryCta.label}
      </Button>
      {showSecondary ? (
        <Button
          variant="ghost"
          tone={tone === 'dark' ? 'dark' : 'light'}
          href={secondaryHref ?? standardSecondaryCta.href}
        >
          {secondaryLabel ?? standardSecondaryCta.label}
        </Button>
      ) : null}
    </div>
  )
}
