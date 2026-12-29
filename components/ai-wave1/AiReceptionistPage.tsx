import Link from 'next/link'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { JsonLd } from '@/components/seo/JsonLd'
import { AiBatch2Photo } from '@/components/ai-wave1/AiBatch2Photo'
import { AiWave1Close, AiWave1Related } from '@/components/ai-wave1/AiWave1Chrome'
import { AiWave1Faq } from '@/components/ai-wave1/AiWave1Faq'
import { CallHandlingSimulator } from '@/components/ai-wave1/CallHandlingSimulator'
import {
  AI_WAVE1_PATHS,
  aiReceptionistFaqs,
  aiReceptionistMeta,
  aiReceptionistServiceSchema,
} from '@/data/aiWave1Pages'
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema'
import styles from './ai-wave1.module.css'

export function AiReceptionistPage() {
  return (
    <div className={styles.page} data-theme="receptionist" data-ai-wave1="receptionist">
      <JsonLd
        data={[
          webPageSchema({
            path: AI_WAVE1_PATHS.receptionist,
            name: aiReceptionistMeta.title,
            description: aiReceptionistMeta.description,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'AI Receptionist', path: AI_WAVE1_PATHS.receptionist },
          ]),
          aiReceptionistServiceSchema(),
          faqPageSchema(aiReceptionistFaqs),
        ]}
      />

      <section className={styles.hero}>
        <div className={`${styles.wrap} ${styles.heroGrid}`}>
          <div className={styles.heroIntro}>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                { label: 'AI Receptionist' },
              ]}
            />
            <p className={styles.kicker}>AI voice agent · 24/7 answering</p>
            <h1 className={styles.h1}>{aiReceptionistMeta.h1}</h1>
          </div>
          <div className={styles.heroPhotoCol}>
            <AiBatch2Photo slot="receptionistHero" priority />
          </div>
          <div className={styles.heroRest}>
            <p className={styles.lede}>
              A 24/7 AI answering service for shops that cannot sit on the
              phone. The voice agent greets, qualifies, books, and escalates.
              A person still owns the exceptions.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/book-a-call">Schedule a call</Button>
            </div>
            <ul className={styles.trust}>
              <li>After-hours coverage</li>
              <li>Missed-call recovery</li>
              <li>Human handoff rules</li>
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.answer}>
        <div className={styles.wrap}>
          <div className={styles.answerBox}>
            <p className={styles.answerLabel}>Direct answer</p>
            <p className={styles.answerText}>
              An AI receptionist is a 24/7 AI voice agent that answers your
              business phone when staff cannot, collects the caller&apos;s
              details, books or routes the call, and hands exceptions to a
              person. Santa Barbara Marketing Co (SBMC) sets up and runs this
              done for you, with scripts and handoff rules you approve.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <CallHandlingSimulator />
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={`${styles.wrap} ${styles.photoSplit}`}>
          <AiBatch2Photo slot="receptionistBody1" />
          <div>
            <p className={styles.eyebrow}>The phone gap</p>
            <h2 className={styles.h2}>Voicemail is how a ready caller becomes someone else&apos;s job.</h2>
            <p className={styles.sectionCopy}>
              Hotels, clinics, and trades lose work between the ring and a
              person. An AI receptionist is useful when the job is structured
              intake, not a performance. A 2007 study found the odds of
              qualifying a web lead dropped 21 times when the first call came
              at 30 minutes instead of within 5 minutes. See the{' '}
              <Link
                href="/local-ai-search-statistics#ch-6"
                style={{ display: 'inline', minHeight: 0, minWidth: 0 }}
              >
                lead response statistics
              </Link>.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>What the voice agent handles</p>
          <h2 className={styles.h2}>Answer, qualify, book, or escalate.</h2>
          <div className={styles.jobList}>
            <article className={styles.card}>
              <h3 className={styles.h3}>Greeting in your name</h3>
              <p>Callers hear your business, not a generic answering brand.</p>
            </article>
            <article className={styles.card}>
              <h3 className={styles.h3}>Short intake</h3>
              <p>Name, callback, address, urgency, and the job type you sell.</p>
            </article>
            <article className={styles.card}>
              <h3 className={styles.h3}>Booking or dispatch</h3>
              <p>A real opening, a callback window, or an immediate page to on-call.</p>
            </article>
          </div>
          <div className={styles.photoRow}>
            <AiBatch2Photo slot="receptionistBody2" />
            <AiBatch2Photo slot="receptionistBody3" />
          </div>
          <p className={styles.sectionCopy}>
            Cost and coverage comparisons live on{' '}
            <Link href="/resources/ai-receptionist-cost">AI receptionist cost</Link>
            {' '}and{' '}
            <Link href="/resources/ai-receptionist-vs-answering-service">
              AI receptionist vs answering service
            </Link>
            . Home services coverage is on{' '}
            <Link href="/services/ai-receptionist-home-services">
              AI receptionist for home services
            </Link>
            . This page stays the service conversation.
          </p>
          <div className={styles.ctaRow}>
            <Button href="/book-a-call">Schedule a call</Button>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt} id="faq">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>Questions</p>
          <h2 className={styles.h2}>AI receptionist, answered plainly</h2>
          <AiWave1Faq items={aiReceptionistFaqs} />
        </div>
      </section>

      <AiWave1Related currentPath={AI_WAVE1_PATHS.receptionist} />
      <AiWave1Close
        heading="Want the phone answered when you cannot?"
        copy="Schedule a call. We scope hours, scripts, and handoff rules to your shop."
      />
    </div>
  )
}
