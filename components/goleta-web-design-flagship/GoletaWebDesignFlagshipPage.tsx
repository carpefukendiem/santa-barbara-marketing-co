import Link from 'next/link'
import { Gauge, PhoneCall, Search, Smartphone } from 'lucide-react'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { IntentNotes } from '@/components/seo/IntentNotes'
import { JsonLd } from '@/components/seo/JsonLd'
import { BuildSwitcher } from '@/components/goleta-web-design-flagship/BuildSwitcher'
import { BuildTimeline } from '@/components/goleta-web-design-flagship/BuildTimeline'
import { ConversionPreviewer } from '@/components/goleta-web-design-flagship/ConversionPreviewer'
import { GoletaWebDesignFaq } from '@/components/goleta-web-design-flagship/GoletaWebDesignFaq'
import { SpeedVitalPills } from '@/components/goleta-web-design-flagship/SpeedVitalPills'
import {
  GOLETA_WEB_DESIGN_PATH,
  goletaWebDesignAnswer,
  goletaWebDesignFaqs,
  goletaWebDesignMeta,
  proofStudies,
} from '@/data/goletaWebDesignFlagship'
import { pricingPlan } from '@/data/pricing'
import { officialNap } from '@/lib/pageNap'
import {
  breadcrumbSchema,
  faqPageSchema,
  serviceSchema,
  webPageSchema,
} from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'
import styles from './goleta-web-design.module.css'

