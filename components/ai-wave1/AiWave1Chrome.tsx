import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { relatedWave2Links } from '@/content/ai-wave2'
import { relatedAiLinks } from '@/data/aiWave1Pages'
import { officialNap } from '@/lib/pageNap'
import styles from './ai-wave1.module.css'

export function AiWave1Related({ currentPath }: { currentPath: string }) {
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
          . Local search:{' '}
          <Link href="/services/local-seo">Local SEO</Link>,{' '}
          <Link href="/santa-barbara-seo">Santa Barbara SEO</Link>,{' '}
          <Link href="/industries">industries</Link>.
        </p>
      </div>
    </div>
  )
}

export function AiWave1Close({
  heading,
  copy,
}: {
  heading: string
  copy: string
}) {
  return (
    <section className={styles.close}>
      <div className={styles.wrap}>
        <h2>{heading}</h2>
        <p>
          {copy} {officialNap.streetAddress}, {officialNap.addressLocality},{' '}
          {officialNap.addressRegion} {officialNap.postalCode}. Phone{' '}
          {officialNap.telephone}. Email {officialNap.email}. Hours{' '}
          {officialNap.hours}. Founded {officialNap.founded}.
        </p>
        <div className={styles.ctaRow}>
          <Button href="/book-a-call">Schedule a call</Button>
        </div>
        <a className={styles.closePhone} href="tel:+18053077600">
          {officialNap.telephone}
        </a>
      </div>
    </section>
  )
}
