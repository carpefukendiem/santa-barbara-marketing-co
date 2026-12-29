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
              Done-for-you AI business automation for Santa Barbara shops,
              covering the phones, bookings, and follow-up that local teams
              actually run. A local team scopes the work with you and builds
              it.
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

      <section className={styles.answer}>
        <div className={styles.wrap}>
          <div className={styles.answerBox}>
            <p className={styles.answerLabel}>Direct answer</p>
            <p className={styles.answerText}>
              Santa Barbara Marketing Co (SBMC) is a Santa Barbara AI
              automation agency based at 10 E Yanonali St Ste 150, Santa
              Barbara, CA 93101. We build done-for-you AI for local phones,
              bookings, and follow-up, starting with one workflow such as an
              AI receptionist or missed-call recovery, with a person handling
              every exception.
            </p>
          </div>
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

      <section className={styles.sectionAlt}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>A first project</p>
          <h2 className={styles.h2}>What a first Santa Barbara AI project usually includes</h2>
          <p className={styles.sectionCopy}>
            Most local projects start with one narrow job. For a trade, that
            is often the after-hours phone. For a clinic or professional
            office, it is often intake and appointment reminders. For
            hospitality, it is often answering the same booking questions
            quickly.
          </p>
          <p className={styles.sectionCopy}>
            We write the script with you, set the handoff rule, and connect
            the result to our CRM so the owner sees every conversation. Once
            the first workflow is reliable, we decide together whether a
            second one is worth adding.
          </p>
          <p className={styles.sectionCopy}>
            If you want the readiness audit before any build, that work lives
            on our{' '}
            <a href="/services/ai-consulting">AI consulting</a> page. The
            general service overview is{' '}
            <a href="/services/ai-automation">AI automation</a>.
          </p>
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
