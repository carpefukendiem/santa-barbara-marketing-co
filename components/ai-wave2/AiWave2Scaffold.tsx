import Link from 'next/link'
import { IntentNotes } from '@/components/seo/IntentNotes'
import { JsonLd } from '@/components/seo/JsonLd'
import {
  aiWave2ServiceSchema,
  type AiWave2PageContent,
} from '@/content/ai-wave2'
import {
  articleSchema,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'
import { AiWave2Close, AiWave2Related } from './AiWave2Chrome'
import { AiWave2Faq } from './AiWave2Faq'
import { Wave2Body, Wave2Hero, Wave2QuickAnswer } from './Wave2Layouts'
import styles from './wave2-layouts.module.css'

function schemaFor(page: AiWave2PageContent) {
  const crumbs = [
    { name: 'Home', path: '/' },
    ...(page.parentBreadcrumb
      ? [{ name: page.parentBreadcrumb.label, path: page.parentBreadcrumb.href }]
      : []),
    { name: page.breadcrumb, path: page.path },
  ]
  const faq = faqPageSchema([...page.faqs])
  const breadcrumbs = breadcrumbSchema(crumbs)

  switch (page.schemaKind) {
    case 'article':
      return [
        articleSchema({
          headline: page.h1,
          description: page.description,
          url: absoluteUrl(page.path),
          datePublished: page.datePublished ?? '2026-12-28',
          dateModified: page.dateModified ?? '2026-12-28',
        }),
        breadcrumbs,
        faq,
      ]
    case 'service':
      return [
        webPageSchema({
          path: page.path,
          name: page.title,
          description: page.description,
        }),
        breadcrumbs,
        aiWave2ServiceSchema(page),
        faq,
      ]
    default: {
      const exhaustive: never = page.schemaKind
      return exhaustive
    }
  }
}

export function AiWave2Scaffold({ page }: { page: AiWave2PageContent }) {
  return (
    <div className={styles.page} data-ai-wave2={page.id}>
      <JsonLd data={schemaFor(page)} />
      <Wave2Hero page={page} />
      <Wave2QuickAnswer page={page} />
      <Wave2Body page={page} />

      <section className={styles.section} id="faq">
        <div className={styles.wrap}>
          <h2 className={styles.h2}>{page.faqHeading}</h2>
          <AiWave2Faq items={page.faqs} />
        </div>
      </section>

      {page.internalLinks.some((item) => item.href !== page.ctaHref) ? (
        <section className={styles.section}>
          <div className={styles.wrap}>
            <p className={styles.body}>
              {page.internalLinks
                .filter((item) => item.href !== page.ctaHref)
                .map((item, index) => (
                  <span key={`${item.href}-${item.label}`}>
                    {index > 0 ? ', ' : ''}
                    <Link href={item.href}>{item.label}</Link>
                  </span>
                ))}
              .
            </p>
          </div>
        </section>
      ) : null}

      {!page.noIndex ? (
        <div className={styles.wrap}>
          <IntentNotes path={page.path} />
        </div>
      ) : null}
      <AiWave2Related currentPath={page.path} />
      <AiWave2Close
        heading={page.closeHeading}
        copy={page.closeCopy}
        contactLine={page.contactLine}
        ctaLabel={page.ctaLabel}
        ctaHref={page.ctaHref}
      />
    </div>
  )
}
