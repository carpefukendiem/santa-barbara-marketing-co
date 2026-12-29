import Link from 'next/link'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { IntentNotes } from '@/components/seo/IntentNotes'
import { JsonLd } from '@/components/seo/JsonLd'
import { Button } from '@/components/ui/Button'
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
import { AiWave2Interactive } from './AiWave2Interactive'
import { PhotoSlot } from './PhotoSlot'
import styles from './ai-wave2.module.css'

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
  const heroSlot = page.photoSlots.find((slot) => slot.id === 'hero')
  let bodyPhotoIndex = 0

  return (
    <div className={styles.page} data-ai-wave2={page.id}>
      <JsonLd data={schemaFor(page)} />

      <section className={styles.hero}>
        <div className={`${styles.wrap} ${styles.heroGrid}`}>
          <div>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                ...(page.parentBreadcrumb
                  ? [
                      {
                        label: page.parentBreadcrumb.label,
                        href: page.parentBreadcrumb.href,
                      },
                    ]
                  : []),
                { label: page.breadcrumb },
              ]}
            />
            <p className={styles.kicker}>{page.kicker}</p>
            <h1 className={styles.h1}>{page.h1}</h1>
            <p className={styles.lede}>{page.lede}</p>
            <div className={styles.ctaRow}>
              <Button href={page.ctaHref}>{page.ctaLabel}</Button>
            </div>
          </div>
          {heroSlot ? <PhotoSlot slot={heroSlot} /> : null}
        </div>
      </section>

      <section className={styles.quickAnswer}>
        <div className={styles.wrap}>
          <aside className={styles.callout}>
            <p className={styles.calloutLabel}>{page.quickAnswerLabel}</p>
            <p className={styles.sectionCopy}>{page.quickAnswer}</p>
          </aside>
        </div>
      </section>

      {page.interactive ? (
        <section className={styles.interactive}>
          <div className={styles.wrap}>
            <AiWave2Interactive interactive={page.interactive} />
          </div>
        </section>
      ) : null}

      {page.sections.map((section, index) => {
        const slotId = `body-${(bodyPhotoIndex % 5) + 1}` as const
        const slot = page.photoSlots.find((item) => item.id === slotId)
        bodyPhotoIndex += 1
        return (
          <section
            key={section.id}
            className={index % 2 === 0 ? styles.section : styles.sectionAlt}
          >
            <div className={`${styles.wrap} ${styles.sectionGrid}`}>
              <div>
                <h2 className={styles.h2}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={styles.sectionCopy}>
                    {paragraph}
                  </p>
                ))}
                {section.subsections.map((subsection) => (
                  <div key={subsection.heading} className={styles.subsection}>
                    <h3 className={styles.h3}>{subsection.heading}</h3>
                    {subsection.paragraphs.map((paragraph) => (
                      <p key={paragraph} className={styles.sectionCopy}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
                {section.steps.length > 0 ? (
                  <ol className={styles.steps}>
                    {section.steps.map((step) => (
                      <li key={step.lead}>
                        <strong>{step.lead}</strong> {step.text}
                      </li>
                    ))}
                  </ol>
                ) : null}
                {section.table ? (
                  <div className={styles.tableWrap}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header}>{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell) => (
                              <td key={cell}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
                {section.ctaAfter ? (
                  <div className={styles.ctaRow}>
                    <Button href={page.ctaHref}>{page.ctaLabel}</Button>
                  </div>
                ) : null}
              </div>
              {slot ? <PhotoSlot slot={slot} /> : null}
            </div>
          </section>
        )
      })}

      <section className={styles.section} id="faq">
        <div className={styles.wrap}>
          <h2 className={styles.h2}>{page.faqHeading}</h2>
          <AiWave2Faq items={page.faqs} />
        </div>
      </section>

      {page.internalLinks.some((item) => item.href !== page.ctaHref) ? (
        <section className={styles.sectionAlt}>
          <div className={styles.wrap}>
            <p className={styles.sectionCopy}>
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
