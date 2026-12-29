import Link from 'next/link'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { JsonLd } from '@/components/seo/JsonLd'
import { AiWave1Close, AiWave1Related } from '@/components/ai-wave1/AiWave1Chrome'
import { AiWave1Faq } from '@/components/ai-wave1/AiWave1Faq'
import { AiWave1Photo } from '@/components/ai-wave1/AiWave1Photo'
import { HoursSavedEstimator } from '@/components/ai-wave1/HoursSavedEstimator'
import {
  AI_WAVE1_PATHS,
  aiAutomationFaqs,
  aiAutomationMeta,
  aiAutomationServiceSchema,
  aiWave1Photos,
} from '@/data/aiWave1Pages'
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema'
import styles from './ai-wave1.module.css'

export function AiAutomationPage() {
  return (
    <div className={styles.page} data-theme="automation" data-ai-wave1="automation">
      <JsonLd
        data={[
          webPageSchema({
            path: AI_WAVE1_PATHS.automation,
            name: aiAutomationMeta.title,
            description: aiAutomationMeta.description,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'AI Automation', path: AI_WAVE1_PATHS.automation },
          ]),
          aiAutomationServiceSchema(),
          faqPageSchema(aiAutomationFaqs),
        ]}
      />

      <section className={styles.hero}>
        <div className={`${styles.wrap} ${styles.heroGrid}`}>
          <div>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                { label: 'AI Automation' },
              ]}
            />
            <p className={styles.kicker}>AI automation agency · Santa Barbara</p>
            <h1 className={styles.h1}>{aiAutomationMeta.h1}</h1>
            <p className={styles.lede}>
              Done-for-you AI business automation for the hours and replies that
              currently slip. We scope the work on a discovery call, then build
              it inside the tools you already run.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/book-a-call">Schedule a call</Button>
            </div>
            <ul className={styles.trust}>
              <li>White-glove, custom-scoped</li>
              <li>Human approval on outbound</li>
              <li>You own the workflows</li>
            </ul>
          </div>
          <HoursSavedEstimator />
        </div>
      </section>

      <section className={styles.answer}>
        <div className={styles.wrap}>
          <div className={styles.answerBox}>
            <p className={styles.answerLabel}>Direct answer</p>
            <p className={styles.answerText}>
              Santa Barbara Marketing Co (SBMC) is a done-for-you AI automation
              agency. We build the practical jobs: recover a missed call, reply
              while the lead is still warm, log the thread in our CRM, and hand
              exceptions to a person. Every build is white-glove and scoped on a
              discovery call.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.photoSplit}`}>
          <div>
            <p className={styles.eyebrow}>Where the hours go</p>
            <h2 className={styles.h2}>The leak is usually a phone, a quote, or an inbox.</h2>
            <p className={styles.sectionCopy}>
              A plumber under a sink cannot take the next call. A contractor
              finishing a job cannot rewrite the same follow-up. AI business
              automation covers those gaps with rules you approve. In a 2026
              survey, 75% of consumers took less than 30 minutes to decide which
              local business to use. See the{' '}
              <Link href="/local-ai-search-statistics#ch-1">
                local search speed statistics
              </Link>
              .
            </p>
          </div>
          <AiWave1Photo
            photo={aiWave1Photos.plumb}
            caption="Hands on the job. The phone still rings."
            priority
          />
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>What we automate</p>
          <h2 className={styles.h2}>Four jobs, not a platform tour.</h2>
          <div className={`${styles.jobList} ${styles.two}`}>
            <article className={styles.card}>
              <h3 className={styles.h3}>Missed-call recovery</h3>
              <p>
                When nobody picks up, a same-minute text or voice path captures
                the job and logs it.
              </p>
            </article>
            <article className={styles.card}>
              <h3 className={styles.h3}>Faster first reply</h3>
              <p>
                Web leads get an approved response while they are still
                comparing shops.
              </p>
            </article>
            <article className={styles.card}>
              <h3 className={styles.h3}>CRM follow-up</h3>
              <p>
                The thread, the owner, and the next step live in our CRM, not
                in a personal phone.
              </p>
            </article>
            <article className={styles.card}>
              <h3 className={styles.h3}>Review and intake</h3>
              <p>
                After the job, one review ask. Before the visit, the facts a
                human actually needs.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.photoSplit} ${styles.reverse}`}>
          <AiWave1Photo
            photo={aiWave1Photos.contractor}
            caption="Follow-up should not wait until the truck is parked."
          />
          <div>
            <p className={styles.eyebrow}>How a call works</p>
            <h2 className={styles.h2}>Discovery first. Then one workflow.</h2>
            <p className={styles.sectionCopy}>
              Schedule a call. We map the leak, write the scripts with you, and
              launch one path. Broader automation waits until that path is
              reliable.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/book-a-call">Schedule a call</Button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={`${styles.wrap} ${styles.photoRow}`}>
          <AiWave1Photo photo={aiWave1Photos.hvac} />
          <AiWave1Photo photo={aiWave1Photos.afterHours} />
        </div>
      </section>

      <section className={styles.section} id="faq">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>Questions</p>
          <h2 className={styles.h2}>AI automation, answered plainly</h2>
          <AiWave1Faq items={aiAutomationFaqs} />
        </div>
      </section>

      <AiWave1Related currentPath={AI_WAVE1_PATHS.automation} />
      <AiWave1Close
        heading="Ready to see where the week is leaking?"
        copy="Schedule a call for a custom-scoped discovery conversation."
      />
    </div>
  )
}
