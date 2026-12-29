import Link from 'next/link'
import { MapPinned, Quote, Search, Star, Waypoints } from 'lucide-react'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { IntentNotes } from '@/components/seo/IntentNotes'
import { JsonLd } from '@/components/seo/JsonLd'
import { ExecutionTimeline } from '@/components/local-seo/ExecutionTimeline'
import { LocalSeoFaq } from '@/components/local-seo/LocalSeoFaq'
import {
  LocalSeoBodyPhoto,
  LocalSeoHeroPhoto,
  localSeoPhotos,
} from '@/components/local-seo/LocalSeoPhotos'
import { NapLockPills } from '@/components/local-seo/NapLockPills'
import { RankGridExplorer } from '@/components/local-seo/RankGridExplorer'
import { ReviewVelocityCard } from '@/components/local-seo/ReviewVelocityCard'
import { SearchAnatomySwitcher } from '@/components/local-seo/SearchAnatomySwitcher'
import {
  LOCAL_SEO_PATH,
  localSeoAnswer,
  localSeoFaqs,
  localSeoMeta,
  proofStudies,
} from '@/data/localSeoFlagship'
import { pricingPlan } from '@/data/pricing'
import { officialNap } from '@/lib/pageNap'
import {
  breadcrumbSchema,
  faqPageSchema,
  serviceSchema,
  webPageSchema,
} from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'
import styles from './local-seo.module.css'

