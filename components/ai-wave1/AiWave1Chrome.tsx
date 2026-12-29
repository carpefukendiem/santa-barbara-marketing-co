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
        <p className={styles.relatedLabel}>Related AI work</p>
        <ul className={styles.relatedList}>
          {links.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
        <p className={styles.relatedLabel}>Local search</p>
        <ul className={styles.relatedList}>
          <li>
            <Link href="/services/local-seo">Local SEO</Link>
          </li>
          <li>
            <Link href="/santa-barbara-seo">Santa Barbara SEO</Link>
          </li>
          <li>
            <Link href="/industries">industries</Link>
          </li>
        </ul>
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
