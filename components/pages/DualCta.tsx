import { Button } from '@/components/ui/Button'

export function DualCta({
  className,
  tone = 'light',
}: {
  className?: string
  tone?: 'light' | 'dark'
}) {
  return (
    <div className={className ?? 'flex flex-col items-start gap-4 sm:flex-row sm:items-center'}>
      <Button href="/get-started">Get started</Button>
      <Button
        variant="ghost"
        tone={tone === 'dark' ? 'dark' : 'light'}
        href="/book-a-call"
      >
        Schedule a call
      </Button>
    </div>
  )
}
