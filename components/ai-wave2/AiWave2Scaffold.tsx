import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { IntentNotes } from '@/components/seo/IntentNotes'
import { JsonLd } from '@/components/seo/JsonLd'
import { Button } from '@/components/ui/Button'
import {
  aiWave2ServiceSchema,
  type AiWave2PageContent,
} from '@/content/ai-wave2'
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema'
import { AiWave2Close, AiWave2Related } from './AiWave2Chrome'
import { AiWave2Faq } from './AiWave2Faq'
import { AiWave2Interactive } from './AiWave2Interactive'
import { PhotoSlot } from './PhotoSlot'
import styles from './ai-wave2.module.css'

export function AiWave2Scaffold({ page }: { page: AiWave2PageContent }) {
  const heroSlot = page.photoSlots.find((slot) => slot.id === 'hero')
  const crumbs = [
    { name: 'Home', path: '/' },
    ...(page.parentBreadcrumb
      ? [{ name: page.parentBreadcrumb.label, path: page.parentBreadcrumb.href }]
      : []),
    { name: page.breadcrumb, path: page.path },
  ]

  return (
    <div className={styles.page} data-ai-wave2={page.id} data-wave2-scaffold="">
      <JsonLd
        data={[
          webPageSchema({
            path: page.path,
            name: page.title,
            description: page.description,
          }),
          breadcrumbSchema(crumbs),
          aiWave2ServiceSchema(page),
          faqPageSchema([...page.faqs]),
        ]}
      />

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
            {/* COPY: kicker */}
            <p className={styles.kicker}>{page.kicker}</p>
            {/* COPY: h1 */}
            <h1 className={styles.h1}>{page.h1}</h1>
            {/* COPY: hero lead */}
            <p className={styles.lede}>{page.lede}</p>
            <div className={styles.ctaRow}>
              <Button href={page.ctaHref}>{page.ctaLabel}</Button>
            </div>
            <ul className={styles.trust}>
              {page.trust.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {heroSlot ? <PhotoSlot slot={heroSlot} /> : null}
        </div>
      </section>

      <section className={styles.interactive}>
        <div className={styles.wrap}>
          <AiWave2Interactive interactive={page.interactive} />
        </div>
      </section>

      {page.sections.map((section, index) => {
        const slot = page.photoSlots.find((item) => item.id === section.photoSlot)
        return (
          <section
            key={section.id}
            className={index % 2 === 0 ? styles.section : styles.sectionAlt}
          >
            <div className={`${styles.wrap} ${styles.sectionGrid}`}>
              <div>
                {/* COPY: section eyebrow, heading, body */}
                <p className={styles.eyebrow}>{section.eyebrow}</p>
                <h2 className={styles.h2}>{section.heading}</h2>
                <p className={styles.sectionCopy}>{section.body}</p>
              </div>
              {slot ? <PhotoSlot slot={slot} /> : null}
            </div>
          </section>
        )
      })}

      <section className={styles.section} id="faq">
        <div className={styles.wrap}>
          {/* COPY: faq eyebrow and heading */}
          <p className={styles.eyebrow}>{page.faqEyebrow}</p>
          <h2 className={styles.h2}>{page.faqHeading}</h2>
          <AiWave2Faq items={page.faqs} />
        </div>
      </section>

      <div className={styles.wrap}>
        <IntentNotes path={page.path} />
      </div>
      <AiWave2Related currentPath={page.path} />
      <AiWave2Close
        heading={page.closeHeading}
        copy={page.closeCopy}
        ctaLabel={page.ctaLabel}
        ctaHref={page.ctaHref}
      />
    </div>
  )
}
