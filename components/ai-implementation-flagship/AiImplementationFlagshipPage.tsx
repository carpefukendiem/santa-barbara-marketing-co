import Link from 'next/link'
import {
  Bot,
  CalendarClock,
  ClipboardList,
  MessageSquare,
  PhoneCall,
  Workflow,
} from 'lucide-react'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { JsonLd } from '@/components/seo/JsonLd'
import { AiImplementationFaq } from '@/components/ai-implementation-flagship/AiImplementationFaq'
import { PilotRail, RoadmapSteps } from '@/components/ai-implementation-flagship/RoadmapRail'
import {
  InboxTriageCard,
  PipelineBoardCard,
  QuoteApproveCard,
  SmsThreadCard,
  SopAssistantCard,
  VoiceTranscriptCard,
} from '@/components/ai-implementation-flagship/SystemShowcases'
import {
  AiImplementationBodyPhoto,
  AiImplementationHeroPhoto,
} from '@/components/ai-implementation-flagship/AiImplementationPhotos'
import { WorkflowExplorer } from '@/components/ai-implementation-flagship/WorkflowExplorer'
import { WorkflowSwitcher } from '@/components/ai-implementation-flagship/WorkflowSwitcher'
import {
  AI_IMPLEMENTATION_PATH,
  aiImplementationAnswer,
  aiImplementationFaqs,
  aiImplementationMeta,
  aiImplementationServiceSchema,
  aiSystems,
} from '@/data/aiImplementationFlagship'
import { officialNap } from '@/lib/pageNap'
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema'
import styles from './ai-implementation.module.css'

function systemIcon(id: (typeof aiSystems)[number]['id']) {
  switch (id) {
    case 'voice':
      return <PhoneCall size={18} />
    case 'speed':
      return <MessageSquare size={18} />
    case 'crm':
      return <Workflow size={18} />
    case 'quotes':
      return <ClipboardList size={18} />
    case 'ops':
      return <CalendarClock size={18} />
    case 'assistant':
      return <Bot size={18} />
    default: {
      const exhaustive: never = id
      return exhaustive
    }
  }
}

function systemShowcase(id: (typeof aiSystems)[number]['id']) {
  switch (id) {
    case 'voice':
      return <VoiceTranscriptCard />
    case 'speed':
      return <SmsThreadCard />
    case 'crm':
      return <PipelineBoardCard />
    case 'quotes':
      return <QuoteApproveCard />
    case 'ops':
      return <InboxTriageCard />
    case 'assistant':
      return <SopAssistantCard />
    default: {
      const exhaustive: never = id
      return exhaustive
    }
  }
}

function systemSpan(id: (typeof aiSystems)[number]['id']) {
  switch (id) {
    case 'voice':
    case 'quotes':
      return styles.span7
    case 'speed':
    case 'crm':
      return styles.span5
    case 'ops':
    case 'assistant':
      return styles.span6
    default: {
      const exhaustive: never = id
      return exhaustive
    }
  }
}

