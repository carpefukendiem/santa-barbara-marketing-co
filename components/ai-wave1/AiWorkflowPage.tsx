import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { JsonLd } from '@/components/seo/JsonLd'
import { AiWave1Close, AiWave1Related } from '@/components/ai-wave1/AiWave1Chrome'
import { AiWave1Faq } from '@/components/ai-wave1/AiWave1Faq'
import { AiWave1Photo } from '@/components/ai-wave1/AiWave1Photo'
import { WorkflowVisualizer } from '@/components/ai-wave1/WorkflowVisualizer'
import {
  AI_WAVE1_PATHS,
  aiWave1Photos,
  aiWorkflowFaqs,
  aiWorkflowMeta,
  aiWorkflowServiceSchema,
} from '@/data/aiWave1Pages'
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema'
import styles from './ai-wave1.module.css'

export function AiWorkflowPage() {
  return (
    <div className={styles.page} data-theme="workflow" data-ai-wave1="workflow">
      <JsonLd
        data={[
          webPageSchema({
            path: AI_WAVE1_PATHS.workflow,
            name: aiWorkflowMeta.title,
            description: aiWorkflowMeta.description,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'AI Workflow Automation', path: AI_WAVE1_PATHS.workflow },
          ]),
          aiWorkflowServiceSchema(),
          faqPageSchema(aiWorkflowFaqs),
        ]}
      />

      <section className={styles.hero}>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                { label: 'AI Workflow Automation' },
              ]}
            />
            <p className={styles.kicker}>CRM workflow automation</p>
            <h1 className={styles.h1}>{aiWorkflowMeta.h1}</h1>
            <p className={styles.lede}>
              Automate business workflows with AI from the first web lead to the
              review request. Click a stage to see the trigger, the action, and
              who owns the step.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/book-a-call">Schedule a call</Button>
            </div>
          </div>
          <AiWave1Photo
            photo={aiWave1Photos.scheduler}
            caption="The next step is a booked slot, not a sticky note."
            priority
          />
        </div>
      </section>

      <section className={styles.answer}>
        <div className={styles.wrap}>
          <div className={styles.answerBox}>
            <p className={styles.answerLabel}>Direct answer</p>
            <p className={styles.answerText}>
              AI workflow automation connects the steps after a lead arrives:
              the lead is logged in your CRM, an SMS or email follow-up goes
              out, the calendar books the appointment, and a review request
              follows the job. Santa Barbara Marketing Co (SBMC) maps, builds,
              and runs these workflows for you, and your team keeps approval
              over sensitive messages.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>Trigger to action</p>
          <h2 className={styles.h2}>One lead, five visible steps.</h2>
          <p className={styles.sectionCopy}>
            Web lead, instant CRM logging, SMS or email follow-up, calendar
            booking, then a review request. Nothing hides inside a black box.
          </p>
          <WorkflowVisualizer />
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.photoSplit}`}>
          <div>
            <p className={styles.eyebrow}>Why workflows stall</p>
            <h2 className={styles.h2}>The form worked. The next step did not.</h2>
            <p className={styles.sectionCopy}>
              CRM workflow automation is the missing middle: log the lead,
              assign an owner, follow up, book, and close the loop. AI helps
              classify. People still approve exceptions.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/book-a-call">Schedule a call</Button>
            </div>
          </div>
          <AiWave1Photo
            photo={aiWave1Photos.owner}
            caption="A calendar on the wall is not a workflow."
          />
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={`${styles.wrap} ${styles.photoRow}`}>
          <AiWave1Photo photo={aiWave1Photos.restaurant} />
          <AiWave1Photo photo={aiWave1Photos.contractor} />
        </div>
      </section>

      <section className={styles.section} id="faq">
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>Questions</p>
          <h2 className={styles.h2}>AI workflow automation, answered plainly</h2>
          <AiWave1Faq items={aiWorkflowFaqs} />
        </div>
      </section>

      <AiWave1Related currentPath={AI_WAVE1_PATHS.workflow} />
      <AiWave1Close
        heading="Want the lead path mapped before anything is built?"
        copy="Schedule a call. We walk the current trigger, owner, and handoff."
      />
    </div>
  )
}