export function GoletaWebDesignFlagshipPage() {
  return (
    <div className={styles.page} data-goleta-web-design-flagship="">
      <JsonLd
        data={[
          webPageSchema({
            path: GOLETA_WEB_DESIGN_PATH,
            name: goletaWebDesignMeta.title,
            description: goletaWebDesignMeta.description,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Locations', path: '/service-areas' },
            { name: 'Goleta Web Design', path: GOLETA_WEB_DESIGN_PATH },
          ]),
          serviceSchema({
            name: 'Goleta Web Design',
            serviceType: 'Web Design',
            description: goletaWebDesignMeta.description,
            url: absoluteUrl(GOLETA_WEB_DESIGN_PATH),
          }),
          faqPageSchema(goletaWebDesignFaqs),
        ]}
      />

      <section className={styles.hero}>
        <div className={styles.ambient} aria-hidden="true">
          <div className={styles.mesh} />
          <div className={styles.dots} />
        </div>
        <div className={`${styles.wrap} ${styles.heroGrid}`}>
          <div>
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Locations', href: '/service-areas' },
                { label: 'Goleta Web Design' },
              ]}
            />
            <p className={styles.kicker}>Old Town, Hollister, Calle Real, UCSB, Isla Vista</p>
            <h1 className={styles.h1}>{goletaWebDesignMeta.h1}</h1>
            <p className={styles.lede}>
              Custom mobile-first websites for Goleta home services, Old Town
              auto and trades, and dental and wellness clinics. Local SEO
              architecture and our CRM turn a phone search into a call, a form,
              or a booked visit.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/get-started">Get started</Button>
              <Button href="/book-a-call" variant="secondary">
                Schedule a call
              </Button>
            </div>
            <ul className={styles.trust}>
              <li>No setup fee on Local Lead Plan</li>
              <li>24/7 Santa Barbara support</li>
              <li>30-day cancel anytime</li>
            </ul>
          </div>
          <ConversionPreviewer />
        </div>
      </section>

      <section className={styles.answer}>
        <div className={styles.wrap}>
          <div className={styles.answerBox}>
            <p className={styles.answerLabel}>Direct answer</p>
            <p className={styles.answerText}>{goletaWebDesignAnswer}</p>
          </div>
        </div>
      </section>

      <section className={styles.section} id="what-converts">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>The work</p>
            <h2 className={styles.h2}>What makes a Goleta site actually convert</h2>
            <p className={styles.sectionCopy}>
              A Goleta site that opens with Santa Barbara branding has already
              lost the resident who typed Goleta on purpose. The first screen
              has to name this city, load on a phone, and offer a tap.
            </p>
          </div>

          <div className={styles.bento}>
            <article className={`${styles.card} ${styles.span7}`}>
              <span className={styles.icon} aria-hidden="true">
                <Smartphone size={18} />
              </span>
              <h3>Mobile-first conversion architecture</h3>
              <p>
                Built for thumbs on Hollister and in Isla Vista. The first
                screen confirms the business, the hours, and a tap to call.
                Pretty that fails on a 390 pixel phone is unfinished.
              </p>
              <ul className={styles.schemaList}>
                <li>
                  <span>First screen</span>
                  <code>Call, hours, Goleta</code>
                </li>
                <li>
                  <span>Request path</span>
                  <code>3 fields, one thumb</code>
                </li>
                <li>
                  <span>Type</span>
                  <code>Readable outdoors</code>
                </li>
              </ul>
            </article>

            <article className={`${styles.card} ${styles.span5}`}>
              <span className={styles.icon} aria-hidden="true">
                <Search size={18} />
              </span>
              <h3>Technical SEO, local schema, and AI search from day 1</h3>
              <p>
                Titles, Goleta pages, and JSON-LD for LocalBusiness, Service,
                and FAQPage ship with the build so Google and AI assistants can
                cite the same entity.
              </p>
              <ul className={styles.schemaList}>
                <li>
                  <span>Business entity</span>
                  <code>LocalBusiness</code>
                </li>
                <li>
                  <span>Offer</span>
                  <code>Service</code>
                </li>
                <li>
                  <span>Buyer questions</span>
                  <code>FAQPage</code>
                </li>
              </ul>
            </article>

            <article className={`${styles.card} ${styles.span5}`}>
              <span className={styles.icon} aria-hidden="true">
                <PhoneCall size={18} />
              </span>
              <h3>Full CRM and instant lead routing</h3>
              <p>
                Every form and missed call is captured automatically in our CRM.
                Follow-up does not depend on someone noticing an inbox later
                that night.
              </p>
              <ul className={styles.schemaList}>
                <li>
                  <span>Request form</span>
                  <code>Routed to our CRM</code>
                </li>
                <li>
                  <span>Missed call</span>
                  <code>Text back path</code>
                </li>
                <li>
                  <span>History</span>
                  <code>One full CRM</code>
                </li>
              </ul>
            </article>

            <article className={`${styles.card} ${styles.span7}`}>
              <span className={styles.icon} aria-hidden="true">
                <Gauge size={18} />
              </span>
              <h3>Speed and Core Web Vitals</h3>
              <p>
                Interactive build targets for LCP, CLS, mobile tap targets, and
                edge hosting. These are the standards we design to, not a client
                scorecard.
              </p>
              <SpeedVitalPills />
            </article>

            <article className={`${styles.card} ${styles.span12}`}>
              <h3>Shipped local proof</h3>
              <p>
                Real client sites live on the work page. Numbers appear only
                when they are already on file.
              </p>
              <div className={styles.proofGrid}>
                {proofStudies.map((study) => (
                  <Link key={study.slug} href={study.href} className={styles.proofCard}>
                    <strong>{study.client}</strong>
                    <span>{study.place}</span>
                    <p>{study.summary}</p>
                  </Link>
                ))}
              </div>
              <Link href="/work" className={styles.cardLink}>
                See all work
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.anatomy} id="build-switcher">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Build anatomy</p>
            <h2 className={styles.h2}>Slow DIY template versus a custom Goleta build</h2>
            <p className={styles.sectionCopy}>
              Flip the switch. The difference is whether Call, the form, and the
              schema sit on the first screen.
            </p>
          </div>
          <BuildSwitcher />
        </div>
      </section>

      <section className={styles.section} id="build-process">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Process</p>
            <h2 className={styles.h2}>A build sequence you can inspect</h2>
            <p className={styles.sectionCopy}>
              Discovery, custom design, then launch with schema, CRM, and care.
              Reduced motion keeps every step visible.
            </p>
          </div>
          <BuildTimeline />
        </div>
      </section>

      <section className={styles.section} id="pricing">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Scope</p>
            <h2 className={styles.h2}>Transparent pricing</h2>
            <p className={styles.sectionCopy}>
              Start with the full plan, or buy the standalone piece you actually
              need. No setup fee on The Local Lead Plan.
            </p>
          </div>
          <div className={styles.pricing}>
            <article className={`${styles.priceCard} ${styles.priceCardFeatured}`}>
              <h3>{pricingPlan.name}</h3>
              <p className={styles.price}>
                ${pricingPlan.monthlyAmount}/mo or ${pricingPlan.annualAmount}/yr
              </p>
              <p>
                Custom website design and build, local SEO, Google Business
                Profile, full CRM, managed hosting, and ongoing updates. Cancel
                anytime with 30-day written notice.
              </p>
              <ul>
                <li>Custom website built to take the call on a phone</li>
                <li>Local SEO and Google Business Profile</li>
                <li>Full CRM, hosting, and ongoing updates</li>
              </ul>
              <div className={styles.ctaRow}>
                <Button href="/get-started">Get started</Button>
                <Button href="/pricing" variant="ghost" tone="dark">
                  See pricing
                </Button>
              </div>
            </article>
            <div className={styles.standalones}>
              <article className={styles.priceCard}>
                <h3>Managed Website Hosting</h3>
                <p className={styles.price}>$40/mo</p>
                <p>
                  SSL, backups, monitoring, DNS care, and a local team to call.
                </p>
                <Link href="/services/website-hosting" className={styles.cardLink}>
                  View hosting
                </Link>
              </article>
              <article className={styles.priceCard}>
                <h3>Technical Setup, The Works</h3>
                <p className={styles.price}>$400 one-time</p>
                <p>
                  GA4, Search Console, Meta Pixel, conversion tags, and Tag
                  Manager in accounts you own.
                </p>
                <Link href="/services/technical-setup" className={styles.cardLink}>
                  View The Works
                </Link>
              </article>
              <article className={styles.priceCard}>
                <h3>Local SEO Technical Optimization</h3>
                <p className={styles.price}>$500 one-time</p>
                <p>
                  Crawl, metadata, speed, local schema, and a written report of
                  every fix.
                </p>
                <Link
                  href="/services/local-seo-technical-optimization"
                  className={styles.cardLink}
                >
                  View the $500 report
                </Link>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="faq">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Questions</p>
            <h2 className={styles.h2}>Goleta web design, answered plainly</h2>
          </div>
          <GoletaWebDesignFaq />
        </div>
      </section>

      <div className={styles.related}>
        <div className={styles.wrap}>
          <IntentNotes path={GOLETA_WEB_DESIGN_PATH} />
        </div>
      </div>

      <section className={styles.close}>
        <div className={styles.wrap}>
          <h2>Ready for a Goleta site that takes the call?</h2>
          <p>
            Get started, or schedule a call. A person looks at your current site
            first. {officialNap.streetAddress}, {officialNap.addressLocality},{' '}
            {officialNap.addressRegion} {officialNap.postalCode}. Hours{' '}
            {officialNap.hours}.
          </p>
          <div className={styles.ctaRow}>
            <Button href="/get-started">Get started</Button>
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
