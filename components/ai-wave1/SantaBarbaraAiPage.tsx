import Link from 'next/link'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { JsonLd } from '@/components/seo/JsonLd'
import { AiWave1Close, AiWave1Related } from '@/components/ai-wave1/AiWave1Chrome'
import { AiWave1Faq } from '@/components/ai-wave1/AiWave1Faq'
import { AiWave1Photo } from '@/components/ai-wave1/AiWave1Photo'
import { LocalIndustryExplorer } from '@/components/ai-wave1/LocalIndustryExplorer'
import {
  AI_WAVE1_PATHS,
  aiWave1Photos,
  santaBarbaraAiFaqs,
  santaBarbaraAiMeta,
  santaBarbaraAiServiceSchema,
} from '@/data/aiWave1Pages'
import { officialNap } from '@/lib/pageNap'
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema'
import styles from './ai-wave1.module.css'

export function SantaBarbaraAiPage() {
  return (
    <div className={styles.page} data-theme="city" data-ai-wave1="santa-barbara">
      <JsonLd
        data={[
          webPageSchema({
            path: AI_WAVE1_PATHS.santaBarbara,
            name: santaBarbaraAiMeta.title,
            description: santaBarbaraAiMeta.description,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            {
              name: 'Santa Barbara AI Automation',
              path: AI_WAVE1_PATHS.santaBarbara,
            },
          ]),
          santaBarbaraAiServiceSchema(),
          faqPageSchema(santaBarbaraAiFaqs),
        ]}
      />

      <section className={styles.hero}>
        <div className={`${styles.wrap} ${styles.cityHero}`}>
          <div>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Santa Barbara AI Automation' },
              ]}
            />
            <p className={styles.kicker}>Santa Barbara and the Central Coast</p>
            <h1 className={styles.h1}>{santaBarbaraAiMeta.h1}</h1>
            <p className={styles.lede}>
              AI consulting Santa Barbara operators can use, plus done-for-you
              Santa Barbara AI business automation for the phones, bookings,
              and follow-up that local shops actually run.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/book-a-call">Schedule a call</Button>
            </div>
            <ul className={styles.trust}>
              <li>Based at {officialNap.streetAddress}</li>
              <li>County and Central Coast</li>
              <li>Hours 24/7</li>
            </ul>
          </div>
          <AiWave1Photo
            photo={aiWave1Photos.harbor}
            caption="Local work, scoped in Santa Barbara."
            priority
          />
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>Local industries</p>
          <h2 className={styles.h2}>Pick a trade. See a first workflow.</h2>
          <LocalIndustryExplorer />
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.photoRow}`}>
          <AiWave1Photo
            photo={aiWave1Photos.courthouse}
            caption="Downtown Santa Barbara."
          />
          <AiWave1Photo
            photo={aiWave1Photos.street}
            caption="The neighborhoods the calls come from."
          />
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={`${styles.wrap} ${styles.photoSplit}`}>
          <div>
            <p className={styles.eyebrow}>How we work locally</p>
            <h2 className={styles.h2}>A Santa Barbara desk, not a remote ticket queue.</h2>
            <p className={styles.sectionCopy}>
              Discovery happens on a call. We learn the service area, the
              after-hours rule, and who takes an escalated thread. Then we
              write the plan. Ventura shops have a separate city page at{' '}
              <Link href="/ventura-ai-automation">Ventura AI automation</Link>.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/book-a-call">Schedule a call</Button>
            </div>
          </div>
          <AiWave1Photo photo={aiWave1Photos.goleta} caption="Goleta and the South Coast." />
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.photoRow}`}>
          <AiWave1Photo photo={aiWave1Photos.montecito} caption="Montecito appointments and showings." />
          <AiWave1Photo photo={aiWave1Photos.winery} caption="Valley hospitality and tasting rooms." />
        </div>
      </section>

      <section className={styles.sectionAlt} id="faq">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>Questions</p>
          <h2 className={styles.h2}>Santa Barbara AI automation, answered plainly</h2>
          <AiWave1Faq items={santaBarbaraAiFaqs} />
        </div>
      </section>

      <AiWave1Related currentPath={AI_WAVE1_PATHS.santaBarbara} />
      <AiWave1Close
        heading="Want a local AI plan for your shop?"
        copy="Schedule a call. We scope the work to Santa Barbara and Central Coast operations."
      />
    </div>
  )
}
