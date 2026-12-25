import { Button } from '@/components/ui/Button'
import { standardPrimaryCta, standardSecondaryCta } from '@/data/navigation'

export function DualCta({
  className,
  tone = 'light',
  primaryLabel,
  secondaryLabel,
}: {
  className?: string
  tone?: 'light' | 'dark'
  primaryLabel?: string
  secondaryLabel?: string
}) {
  return (
    <div className={className ?? 'flex flex-col items-start gap-4 sm:flex-row sm:items-center'}>
      <Button href={standardPrimaryCta.href}>
        {primaryLabel ?? standardPrimaryCta.label}
      </Button>
      <Button
        variant="ghost"
        tone={tone === 'dark' ? 'dark' : 'light'}
        href={standardSecondaryCta.href}
      >
        {secondaryLabel ?? standardSecondaryCta.label}
      </Button>
    </div>
  )
}
