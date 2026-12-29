import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { relatedWave2Links } from '@/content/ai-wave2'
import { relatedAiLinks } from '@/data/aiWave1Pages'
import styles from './ai-wave2.module.css'

export function AiWave2Related({ currentPath }: { currentPath: string }) {
  const links = [...relatedAiLinks, ...relatedWave2Links].filter(
    (item) => item.href !== currentPath,
  )
  return (
    <div className={styles.related}>
      <div className={styles.wrap}>
        <p className={styles.relatedLabel}>Related AI work</p>
        <ul className={styles.relatedList}>
          {links.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function AiWave2Close({
  heading,
  copy,
  contactLine,
  ctaLabel,
  ctaHref,
}: {
  heading: string
  copy: string
  contactLine: string
  ctaLabel: string
  ctaHref: '/book-a-call'
}) {
  return (
    <section className={styles.close}>
      <div className={styles.wrap}>
        <h2>{heading}</h2>
        <p className={styles.closeCopy}>{copy}</p>
        <p className={styles.closeCopy}>{contactLine}</p>
        <div className={styles.ctaRow}>
          <Button href={ctaHref}>{ctaLabel}</Button>
        </div>
        <a className={styles.closePhone} href="tel:+18053077600">
          (805) 307-7600
        </a>
      </div>
    </section>
  )
}