export function LocalSeoFlagshipPage() {
  return (
    <div className={`${styles.page} photo-slot-page`}>
      <JsonLd
        data={[
          webPageSchema({
            path: LOCAL_SEO_PATH,
            name: localSeoMeta.title,
            description: localSeoMeta.description,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: 'Local SEO', path: LOCAL_SEO_PATH },
          ]),
          serviceSchema({
            name: 'Local SEO Services',
            serviceType: 'Local SEO',
            description: localSeoMeta.description,
            url: absoluteUrl(LOCAL_SEO_PATH),
          }),
          faqPageSchema(localSeoFaqs),
        ]}
      />

      <section className={styles.hero} data-sticky-hero="">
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
                { label: 'Local SEO' },
              ]}
            />
            <p className={styles.kicker}>Santa Barbara and the Central Coast</p>
            <h1 className={styles.h1}>{localSeoMeta.h1}</h1>
          </div>
          <div className={styles.heroPhotoCol}>
            <LocalSeoHeroPhoto />
          </div>
          <div className={styles.heroRest}>
            <p className={styles.lede}>
              When someone nearby searches for the work you do, the Map Pack
              usually decides who gets the call. We do the white-glove local SEO
              that makes your listing, your site, and your citations tell the
              same story.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/get-started" className="min-h-[44px] min-w-[44px]">
                Get started
              </Button>
              <Button
                href="/book-a-call"
                variant="secondary"
                className="min-h-[44px] min-w-[44px]"
              >
                Schedule a call
              </Button>
            </div>
            <ul className={styles.trust}>
              <li>Santa Barbara based</li>
              <li>24/7 support</li>
              <li>Cancel anytime with 30-day written notice</li>
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.answer}>
        <div className={styles.wrap}>
          <div className={styles.answerBox}>
            <p className={styles.answerLabel}>Direct answer</p>
            <p className={styles.answerText}>{localSeoAnswer}</p>
          </div>
        </div>
      </section>

      <section className={styles.section} id="rank-grid">
        <div className={styles.wrap}>
          <RankGridExplorer />
        </div>
      </section>

      <section className={styles.section} id="what-moves-rank">
        <div className={styles.wrap}>
          <div className={styles.splitRight}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>The work</p>
              <h2 className={styles.h2}>What actually moves you toward the top 3</h2>
              <p className={styles.sectionCopy}>
                Local SEO is not a stack of blog posts. It is the listing, the
                citations, the site, the reviews, and the entity graph, kept in
                agreement.
              </p>
            </div>
            <LocalSeoBodyPhoto
              photo={localSeoPhotos.body1}
              frameClassName={styles.bodyPhotoWide}
              imageClassName={styles.body1Image}
              sizes="(min-width: 1100px) 46vw, 100vw"
            />
          </div>

          <div className={styles.bento}>
            <article className={`${styles.card} ${styles.span7}`}>
              <span className={styles.icon} aria-hidden="true">
                <MapPinned size={18} />
              </span>
              <h3>Google Business Profile engineering</h3>
              <p>
                Primary and secondary categories, service areas, Q&A, and a
                geo-tagged photo cadence. The listing has to describe the jobs
                you want, in the language people type from a hotel on Cabrillo
                or a driveway in Goleta.
              </p>
              <ul className={styles.schemaList}>
                <li>
                  <span>Primary category</span>
                  <code>Matched to the jobs you want</code>
                </li>
                <li>
                  <span>Service area</span>
                  <code>Honest radius, not a fake storefront</code>
                </li>
                <li>
                  <span>Q&A and photos</span>
                  <code>Cadence tied to real work</code>
                </li>
              </ul>
            </article>

            <article className={`${styles.card} ${styles.span5}`}>
              <span className={styles.icon} aria-hidden="true">
                <Waypoints size={18} />
              </span>
              <h3>Master NAP lock and 40+ manual citations</h3>
              <p>
                One exact Name, Address, and Phone. We hand-build the listings
                that still matter and leave the graveyard of dead directories
                alone.
              </p>
              <NapLockPills />
              <Link href="/services/local-citation-campaign" className={styles.cardLink}>
                See the Local Citation Campaign
              </Link>
            </article>

            <article className={`${styles.card} ${styles.span5}`}>
              <span className={styles.icon} aria-hidden="true">
                <Search size={18} />
              </span>
              <h3>Local schema and AI search architecture</h3>
              <p>
                JSON-LD for LocalBusiness, Service, and FAQPage, plus entity
                signals so Google and AI assistants can cite the same business.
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

            <article className={`${styles.card} ${styles.span7}`}>
              <span className={styles.icon} aria-hidden="true">
                <Star size={18} />
              </span>
              <h3>Automated 5-star review velocity in our CRM</h3>
              <p>
                After a real job, our CRM asks for a review and keeps the reply
                moving. We never write reviews, buy them, or hide the hard ones.
              </p>
              <ReviewVelocityCard />
            </article>

            <article className={`${styles.card} ${styles.span12}`}>
              <span className={styles.icon} aria-hidden="true">
                <Quote size={18} />
              </span>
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

      <section className={styles.anatomy} id="search-anatomy">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Search anatomy</p>
            <h2 className={styles.h2}>Page 2 versus the top 3 Map Pack</h2>
            <p className={styles.sectionCopy}>
              Flip the switch. The difference is not a prettier listing. It is
              whether Call, Directions, and Website sit on the first screen.
              In a 2026 survey, 84% of consumers had searched online for a local
              business in the last three months. See the{' '}
              <Link
                href="/local-ai-search-statistics"
                style={{ color: '#f7f1e6', textDecoration: 'underline', textUnderlineOffset: '0.2em' }}
              >
                local business AI search statistics
              </Link>
              .
            </p>
          </div>
          <SearchAnatomySwitcher />
        </div>
      </section>

      <section className={styles.section} id="ninety-days">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>90 days</p>
            <h2 className={styles.h2}>A sequence you can inspect</h2>
            <p className={styles.sectionCopy}>
              Local SEO on this coast is a three to six month channel. The first
              90 days set the foundation. Later months keep the listing alive.
            </p>
          </div>
          <div className={styles.splitLeft}>
            <LocalSeoBodyPhoto
              photo={localSeoPhotos.body2}
              frameClassName={styles.bodyPhotoWide}
              imageClassName={styles.body2Image}
              sizes="(min-width: 1100px) 46vw, 100vw"
            />
            <ExecutionTimeline />
          </div>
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
                ${pricingPlan.monthlyAmount}/mo or ${pricingPlan.annualAmount.toLocaleString('en-US')}/yr
              </p>
              <p>
                Full white-glove custom website, local SEO, Google Business
                Profile, full CRM, hosting, and ongoing updates. Cancel anytime
                with 30-day written notice.
              </p>
              <ul>
                <li>Custom website built to take the call on a phone</li>
                <li>Google Business Profile and local SEO</li>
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
                <h3>Local SEO Technical Optimization and Report</h3>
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
              <article className={styles.priceCard}>
                <h3>Local Citation Campaign</h3>
                <p className={styles.price}>$300, then $49/mo</p>
                <p>
                  Initial 3-month citation build, then monthly maintenance. You
                  own the logins.
                </p>
                <Link
                  href="/services/local-citation-campaign"
                  className={styles.cardLink}
                >
                  View the citation campaign
                </Link>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="market-stand">
        <div className={styles.wrap}>
          <LocalSeoBodyPhoto
            photo={localSeoPhotos.body3}
            frameClassName={styles.bodyPhotoBand}
            imageClassName={styles.body3Image}
            sizes="(min-width: 1100px) 90vw, 100vw"
          />
        </div>
      </section>

      <section className={styles.section} id="faq">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Questions</p>
            <h2 className={styles.h2}>Santa Barbara local SEO, answered plainly</h2>
          </div>
          <LocalSeoFaq />
        </div>
      </section>

      <div className={styles.related}>
        <div className={styles.wrap}>
          <IntentNotes path={LOCAL_SEO_PATH} />
        </div>
      </div>

      <section className={styles.close}>
        <div className={styles.wrap}>
          <h2>Ready to compete for the Map Pack?</h2>
          <p>
            Get started, or schedule a call. A person looks at your listing
            first. {officialNap.streetAddress}, {officialNap.addressLocality},{' '}
            {officialNap.addressRegion} {officialNap.postalCode}. Hours{' '}
            {officialNap.hours}.
          </p>
          <div className={styles.ctaRow}>
            <Button href="/get-started" className="min-h-[44px] min-w-[44px]">
              Get started
            </Button>
            <Button
              href="/book-a-call"
              variant="ghost"
              tone="dark"
              className="min-h-[44px] min-w-[44px]"
            >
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
