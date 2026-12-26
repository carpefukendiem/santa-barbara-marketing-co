import Link from 'next/link'
import { Compass, PhoneCall, Search, Waypoints } from 'lucide-react'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { IntentNotes } from '@/components/seo/IntentNotes'
import { JsonLd } from '@/components/seo/JsonLd'
import { ChannelMixExplorer } from '@/components/strategy-flagship/ChannelMixExplorer'
import { StrategyFaq } from '@/components/strategy-flagship/StrategyFaq'
import { StrategyTimeline } from '@/components/strategy-flagship/StrategyTimeline'
import { VendorSwitcher } from '@/components/strategy-flagship/VendorSwitcher'
import {
  STRATEGY_PATH,
  proofStudies,
  strategyAnswer,
  strategyFaqs,
  strategyMeta,
} from '@/data/strategyFlagship'
import { pricingPlan } from '@/data/pricing'
import { officialNap } from '@/lib/pageNap'
import {
  breadcrumbSchema,
  faqPageSchema,
  serviceSchema,
  webPageSchema,
} from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'
import styles from './strategy.module.css'

export function StrategyFlagshipPage() {
  return (
    <div className={styles.page} data-strategy-flagship="">
      <JsonLd
        data={[
          webPageSchema({
            path: STRATEGY_PATH,
            name: strategyMeta.title,
            description: strategyMeta.description,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'Digital Marketing Strategy', path: STRATEGY_PATH },
          ]),
          serviceSchema({
            name: 'Digital Marketing Strategy',
            serviceType: 'Digital marketing strategy',
            description: strategyMeta.description,
            url: absoluteUrl(STRATEGY_PATH),
          }),
          faqPageSchema(strategyFaqs),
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
                { label: 'Services', href: '/services' },
                { label: 'Digital Marketing Strategy' },
              ]}
            />
            <p className={styles.kicker}>Santa Barbara digital marketing agency</p>
            <h1 className={styles.h1}>{strategyMeta.h1}</h1>
            <p className={styles.lede}>
              Internet marketing, web marketing, and online advertising only
              work when the website, Local SEO, Google Ads, and our CRM follow
              one 90-day sequence. We write that plan for Santa Barbara owners
              who need measurable leads, not another vendor.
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
          <ChannelMixExplorer />
        </div>
      </section>

      <section className={styles.answer}>
        <div className={styles.wrap}>
          <div className={styles.answerBox}>
            <p className={styles.answerLabel}>Direct answer</p>
            <p className={styles.answerText}>{strategyAnswer}</p>
          </div>
        </div>
      </section>

      <section className={styles.section} id="studio-work">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>The work</p>
            <h2 className={styles.h2}>What a growth strategy actually sequences</h2>
            <p className={styles.sectionCopy}>
              A Santa Barbara plan has to name the first channel, the leak in
              follow-up, and the work to postpone. Strategic branding here means
              the offer and the first screen, not a film that never takes a call.
            </p>
          </div>

          <div className={styles.bento}>
            <article className={`${styles.card} ${styles.span7}`}>
              <span className={styles.icon} aria-hidden="true">
                <Search size={18} />
              </span>
              <h3>Audit and keyword gap map</h3>
              <p>
                We search the way a resident and a visitor would. The gap map
                names who shows for the jobs you want in Santa Barbara, Goleta,
                and the cities you can actually serve.
              </p>
              <ul className={styles.schemaList}>
                <li>
                  <span>Maps and organic</span>
                  <code>Who already wins</code>
                </li>
                <li>
                  <span>Offer gaps</span>
                  <code>Jobs to stop naming</code>
                </li>
                <li>
                  <span>Phone path</span>
                  <code>Who answers</code>
                </li>
              </ul>
            </article>

            <article className={`${styles.card} ${styles.span5}`}>
              <span className={styles.icon} aria-hidden="true">
                <Compass size={18} />
              </span>
              <h3>Conversion architecture</h3>
              <p>
                The site has to take the call before ads or more content. Hours,
                the offer, and a tap target sit on the first phone screen.
              </p>
              <ul className={styles.schemaList}>
                <li>
                  <span>First screen</span>
                  <code>Call, hours, offer</code>
                </li>
                <li>
                  <span>Quote path</span>
                  <code>3 fields, one thumb</code>
                </li>
              </ul>
            </article>

            <article className={`${styles.card} ${styles.span5}`}>
              <span className={styles.icon} aria-hidden="true">
                <Waypoints size={18} />
              </span>
              <h3>Channel sequencing</h3>
              <p>
                Website, Local SEO, Google Ads, and social do not start on the
                same Monday. The plan says what to run, what to pause, and what
                to wait on.
              </p>
              <ul className={styles.schemaList}>
                <li>
                  <span>First 30 days</span>
                  <code>Audit and lock</code>
                </li>
                <li>
                  <span>Next 60 days</span>
                  <code>Ship, then measure</code>
                </li>
              </ul>
            </article>

            <article className={`${styles.card} ${styles.span7}`}>
              <span className={styles.icon} aria-hidden="true">
                <PhoneCall size={18} />
              </span>
              <h3>Live CRM attribution</h3>
              <p>
                Every form and missed call is captured in our CRM. A channel
                that cannot be measured does not get to be the hero of the plan.
              </p>
              <ul className={styles.schemaList}>
                <li>
                  <span>Quote form</span>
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

      <section className={styles.anatomy} id="vendor-switcher">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Operating model</p>
            <h2 className={styles.h2}>
              Scattered vendors versus one Santa Barbara growth system
            </h2>
            <p className={styles.sectionCopy}>
              Flip the switch. The difference is whether the site, the listing,
              the ads, and our CRM tell the same story.
            </p>
          </div>
          <VendorSwitcher />
        </div>
      </section>

      <section className={styles.section} id="ninety-day">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>90-day timeline</p>
            <h2 className={styles.h2}>A sequence you can inspect</h2>
            <p className={styles.sectionCopy}>
              Audit, ship, then measure. Reduced motion keeps every step
              visible.
            </p>
          </div>
          <StrategyTimeline />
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
                <h3>Google Ads Management</h3>
                <p className={styles.price}>$150/mo + ad spend</p>
                <p>
                  Search campaigns for hire-intent queries. You own the account.
                </p>
                <Link href="/santa-barbara-google-ads" className={styles.cardLink}>
                  View Google Ads
                </Link>
              </article>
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
            <h2 className={styles.h2}>Santa Barbara digital marketing strategy, answered plainly</h2>
          </div>
          <StrategyFaq />
        </div>
      </section>

      <div className={styles.related}>
        <div className={styles.wrap}>
          <IntentNotes path={STRATEGY_PATH} />
        </div>
      </div>

      <section className={styles.close}>
        <div className={styles.wrap}>
          <h2>Ready for a 90-day plan that can be measured?</h2>
          <p>
            Get started, or schedule a call. A person looks at the site, the
            listing, and the phone path first. {officialNap.streetAddress},{' '}
            {officialNap.addressLocality}, {officialNap.addressRegion}{' '}
            {officialNap.postalCode}. Hours {officialNap.hours}.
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
