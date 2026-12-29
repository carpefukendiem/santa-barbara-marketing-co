export function PhotoCredit({
  photographer,
  licenseLabel,
  licenseHref,
  sourceHref,
  tone = 'light',
}: {
  photographer: string
  licenseLabel: string
  licenseHref: string
  sourceHref: string
  tone?: 'light' | 'dark'
}) {
  const linkClass =
    tone === 'dark'
      ? 'inline-flex min-h-[44px] min-w-[44px] items-center text-cream underline underline-offset-4'
      : 'inline-flex min-h-[44px] min-w-[44px] items-center text-navy underline underline-offset-4'

  return (
    <p
      className={
        tone === 'dark'
          ? 'mt-2 text-[14px] leading-snug text-cream'
          : 'mt-2 text-[14px] leading-snug text-stone'
      }
    >
      Photo: {photographer},{' '}
      <a href={licenseHref} className={linkClass}>
        {licenseLabel}
      </a>
      , via{' '}
      <a href={sourceHref} className={linkClass}>
        Wikimedia Commons
      </a>
    </p>
  )
}
