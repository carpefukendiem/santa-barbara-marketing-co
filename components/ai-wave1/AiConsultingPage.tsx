import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { JsonLd } from '@/components/seo/JsonLd'
import { AiBatch2Photo } from '@/components/ai-wave1/AiBatch2Photo'
import { AiWave1Close, AiWave1Related } from '@/components/ai-wave1/AiWave1Chrome'
import { AiWave1Faq } from '@/components/ai-wave1/AiWave1Faq'
import { ReadinessRoadmapPreviewer } from '@/components/ai-wave1/ReadinessRoadmapPreviewer'
import {
  AI_WAVE1_PATHS,
  aiConsultingFaqs,
  aiConsultingMeta,
  aiConsultingServiceSchema,
} from '@/data/aiWave1Pages'
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema'
import styles from './ai-wave1.module.css'

export function AiConsultingPage() {
  return (
    <div className={styles.page} data-theme="consulting" data-ai-wave1="consulting">
      <JsonLd
        data={[
          webPageSchema({
            path: AI_WAVE1_PATHS.consulting,
            name: aiConsultingMeta.title,
            description: aiConsultingMeta.description,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'AI Consulting', path: AI_WAVE1_PATHS.consulting },
          ]),
          aiConsultingServiceSchema(),
          faqPageSchema(aiConsultingFaqs),
        ]}
      />

      <section className={styles.hero}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div className={styles.heroIntro}>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                { label: 'AI Consulting' },
              ]}
            />
            <p className={styles.kicker}>AI readiness audit · strategy</p>
            <h1 className={styles.h1}>{aiConsultingMeta.h1}</h1>
          </div>
          <div className={styles.heroPhotoCol}>
            <AiBatch2Photo slot="consultingHero" priority />
          </div>
          <div className={styles.heroRest}>
            <p className={styles.lede}>
              AI consulting for small business starts with how work actually
              moves: phones, forms, calendars, and the CRM. Strategy comes
              after the audit, not before.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/book-a-call">Schedule a call</Button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.answer}>
        <div className={styles.wrap}>
          <div className={styles.answerBox}>
            <p className={styles.answerLabel}>Direct answer</p>
            <p className={styles.answerText}>
              AI consulting for a small business is a readiness audit plus a
              written plan: where hours and leads leak, which tools and data
              you already have, and which workflow is safe to automate first.
              Santa Barbara Marketing Co (SBMC) delivers it as a 30-60-90 day
              roadmap, and you decide separately whether we implement it.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>30-60-90 preview</p>
          <h2 className={styles.h2}>Change team size or bottleneck. Watch the plan shift.</h2>
          <ReadinessRoadmapPreviewer />
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>What the audit covers</p>
          <h2 className={styles.h2}>Readiness is operational, not theoretical.</h2>
          <div className={`${styles.photoSplit} ${styles.auditPair}`}>
            <div>
              <article className={styles.card}>
                <h3 className={styles.h3}>Where hours leak</h3>
                <p>Missed phones, slow follow-up, retyped intake, and dropped handoffs.</p>
              </article>
            </div>
            <AiBatch2Photo slot="consultingBody1" />
          </div>
          <div className={`${styles.photoSplit} ${styles.auditPair}`}>
            <AiBatch2Photo slot="consultingBody2" />
            <article className={styles.card}>
              <h3 className={styles.h3}>What is already in place</h3>
              <p>Phones, calendar, inbox, and whether our CRM can hold the thread.</p>
            </article>
          </div>
          <div className={`${styles.photoSplit} ${styles.auditPair}`}>
            <article className={styles.card}>
              <h3 className={styles.h3}>What should wait</h3>
              <p>If the pipes are missing, we say so. A model cannot repair a shared inbox by itself.</p>
            </article>
            <AiBatch2Photo slot="consultingBody3" />
          </div>
          <div className={styles.ctaRow}>
            <Button href="/book-a-call">Schedule a call</Button>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt} id="faq">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>Questions</p>
          <h2 className={styles.h2}>AI consulting, answered plainly</h2>
          <AiWave1Faq items={aiConsultingFaqs} />
        </div>
      </section>

      <AiWave1Related currentPath={AI_WAVE1_PATHS.consulting} />
      <AiWave1Close
        heading="Want a written AI plan before anyone builds?"
        copy="Schedule a call for a custom-scoped discovery conversation."
      />
    </div>
  )
}
