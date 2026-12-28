import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { relatedWave2Links } from '@/content/ai-wave2'
import { relatedAiLinks } from '@/data/aiWave1Pages'
import { officialNap } from '@/lib/pageNap'
import styles from './ai-wave2.module.css'

export function AiWave2Related({ currentPath }: { currentPath: string }) {
  const links = [...relatedAiLinks, ...relatedWave2Links].filter(
    (item) => item.href !== currentPath,
  )
  return (
    <div className={styles.related}>
      <div className={styles.wrap}>
        <p>
          Related AI work:{' '}
          {links.map((item, index) => (
            <span key={item.href}>
              {index > 0 ? ', ' : ''}
              <Link href={item.href}>{item.label}</Link>
            </span>
          ))}
          .
        </p>
      </div>
    </div>
  )
}

export function AiWave2Close({
  heading,
  copy,
  ctaLabel,
  ctaHref,
}: {
  heading: string
  copy: string
  ctaLabel: string
  ctaHref: '/book-a-call'
}) {
  return (
    <section className={styles.close}>
      <div className={styles.wrap}>
        <h2>{heading}</h2>
        <p className={styles.closeCopy}>
          {copy} {officialNap.streetAddress}, {officialNap.addressLocality},{' '}
          {officialNap.addressRegion} {officialNap.postalCode}. Phone{' '}
          {officialNap.telephone}. Email {officialNap.email}. Hours{' '}
          {officialNap.hours}.
        </p>
        <div className={styles.ctaRow}>
          <Button href={ctaHref}>{ctaLabel}</Button>
        </div>
        <a className={styles.closePhone} href="tel:+18053077600">
          {officialNap.telephone}
        </a>
      </div>
    </section>
  )
}
