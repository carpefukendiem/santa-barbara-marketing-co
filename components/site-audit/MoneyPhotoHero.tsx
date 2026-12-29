import type { ReactNode } from 'react'
import { Breadcrumbs, type Crumb } from '@/components/layout/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { Heading } from '@/components/ui/Heading'
import {
  Batch3Photo,
  GbpHeroCredit,
  batch3PhotoStyles as styles,
} from '@/components/site-audit/Batch3Photos'
import { standardPrimaryCta, standardSecondaryCta } from '@/data/navigation'
import { accentWord } from '@/lib/utils'

export function MoneyPhotoHero({
  slot,
  title,
  lede,
  breadcrumbs,
  credit = false,
}: {
  slot: 'ecommerceHero' | 'gbpHero'
  title: string
  lede: string
  breadcrumbs: Crumb[]
  credit?: boolean
}) {
  return (
    <section className={styles.hero} data-sticky-hero="">
      <div className={styles.heroGrid}>
        <div className={styles.heroIntro}>
          <Breadcrumbs items={breadcrumbs} light />
          <Heading as="h1" className="!text-cream" accent={accentWord(title)}>
            {title}
          </Heading>
        </div>
        <div className={styles.heroPhotoCol}>
          <Batch3Photo slot={slot} priority />
          {credit ? <GbpHeroCredit /> : null}
        </div>
        <div className={styles.heroRest}>
          <p className={styles.lede}>{lede}</p>
          <div className={styles.ctaRow}>
            <Button href={standardPrimaryCta.href}>{standardPrimaryCta.label}</Button>
            <Button variant="ghost" tone="dark" href={standardSecondaryCta.href}>
              {standardSecondaryCta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PhotoSplit({
  photo,
  photoFirst = false,
  children,
}: {
  photo: ReactNode
  photoFirst?: boolean
  children: ReactNode
}) {
  return (
    <div className={styles.split}>
      {photoFirst ? photo : null}
      <div>{children}</div>
      {photoFirst ? null : photo}
    </div>
  )
}
