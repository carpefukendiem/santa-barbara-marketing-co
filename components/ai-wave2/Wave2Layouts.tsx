import Link from 'next/link'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import type { AiWave2PageContent } from '@/content/ai-wave2/types'
import {
  LAW_BODY5_CREDIT,
  VENTURA_PHOTO_CREDIT,
  wave2Photos,
  type Wave2PhotoSet,
} from '@/content/ai-wave2/photos'
import { AiWave2Interactive } from './AiWave2Interactive'
import { sectionById, Wave2Copy } from './Wave2Copy'
import { Wave2Photo } from './Wave2Photo'
import { Wave2Reveal } from './Wave2Reveal'
import styles from './wave2-layouts.module.css'

function photosFor(page: AiWave2PageContent): Wave2PhotoSet {
  const photos = wave2Photos(page.slug)
  if (!photos) {
    throw new Error(`Missing photos for ${page.slug}`)
  }
  return photos
}

function Crumbs({
  page,
  light = false,
}: {
  page: AiWave2PageContent
  light?: boolean
}) {
  return (
    <Breadcrumbs
      light={light}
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
  )
}

function HeroText({
  page,
  trust,
  light = false,
}: {
  page: AiWave2PageContent
  trust?: readonly string[]
  light?: boolean
}) {
  return (
    <div>
      <Crumbs page={page} light={light} />
      <p className={styles.kicker}>{page.kicker}</p>
      <h1 className={styles.h1}>{page.h1}</h1>
      <p className={styles.lede}>{page.lede}</p>
      <div className={styles.ctaRow}>
        <Button href={page.ctaHref}>{page.ctaLabel}</Button>
      </div>
      {trust ? (
        <ul className={styles.trust}>
          {trust.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

function QuickAnswer({ page }: { page: AiWave2PageContent }) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <aside className={styles.callout}>
          <p className={styles.calloutLabel}>{page.quickAnswerLabel}</p>
          <p className={styles.body}>{page.quickAnswer}</p>
        </aside>
      </div>
    </section>
  )
}

function CrmRecord({
  fields,
}: {
  fields: readonly string[]
}) {
  return (
    <dl className={styles.crm}>
      {fields.map((field) => (
        <div key={field}>
          <dt>{field}</dt>
          <dd>{field}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Wave2Hero({ page }: { page: AiWave2PageContent }) {
  switch (page.id) {
    case 'home-services': {
      const photos = photosFor(page)
      return (
        <section className={styles.hero}>
          <div className={`${styles.wrap} ${styles.heroSplit}`}>
            <HeroText
              page={page}
              trust={[
                'Greets callers in your company name',
                'Logs intake in our CRM',
                'Pages on-call for emergencies',
              ]}
            />
            <div className={styles.overlayHost}>
              <Wave2Photo
                photo={photos.hero}
                slot="hero"
                sizes="(min-width: 900px) 540px, 100vw"
                priority
                frame="hero"
                objectPosition="center"
              />
              <p className={`${styles.overlayCard} ${styles.float}`}>
                8:42 p.m. · No heat · Address captured · Morning window held
              </p>
            </div>
          </div>
        </section>
      )
    }
    case 'dental-med-spa': {
      const photos = photosFor(page)
      return (
        <section className={styles.hero}>
          <div className={`${styles.wrap} ${styles.heroDental}`}>
            <HeroText page={page} />
            <div className={styles.overlayHost}>
              <Wave2Photo
                photo={photos.hero}
                slot="hero"
                sizes="(min-width: 900px) 480px, 100vw"
                priority
                frame="arch"
                objectPosition="35% center"
              />
              <p className={`${styles.chip} ${styles.float}`}>
                New patient inquiry · Consult request received · Front desk notified
              </p>
            </div>
          </div>
        </section>
      )
    }
    case 'law-firm': {
      const photos = photosFor(page)
      return (
        <section className={styles.hero}>
          <div className={`${styles.wrap} ${styles.heroLaw}`}>
            <div className={styles.lawPanel}>
              <HeroText page={page} />
            </div>
            <div className={styles.overlayHost}>
              <Wave2Photo
                photo={photos.hero}
                slot="hero"
                sizes="(min-width: 900px) 720px, 100vw"
                priority
                frame="wide"
                objectPosition="center"
              />
              <p className={`${styles.overlayCard} ${styles.float}`}>
                Prospective client call · Intake details captured · Consultation requested
              </p>
            </div>
          </div>
        </section>
      )
    }
    case 'auto-repair': {
      const photos = photosFor(page)
      return (
        <section className={styles.heroAuto}>
          <div className={styles.autoPanel}>
            <HeroText page={page} light />
          </div>
          <div className={styles.overlayHost}>
            <Wave2Photo
              photo={photos.hero}
              slot="hero"
              sizes="(min-width: 900px) 58vw, 100vw"
              priority
              frame="wide"
            />
            <p className={`${styles.overlayCard} ${styles.float}`}>
              Driver call · Brake noise · Drop-off window held
            </p>
          </div>
        </section>
      )
    }
    case 'ventura': {
      const photos = photosFor(page)
      return (
        <section className={styles.hero}>
          <div className={styles.wrap}>
            <HeroText page={page} />
          </div>
          <div className={styles.overlayHost}>
            <Wave2Photo
              photo={photos.hero}
              slot="hero"
              sizes="100vw"
              priority
              frame="ventura"
            />
            <p className={styles.locationLabel}>Ventura Pier, Ventura, CA</p>
          </div>
        </section>
      )
    }
    case 'compare-resource':
      return (
        <section className={styles.hero}>
          <div className={styles.wrap}>
            <HeroText page={page} />
          </div>
        </section>
      )
    default: {
      const exhaustive: never = page.id
      return exhaustive
    }
  }
}

function HomeBody({ page }: { page: AiWave2PageContent }) {
  const photos = photosFor(page)
  const why = sectionById(page, 'why-home-service-calls-go-unanswered')
  const handles = sectionById(
    page,
    'what-an-ai-receptionist-handles-for-hvac-plumbing-and-electrical-companies',
  )
  const emergency = sectionById(page, 'emergency-calls-and-the-on-call-handoff')
  const steps = sectionById(page, 'how-it-works-step-by-step')
  const trades = sectionById(page, 'trade-by-trade-hvac-plumbing-and-electrical-use-cases')
  const crm = sectionById(page, 'where-the-details-land-our-crm-and-follow-up')
  const setup = sectionById(page, 'white-glove-done-for-you-setup')
  const limits = sectionById(page, 'what-the-ai-receptionist-does-not-do')

  return (
    <>
      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <Wave2Reveal>
            <Wave2Photo
              photo={photos['body-4']}
              slot="body-4"
              sizes="(min-width: 900px) 420px, 100vw"
              frame="portrait"
            />
          </Wave2Reveal>
          <div>
            <Wave2Copy page={page} section={why} />
            <div className={styles.scenarioStack}>
              {[
                ['Tech on a rooftop unit', 'The phone rings while both hands are on the equipment.'],
                ['Plumber under a sink', 'A leak call arrives while the tech is already on a job.'],
                ['Electrician in a panel', 'The caller needs an answer before anyone can step away.'],
              ].map(([title, caption], index) => (
                <Wave2Reveal key={title} delay={index * 60}>
                  <article className={styles.scenario}>
                    <h3 className={styles.h3}>{title}</h3>
                    <p>{caption}</p>
                  </article>
                </Wave2Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={{ ...handles, subsections: [] }} />
          <div className={styles.cardGrid4}>
            {handles.subsections.map((item, index) => (
              <Wave2Reveal key={item.heading} delay={index * 60}>
                <article className={styles.card}>
                  <h3 className={styles.h3}>{item.heading}</h3>
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </article>
              </Wave2Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.darkBand}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <Wave2Photo
            photo={photos['body-5']}
            slot="body-5"
            sizes="(min-width: 900px) 420px, 100vw"
            frame="portrait"
          />
          <div>
            <Wave2Copy page={page} section={emergency} />
            <div className={styles.flow}>
              <p className={styles.flowNode}>Caller describes problem</p>
              <p className={styles.flowNode}>Emergency keyword: page on-call</p>
              <p className={styles.flowNode}>Routine: hold a morning window</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2 className={styles.h2}>{steps.heading}</h2>
          <div className={`${styles.stepRail} ${styles.horizontal}`}>
            {steps.steps.map((step, index) => (
              <article key={step.lead} className={styles.stepItem}>
                <span className={styles.stepNum}>{index + 1}</span>
                <p className={styles.body}>
                  <strong>{step.lead}</strong> {step.text}
                </p>
              </article>
            ))}
          </div>
          <CrmRecord fields={['Name', 'Address', 'Job type', 'Urgency', 'Next step']} />
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2 className={styles.h2}>{trades.heading}</h2>
          <div className={styles.tradeGrid}>
            {trades.subsections.map((item, index) => {
              const panels = [
                {
                  slot: 'body-1' as const,
                  questions: 'Is the home without heat or cooling? What type of system is installed?',
                },
                {
                  slot: 'body-2' as const,
                  questions: 'Where is the water, and can it be shut off? What is the service address?',
                },
                {
                  slot: 'body-3' as const,
                  questions: 'What stopped working? Are there sparks, heat, or a burning smell?',
                },
              ]
              const panel = panels[index] ?? {
                slot: 'body-1' as const,
                questions: 'Is the home without heat or cooling? What type of system is installed?',
              }
              return (
                <article key={item.heading}>
                  <Wave2Photo
                    photo={photos[panel.slot]}
                    slot={panel.slot}
                    sizes="(min-width: 900px) 340px, 100vw"
                    frame="landscape"
                    caption={panel.questions}
                  />
                  <h3 className={styles.h3}>{item.heading}</h3>
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph} className={styles.body}>
                      {paragraph}
                    </p>
                  ))}
                </article>
              )
            })}
          </div>
          {page.interactive ? <AiWave2Interactive interactive={page.interactive} /> : null}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={crm} />
          <div className={styles.recordSplit}>
            <div className={styles.callCard}>
              <p className={styles.calloutLabel}>Call card</p>
              <p className={styles.body}>Name</p>
              <p className={styles.body}>Callback</p>
              <p className={styles.body}>Job type</p>
            </div>
            <div className={styles.connector} aria-hidden="true" />
            <CrmRecord fields={['Name', 'Address', 'Job type', 'Urgency', 'Next step']} />
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={setup} />
          <ul className={styles.checklist}>
            <li>Scripts written with your team</li>
            <li>Emergency keywords set</li>
            <li>Call path connected</li>
            <li>Handoff tested before launch</li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={limits} />
          <div className={styles.handles}>
            <article className={styles.card}>
              <h3 className={styles.h3}>Handles</h3>
              <p>Greeting, intake, booking or a morning window, and the CRM record.</p>
            </article>
            <article className={styles.card}>
              <h3 className={styles.h3}>Hands off</h3>
              <p>Diagnosis, unpublished prices, arrival promises, and anything off script.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}

function DentalBody({ page }: { page: AiWave2PageContent }) {
  const photos = photosFor(page)
  const front = sectionById(page, 'the-front-desk-is-doing-three-jobs-at-once')
  const tasks = sectionById(page, 'front-desk-tasks-ai-can-take-off-the-pile')
  const dental = sectionById(page, 'dental-offices-new-patients-hygiene-visits-and-urgent-calls')
  const spa = sectionById(page, 'med-spas-consultation-requests-and-discreet-follow-up')
  const privacy = sectionById(page, 'privacy-discretion-and-your-office-policies')
  const setup = sectionById(page, 'how-setup-works-for-your-practice')
  const glove = sectionById(page, 'white-glove-done-for-you-with-your-team-in-control')

  return (
    <>
      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={front} />
          <Wave2Photo
            photo={photos['body-1']}
            slot="body-1"
            sizes="100vw"
            frame="banner"
            objectPosition="center"
          />
          <ol className={styles.timeline}>
            {['Check-in', 'Phone ringing', 'Consult form arriving', 'Checkout'].map((item) => (
              <li key={item} className={styles.timelineItem}>
                <span className={styles.dot} />
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2 className={styles.h2}>{tasks.heading}</h2>
          <div className={styles.cardGrid5}>
            {tasks.subsections.map((item, index) => (
              <Wave2Reveal key={item.heading} delay={index * 60}>
                <article className={styles.tile}>
                  <h3 className={styles.h3}>{item.heading}</h3>
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </article>
              </Wave2Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <Wave2Photo
            photo={photos['body-2']}
            slot="body-2"
            sizes="(min-width: 900px) 520px, 100vw"
          />
          <div>
            <Wave2Copy page={page} section={dental} />
            <div className={styles.card}>
              <p>New or existing patient?</p>
              <p>What type of visit?</p>
              <p>Are you in pain?</p>
              <p>Escalate to Front desk</p>
            </div>
            {page.interactive ? <AiWave2Interactive interactive={page.interactive} /> : null}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <div>
            <Wave2Copy page={page} section={spa} />
            <div className={styles.card}>
              <p className={styles.calloutLabel}>Consultation request</p>
              <p>Hours, location, and how to book</p>
              <p>Neutral follow-up, no treatment names</p>
            </div>
          </div>
          <Wave2Photo
            photo={photos['body-3']}
            slot="body-3"
            sizes="(min-width: 900px) 420px, 100vw"
            frame="portrait"
          />
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <Wave2Photo
            photo={photos['body-4']}
            slot="body-4"
            sizes="(min-width: 900px) 520px, 100vw"
          />
          <div>
            <Wave2Copy page={page} section={privacy} />
            <ul className={styles.checklist}>
              <li>Intake questions stay narrow</li>
              <li>Forms avoid extra health details</li>
              <li>Access limited to what the job needs</li>
              <li>Transcripts and logs stay available to you</li>
              <li>Your office decides what the AI may ask, say, and store</li>
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2 className={styles.h2}>{setup.heading}</h2>
          <div className={`${styles.stepRail} ${styles.horizontal}`}>
            {setup.steps.map((step, index) => (
              <article key={step.lead} className={styles.stepItem}>
                <span className={styles.stepNum}>{index + 1}</span>
                <p className={styles.body}>
                  <strong>{step.lead}</strong> {step.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <Wave2Photo
            photo={photos['body-5']}
            slot="body-5"
            sizes="(min-width: 900px) 520px, 100vw"
            caption="Your team stays in control of every exception."
          />
          <Wave2Copy page={page} section={glove} />
        </div>
      </section>
    </>
  )
}

function LawBody({ page }: { page: AiWave2PageContent }) {
  const photos = photosFor(page)
  const wait = sectionById(page, 'prospective-clients-rarely-wait-for-a-callback')
  const handles = sectionById(page, 'what-ai-handles-at-the-intake-stage')
  const limits = sectionById(page, 'clear-limits-intake-only-never-legal-advice')
  const routing = sectionById(page, 'routing-by-practice-area-and-urgency')
  const path = sectionById(page, 'from-first-contact-to-consultation-the-intake-path')
  const confidential = sectionById(page, 'confidentiality-and-discretion')
  const setup = sectionById(page, 'white-glove-done-for-you-setup-for-your-firm')

  return (
    <>
      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <Wave2Photo
            photo={photos['body-1']}
            slot="body-1"
            sizes="(min-width: 900px) 520px, 100vw"
          />
          <div>
            <Wave2Copy page={page} section={wait} />
            <div className={styles.flow}>
              <p className={styles.card}>Phone call during a hearing</p>
              <p className={styles.card}>Website form at 9 p.m.</p>
              <p className={styles.card}>Intake captured and routed to staff</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <Wave2Photo
            photo={photos['body-2']}
            slot="body-2"
            sizes="(min-width: 900px) 380px, 100vw"
            frame="portrait"
          />
          <div>
            <h2 className={styles.h2}>{handles.heading}</h2>
            <div className={styles.scenarioStack}>
              {handles.subsections.map((item) => (
                <article key={item.heading} className={styles.card}>
                  <h3 className={styles.h3}>{item.heading}</h3>
                  {item.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.darkBand}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={limits} />
          <div className={styles.handles}>
            <article className={styles.card}>
              <h3 className={styles.h3}>The AI can</h3>
              <p>Greet, collect approved intake details, and offer a next step.</p>
            </article>
            <article className={styles.card}>
              <h3 className={styles.h3}>The AI never</h3>
              <p>Give legal advice, interpret the law, or comment on the merits of a matter.</p>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={routing} />
          <div className={styles.cardGrid4}>
            {[
              'Practice area A staff',
              'Practice area B staff',
              'Flag for urgent review',
              'Outside practice: approved polite reply',
            ].map((item) => (
              <p key={item} className={styles.card}>
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <div>
            <h2 className={styles.h2}>{path.heading}</h2>
            <ol className={styles.plainSteps}>
              {path.steps.map((step, index) => (
                <li key={step.lead}>
                  <strong>{step.lead}</strong> {step.text}
                  {index === 2 ? (
                    <CrmRecord
                      fields={['Name', 'Callback', 'Matter type', 'Preferred time', 'Next step']}
                    />
                  ) : null}
                </li>
              ))}
            </ol>
            {page.interactive ? <AiWave2Interactive interactive={page.interactive} /> : null}
          </div>
          <Wave2Photo
            photo={photos['body-3']}
            slot="body-3"
            sizes="(min-width: 900px) 480px, 100vw"
          />
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={confidential} />
          <Wave2Photo
            photo={photos['body-4']}
            slot="body-4"
            sizes="100vw"
            frame="wide"
            caption="Collect only what intake needs."
          />
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <Wave2Photo
            photo={photos['body-5']}
            slot="body-5"
            sizes="(min-width: 900px) 520px, 100vw"
            objectPosition="62% center"
            credit={LAW_BODY5_CREDIT}
          />
          <div>
            <Wave2Copy page={page} section={setup} />
            <ul className={styles.checklist}>
              <li>Scripts written with your team</li>
              <li>Routing and escalation rules set</li>
              <li>Call and form paths connected</li>
              <li>Tested before launch</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

function AutoBody({ page }: { page: AiWave2PageContent }) {
  const photos = photosFor(page)
  const counter = sectionById(page, 'the-counter-the-bay-and-the-ringing-phone')
  const calls = sectionById(page, 'calls-and-requests-ai-can-handle-at-the-shop')
  const status = sectionById(page, 'repair-status-questions-and-towing-calls')
  const collision = sectionById(page, 'collision-shops-estimates-insurance-questions-and-photos')
  const flow = sectionById(page, 'how-a-driver-inquiry-moves-through-your-shop')
  const setup = sectionById(page, 'white-glove-done-for-you-setup-for-your-shop')
  const team = sectionById(page, 'what-stays-with-your-team')

  return (
    <>
      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <Wave2Photo
            photo={photos['body-1']}
            slot="body-1"
            sizes="(min-width: 900px) 380px, 100vw"
            frame="portrait"
          />
          <div>
            <Wave2Copy page={page} section={counter} />
            <div className={styles.ticket}>
              <p>Customer at counter</p>
              <p>Phone ringing</p>
              <p>Estimate form from website</p>
            </div>
            {page.interactive ? <AiWave2Interactive interactive={page.interactive} /> : null}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2 className={styles.h2}>{calls.heading}</h2>
          <Wave2Photo
            photo={photos['body-2']}
            slot="body-2"
            sizes="100vw"
            frame="banner"
          />
          <div className={styles.cardGrid5}>
            {calls.subsections.map((item) => (
              <article key={item.heading} className={styles.tile}>
                <h3 className={styles.h3}>{item.heading}</h3>
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <div>
            <Wave2Copy page={page} section={status} />
            <div className={styles.handles}>
              <article className={styles.card}>
                <h3 className={styles.h3}>Repair status</h3>
                <p>Log the question. Your service writer sends the real update.</p>
              </article>
              <article className={styles.card}>
                <h3 className={styles.h3}>Towing calls</h3>
                <p>Flag a vehicle that cannot be driven for your team.</p>
              </article>
            </div>
          </div>
          <Wave2Photo
            photo={photos['body-3']}
            slot="body-3"
            sizes="(min-width: 900px) 520px, 100vw"
            frame="wide"
          />
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <Wave2Photo
            photo={photos['body-4']}
            slot="body-4"
            sizes="(min-width: 900px) 520px, 100vw"
          />
          <div>
            <Wave2Copy page={page} section={collision} />
            <dl className={styles.crm}>
              {['Vehicle', 'Damage described', 'Contact', 'Routed to estimator'].map((field) => (
                <div key={field}>
                  <dt>{field}</dt>
                  <dd>{field}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2 className={styles.h2}>{flow.heading}</h2>
          <div className={styles.workOrder}>
            <ol className={styles.plainSteps}>
              {flow.steps.map((step, index) => (
                <li key={step.lead}>
                  <strong>
                    {index + 1}. {step.lead}
                  </strong>{' '}
                  {step.text}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <Wave2Photo
            photo={photos['body-5']}
            slot="body-5"
            sizes="(min-width: 900px) 380px, 100vw"
            frame="portrait"
          />
          <div>
            <Wave2Copy page={page} section={setup} />
            <ul className={styles.checklist}>
              <li>Call scripts written with your team</li>
              <li>Booking rules set</li>
              <li>Phone and form paths connected</li>
              <li>Handoff tested before launch</li>
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={team} />
          <div className={styles.handles}>
            <article className={styles.card}>
              <h3 className={styles.h3}>AI handles</h3>
              <p>Answering, intake, drop-off windows, and the written record.</p>
            </article>
            <article className={styles.card}>
              <h3 className={styles.h3}>Your team handles</h3>
              <p>Diagnosis, estimates, extra work, and insurance conversations.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}

function VenturaBody({ page }: { page: AiWave2PageContent }) {
  const photos = photosFor(page)
  const serve = sectionById(page, 'ventura-businesses-serve-customers-who-call-when-they-are-ready')
  const services = sectionById(page, 'ai-services-ventura-businesses-can-use')
  const neighborhoods = sectionById(page, 'how-ventura-s-neighborhoods-shape-the-first-workflow')
  const industries = sectionById(page, 'ventura-industries-we-can-set-up-ai-workflows-for')
  const team = sectionById(page, 'working-with-a-santa-barbara-team-from-ventura')
  const start = sectionById(page, 'how-a-ventura-ai-project-gets-started')
  const glove = sectionById(page, 'white-glove-done-for-you-with-people-in-control')
  const strip = [
    ['body-1', 'Midtown and Main Street'],
    ['body-2', 'Ventura Pier and beach'],
    ['body-3', 'Ventura Harbor'],
    ['body-4', 'East End'],
  ] as const

  return (
    <>
      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={serve} />
          <div className={styles.neighborhoodStrip}>
            {strip.map(([slot, label]) => (
              <Wave2Photo
                key={slot}
                photo={photos[slot]}
                slot={slot}
                sizes="(min-width: 900px) 260px, 80vw"
                frame="landscape"
                caption={label}
              />
            ))}
          </div>
          <p className={styles.credit}>{VENTURA_PHOTO_CREDIT}</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2 className={styles.h2}>{services.heading}</h2>
          <div className={styles.cardGrid4}>
            {services.subsections.map((item) => (
              <article key={item.heading} className={styles.card}>
                <h3 className={styles.h3}>{item.heading}</h3>
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={{ ...neighborhoods, subsections: [] }} />
          <div className={styles.tradeGrid}>
            {neighborhoods.subsections.map((item) => (
              <article key={item.heading} className={styles.typeCard}>
                <h3 className={styles.h3}>{item.heading}</h3>
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={styles.body}>
                    {paragraph}
                  </p>
                ))}
                <p className={styles.caption}>Typical first workflow</p>
              </article>
            ))}
          </div>
          {page.interactive ? <AiWave2Interactive interactive={page.interactive} /> : null}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={industries} />
          <p className={styles.body}>
            <Link href="/services/ai-receptionist-home-services">AI receptionist for home services</Link>
            {', '}
            <Link href="/services/ai-auto-repair-shops">AI for auto repair and collision shops</Link>
            {', '}
            <Link href="/services/ai-dental-med-spa">AI automation for dental offices and med spas</Link>
            {', '}
            <Link href="/services/ai-law-firm-intake">AI for law firms</Link>
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={team} />
          <svg className={styles.map} viewBox="0 0 640 180" role="img" aria-label="101 coast from Santa Barbara to Ventura">
            <path d="M40 120 C 160 40, 280 150, 420 80 S 600 110, 600 110" fill="none" stroke="#2F6F7E" strokeWidth="4" />
            <circle cx="120" cy="78" r="8" fill="#B5613F" />
            <text x="136" y="74" fontSize="16" fill="#0B1F33">
              SBMC office: Santa Barbara
            </text>
            <text x="430" y="128" fontSize="16" fill="#0B1F33">
              Serving Ventura businesses
            </text>
          </svg>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2 className={styles.h2}>{start.heading}</h2>
          <ol className={styles.plainSteps}>
            {start.steps.map((step) => (
              <li key={step.lead}>
                <strong>{step.lead}</strong> {step.text}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.twoCol}`}>
          <Wave2Photo
            photo={photos['body-5']}
            slot="body-5"
            sizes="(min-width: 900px) 520px, 100vw"
            caption="Your team approves every script."
          />
          <Wave2Copy page={page} section={glove} />
        </div>
      </section>
    </>
  )
}

function CompareBody({ page }: { page: AiWave2PageContent }) {
  const two = sectionById(page, 'two-ways-to-cover-the-calls-your-team-misses')
  const table = sectionById(page, 'side-by-side-comparison')
  const records = sectionById(page, 'records-transcripts-and-follow-up')
  const cost = sectionById(page, 'cost-structure-what-to-compare-without-guessing')
  const human = sectionById(page, 'when-a-human-answering-service-is-the-better-fit')
  const ai = sectionById(page, 'when-an-ai-receptionist-is-the-better-fit')
  const both = sectionById(page, 'using-both-together')
  const checklist = sectionById(page, 'a-simple-decision-checklist')

  return (
    <>
      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2 className={styles.h2}>{two.heading}</h2>
          <p className={styles.body}>{two.paragraphs[0]}</p>
          <div className={styles.equalCards}>
            <article className={`${styles.card} ${styles.humanCard}`}>
              <h3 className={styles.h3}>Human answering service</h3>
              <p>{two.paragraphs[1]}</p>
            </article>
            <article className={`${styles.card} ${styles.aiCard}`}>
              <h3 className={styles.h3}>AI receptionist</h3>
              <p>{two.paragraphs[2]}</p>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2 className={styles.h2}>{table.heading}</h2>
          {table.table ? (
            <>
              <table className={styles.compareTable}>
                <thead>
                  <tr>
                    {table.table.headers.map((header) => (
                      <th key={header}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.table.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell) => (
                        <td key={cell}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className={styles.stackRows}>
                {table.table.rows.map((row) => (
                  <article key={row[0]} className={styles.stackRow}>
                    <h3>{row[0]}</h3>
                    <p className={styles.aiCell}>AI receptionist: {row[1]}</p>
                    <p className={styles.humanCell}>Human answering service: {row[2]}</p>
                  </article>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </section>

      {[
        'coverage-nights-weekends-and-busy-hours',
        'intake-quality-and-consistency',
        'booking-and-the-next-step-for-the-caller',
        'handoffs-emergencies-and-calls-that-need-a-person',
      ].map((id) => (
        <section key={id} className={styles.section}>
          <div className={styles.wrap}>
            <Wave2Copy page={page} section={sectionById(page, id)} />
          </div>
        </section>
      ))}

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={records} />
          <div className={styles.recordSplit}>
            <article className={`${styles.card} ${styles.aiCard}`}>
              <h3 className={styles.h3}>CRM transcript excerpt</h3>
              <p>Contact, intake details, and transcript logged for follow-up.</p>
            </article>
            <article className={`${styles.card} ${styles.humanCard}`}>
              <h3 className={styles.h3}>Message slip</h3>
              <p>A written message your team can act on, same weight as the CRM record.</p>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={cost} />
          <ul className={styles.checklist}>
            <li>Questions to ask any provider</li>
            <li>Is billing monthly, per minute, per call, or a mix?</li>
            <li>Are after-hours or overflow calls billed differently?</li>
            <li>What do setup, changes, and ongoing service include?</li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.fitCards}`}>
          <article className={`${styles.card} ${styles.humanCard}`}>
            <Wave2Copy page={page} section={human} />
          </article>
          <article className={`${styles.card} ${styles.aiCard}`}>
            <Wave2Copy page={page} section={ai} />
          </article>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={both} />
          <div className={styles.flow}>
            <p className={`${styles.card} ${styles.aiCard}`}>AI handles routine intake</p>
            <p className={`${styles.card} ${styles.humanCard}`}>Person handles sensitive or complex calls</p>
            <p className={styles.card}>Logged in our CRM</p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy page={page} section={checklist} />
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <Wave2Copy
            page={page}
            section={sectionById(page, 'how-santa-barbara-marketing-co-sets-up-an-ai-receptionist')}
          />
        </div>
      </section>
    </>
  )
}

export function Wave2Body({ page }: { page: AiWave2PageContent }) {
  switch (page.id) {
    case 'home-services':
      return <HomeBody page={page} />
    case 'dental-med-spa':
      return <DentalBody page={page} />
    case 'law-firm':
      return <LawBody page={page} />
    case 'auto-repair':
      return <AutoBody page={page} />
    case 'ventura':
      return <VenturaBody page={page} />
    case 'compare-resource':
      return <CompareBody page={page} />
    default: {
      const exhaustive: never = page.id
      return exhaustive
    }
  }
}

export function Wave2QuickAnswer({ page }: { page: AiWave2PageContent }) {
  return <QuickAnswer page={page} />
}
