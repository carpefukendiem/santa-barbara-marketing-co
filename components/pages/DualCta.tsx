import { Button } from '@/components/ui/Button'
import { standardPrimaryCta, standardSecondaryCta } from '@/data/navigation'

export function DualCta({
  className,
  tone = 'light',
}: {
  className?: string
  tone?: 'light' | 'dark'
}) {
  return (
    <div className={className ?? 'flex flex-col items-start gap-4 sm:flex-row sm:items-center'}>
      <Button href={standardPrimaryCta.href}>{standardPrimaryCta.label}</Button>
      <Button
        variant="ghost"
        tone={tone === 'dark' ? 'dark' : 'light'}
        href={standardSecondaryCta.href}
      >
        {standardSecondaryCta.label}
      </Button>
    </div>
  )
}
