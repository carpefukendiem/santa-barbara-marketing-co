import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { JsonLd } from '@/components/seo/JsonLd'
import { AgentPlaybookExplorer } from '@/components/ai-wave1/AgentPlaybookExplorer'
import { AiWave1Close, AiWave1Related } from '@/components/ai-wave1/AiWave1Chrome'
import { AiWave1Faq } from '@/components/ai-wave1/AiWave1Faq'
import { AiWave1Photo } from '@/components/ai-wave1/AiWave1Photo'
import {
  AI_WAVE1_PATHS,
  aiAgentsFaqs,
  aiAgentsMeta,
  aiAgentsServiceSchema,
  aiWave1Photos,
} from '@/data/aiWave1Pages'
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema'
import styles from './ai-wave1.module.css'

export function AiAgentsPage() {
  return (
    <div className={styles.page} data-theme="agents" data-ai-wave1="agents">
      <JsonLd
        data={[
          webPageSchema({
            path: AI_WAVE1_PATHS.agents,
            name: aiAgentsMeta.title,
            description: aiAgentsMeta.description,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'Custom AI Agents', path: AI_WAVE1_PATHS.agents },
          ]),
          aiAgentsServiceSchema(),
          faqPageSchema(aiAgentsFaqs),
        ]}
      />

      <section className={styles.hero}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                { label: 'Custom AI Agents' },
              ]}
            />
            <p className={styles.kicker}>Custom AI agents for business</p>
            <h1 className={styles.h1}>{aiAgentsMeta.h1}</h1>
            <p className={styles.lede}>
              An AI sales agent, an AI customer support agent, an appointment
              coordinator, and an internal ops assistant. Each role has a
              playbook, a stop rule, and a human handoff.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/book-a-call">Schedule a call</Button>
            </div>
          </div>
          <AiWave1Photo
            photo={aiWave1Photos.team}
            caption="Each agent role supports a person who still owns the exception."
            priority
          />
        </div>
      </section>

      <section className={styles.answer}>
        <div className={styles.wrap}>
          <div className={styles.answerBox}>
            <p className={styles.answerLabel}>Direct answer</p>
            <p className={styles.answerText}>
              Custom AI agents are role-scoped assistants, such as a sales
              qualifier, a customer support desk, an appointment coordinator,
              or an internal ops assistant. Each one follows its own playbook
              and stop rules and hands exceptions to a person. Santa Barbara
              Marketing Co (SBMC) writes the playbooks with you and launches
              one role at a time.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>Role playbooks</p>
          <h2 className={styles.h2}>Pick a desk. Read the rules.</h2>
          <AgentPlaybookExplorer />
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.photoSplit}`}>
          <AiWave1Photo
            photo={aiWave1Photos.law}
            caption="Agents support the team. They do not replace judgment."
          />
          <div>
            <p className={styles.eyebrow}>Why roles stay separate</p>
            <h2 className={styles.h2}>One unbounded bot is how customers get the wrong answer.</h2>
            <p className={styles.sectionCopy}>
              Sales qualification is not support. Support is not dispatch.
              Internal ops should not send customer messages. We scope one
              role first.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/book-a-call">Schedule a call</Button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={`${styles.wrap} ${styles.photoRow}`}>
          <AiWave1Photo photo={aiWave1Photos.scheduler} />
          <AiWave1Photo photo={aiWave1Photos.clinic} />
        </div>
      </section>

      <section className={styles.section} id="faq">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>Questions</p>
          <h2 className={styles.h2}>Custom AI agents, answered plainly</h2>
          <AiWave1Faq items={aiAgentsFaqs} />
        </div>
      </section>

      <AiWave1Related currentPath={AI_WAVE1_PATHS.agents} />
      <AiWave1Close
        heading="Which desk is dropping work this month?"
        copy="Schedule a call. We pick the first agent role and write the playbook with you."
      />
    </div>
  )
}