export function AiImplementationFlagshipPage() {
  return (
    <div className={styles.page} data-ai-implementation-flagship="">
      <JsonLd
        data={[
          webPageSchema({
            path: AI_IMPLEMENTATION_PATH,
            name: aiImplementationMeta.title,
            description: aiImplementationMeta.description,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'AI Implementation', path: AI_IMPLEMENTATION_PATH },
          ]),
          aiImplementationServiceSchema(),
          faqPageSchema(aiImplementationFaqs),
        ]}
      />

      <section className={styles.hero}>
        <div className={styles.ambient} aria-hidden="true">
          <div className={styles.mesh} />
          <div className={styles.dots} />
        </div>
        <div className={`${styles.wrap} ${styles.heroGrid}`}>
          <div className={styles.heroIntro}>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                { label: 'AI Implementation' },
              ]}
            />
            <p className={styles.kicker}>AI Implementation · Santa Barbara</p>
            <h1 className={styles.h1}>{aiImplementationMeta.h1}</h1>
          </div>
          <div className={styles.heroPhotoCol}>
            <AiImplementationHeroPhoto />
          </div>
          <div className={styles.heroRest}>
            <p className={styles.lede}>
              It is 9 p.m. A customer calls, or a quote sits unanswered until
              morning. The job goes to whoever replies first. We build
              done-for-you workflows that answer, book, and follow up inside the
              tools you already use, so the work pays for itself in booked jobs.
              You approve what goes out.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/book-a-call">Schedule a call</Button>
            </div>
            <ul className={styles.trust}>
              <li>Santa Barbara based</li>
              <li>Human-in-the-loop control</li>
              <li>You own everything we build</li>
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <WorkflowExplorer />
        </div>
      </section>

      <section className={styles.answer}>
        <div className={styles.wrap}>
          <div className={styles.answerBox}>
            <p className={styles.answerLabel}>Direct answer</p>
            <p className={styles.answerText}>{aiImplementationAnswer}</p>
          </div>
        </div>
      </section>

      <section className={styles.section} id="systems">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>The work</p>
            <h2 className={styles.h2}>Six high-ROI AI systems we implement</h2>
            <p className={styles.sectionCopy}>
              Each system is a narrow workflow tied to booked work or hours
              returned. SBMC already helps Santa Barbara businesses get found.
              This is the catch-and-convert layer on top of that marketing.
            </p>
            <p className={styles.cite}>
              Industry research, not an SBMC client result: the Lead Response
              Management Study reported by InsideSales and Harvard Business
              Review in 2011 found that contacting a lead within 5 minutes,
              versus an hour later, is associated with roughly 10 to 20 times
              higher conversion.
            </p>
          </div>

          <div className={styles.bento}>
            {aiSystems.map((system) => (
              <article
                key={system.id}
                className={`${styles.card} ${systemSpan(system.id)}`}
              >
                <span className={styles.icon} aria-hidden="true">
                  {systemIcon(system.id)}
                </span>
                <h3>{system.title}</h3>
                <p>{system.body}</p>
                {systemShowcase(system.id)}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.anatomy} id="before-after">
        <div className={`${styles.wrap} ${styles.photoSplit}`}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>The difference</p>
            <h2 className={styles.h2}>Manual scramble versus an AI-assisted workflow</h2>
            <p className={styles.sectionCopy}>
              Flip the switch. The change is not a chatbot on the homepage. It
              is whether the call, the quote, and the inbox have a next step
              before morning.
            </p>
          </div>
          <AiImplementationBodyPhoto slot="body1" />
        </div>
        <div className={styles.wrap}>
          <WorkflowSwitcher />
        </div>
      </section>

      <section className={styles.section} id="control">
        <div className={`${styles.wrap} ${styles.photoSplit} ${styles.photoLeft}`}>
          <AiImplementationBodyPhoto slot="body2" />
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Control and ownership</p>
            <h2 className={styles.h2}>Humans stay in the loop. You own the work.</h2>
            <p className={styles.sectionCopy}>
              Skeptical owners are right to ask who is accountable. The rule is
              simple: if it leaves the building, a person can approve it. If it
              is unusual, it escalates. If it happened, it is logged.
            </p>
          </div>
        </div>
        <div className={styles.wrap}>
          <div className={styles.controlGrid}>
            <article className={styles.card}>
              <h3>Humans approve sensitive outbound actions</h3>
              <p>
                Quote follow-ups, review asks, and customer-facing drafts can
                wait on a tap from you or your staff. Nothing important sends
                itself because a model felt confident.
              </p>
            </article>
            <article className={styles.card}>
              <h3>Edge cases escalate immediately</h3>
              <p>
                Emergencies, complaints, pricing exceptions, and anything
                outside the approved script go to your team with the original
                thread attached.
              </p>
            </article>
            <article className={styles.card}>
              <h3>Every interaction is logged</h3>
              <p>
                Calls, texts, drafts, and handoffs land in Our CRM so you can
                see what was said, what was booked, and what still needs a
                person.
              </p>
            </article>
            <article className={styles.card}>
              <h3>You own every workflow and login</h3>
              <p>
                The accounts, the scripts, and the records stay yours. We build
                it, test it, launch it, and can keep running it. You are never
                locked out of your own system.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section} id="roadmap-call">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Free AI Roadmap Call</p>
            <h2 className={styles.h2}>What happens on your free AI Roadmap Call</h2>
            <p className={styles.sectionCopy}>
              Three clear steps. Zero obligation. You walk away with a written
              plan even if you never hire us.
            </p>
          </div>
          <RoadmapSteps />
          <div className={styles.ctaRow}>
            <Button href="/book-a-call">Schedule a call</Button>
          </div>
        </div>
      </section>

      <section className={styles.section} id="pilot">
        <div className={`${styles.wrap} ${styles.photoSplit}`}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>14-day pilot</p>
            <h2 className={styles.h2}>A working pilot in about 14 days</h2>
            <p className={styles.sectionCopy}>
              If you decide to move forward, we launch one narrow workflow
              first. Your team watches the test. Broader rollout waits until
              the handoff is reliable.
            </p>
          </div>
          <AiImplementationBodyPhoto slot="body3" />
        </div>
        <div className={styles.wrap}>
          <PilotRail />
        </div>
      </section>

      <section className={styles.section} id="faq">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Questions</p>
            <h2 className={styles.h2}>AI implementation, answered plainly</h2>
          </div>
          <AiImplementationFaq />
        </div>
      </section>

      <div className={styles.related}>
        <div className={styles.wrap}>
          <p>
            The narrower four-workflow page for missed-call text-back, routing,
            review asks, and intake is{' '}
            <Link href="/services/ai-automation">AI automation</Link>. Helping
            assistants cite your business, which is a different job from
            answering the lead, is{' '}
            <Link href="/services/ai-search-optimization">
              AI search optimization
            </Link>
            .
          </p>
        </div>
      </div>

      <section className={styles.close}>
        <div className={styles.wrap}>
          <h2>Ready to map where the work is leaking?</h2>
          <p>
            Schedule a call for a free AI Roadmap Call. A person looks at how
            leads and hours move through your shop first.{' '}
            {officialNap.streetAddress}, {officialNap.addressLocality},{' '}
            {officialNap.addressRegion} {officialNap.postalCode}. Hours 24/7.
          </p>
          <div className={styles.ctaRow}>
            <Button href="/book-a-call" variant="ghost" tone="dark">
              Schedule a call
            </Button>
          </div>
          <a className={styles.closePhone} href="tel:+18053077600">
            {officialNap.telephone}
          </a>
        </div>
      </section>
    </div>
  )
}
