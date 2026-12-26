import Link from 'next/link'
import { MapPinned, PhoneCall, Quote, Shield, Smartphone } from 'lucide-react'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { IntentNotes } from '@/components/seo/IntentNotes'
import { JsonLd } from '@/components/seo/JsonLd'
import { CallAttributionCard } from '@/components/google-ads-flagship/CallAttributionCard'
import { CampaignAnatomySwitcher } from '@/components/google-ads-flagship/CampaignAnatomySwitcher'
import { ExecutionTimeline } from '@/components/google-ads-flagship/ExecutionTimeline'
import { GeoFenceCard } from '@/components/google-ads-flagship/GeoFenceCard'
import { GoogleAdsFaq } from '@/components/google-ads-flagship/GoogleAdsFaq'
import { NegativeKeywordShield } from '@/components/google-ads-flagship/NegativeKeywordShield'
import { SearchAdSimulator } from '@/components/google-ads-flagship/SearchAdSimulator'
import {
  GOOGLE_ADS_PATH,
  googleAdsAnswer,
  googleAdsFaqs,
  googleAdsMeta,
  proofStudies,
} from '@/data/googleAdsFlagship'
import { pricingPlan } from '@/data/pricing'
import { ppcManagement } from '@/data/ppc-management'
import { officialNap } from '@/lib/pageNap'
import {
  breadcrumbSchema,
  faqPageSchema,
  serviceSchema,
  webPageSchema,
} from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'
import styles from './google-ads.module.css'

export function GoogleAdsFlagshipPage() {
  return (
    <div className={styles.page} data-google-ads-flagship="">
      <JsonLd
        data={[
          webPageSchema({
            path: GOOGLE_ADS_PATH,
            name: googleAdsMeta.title,
            description: googleAdsMeta.description,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Locations', path: '/service-areas' },
            { name: 'Santa Barbara Google Ads', path: GOOGLE_ADS_PATH },
          ]),
          serviceSchema({
            name: 'Santa Barbara Google Ads',
            serviceType: 'Google Ads management',
            description: googleAdsMeta.description,
            url: absoluteUrl(GOOGLE_ADS_PATH),
          }),
          faqPageSchema(googleAdsFaqs),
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
                { label: 'Santa Barbara Google Ads' },
              ]}
            />
            <p className={styles.kicker}>Santa Barbara Google advertising</p>
            <h1 className={styles.h1}>{googleAdsMeta.h1}</h1>
            <p className={styles.lede}>
              Google advertising here means Search campaigns aimed at people
              ready to call. AdWords is the older name many owners still type.
              We manage the Google Ads account you own, with geo, negatives, and
              tracking that can tell a qualified conversation from a wasted
              click.
            </p>
            <div className={styles.ctaRow}>
              <Button href="/get-started">Get started</Button>
              <Button href="/book-a-call" variant="secondary">
                Schedule a call
              </Button>
            </div>
            <ul className={styles.trust}>
              <li>Santa Barbara based</li>
              <li>You own your ad account</li>
              <li>Cancel anytime with 30-day notice</li>
            </ul>
          </div>
          <SearchAdSimulator />
        </div>
      </section>

      <section className={styles.answer}>
        <div className={styles.wrap}>
          <div className={styles.answerBox}>
            <p className={styles.answerLabel}>Direct answer</p>
            <p className={styles.answerText}>{googleAdsAnswer}</p>
          </div>
        </div>
      </section>

      <section className={styles.section} id="stop-waste">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>The work</p>
            <h2 className={styles.h2}>How we stop wasted ad spend</h2>
            <p className={styles.sectionCopy}>
              Santa Barbara clicks are easy to buy. The job is keeping the ones
              that can become a phone call in Santa Barbara, Goleta, Montecito,
              and Carpinteria.
            </p>
          </div>

          <div className={styles.bento}>
            <article className={`${styles.card} ${styles.span7}`}>
              <span className={styles.icon} aria-hidden="true">
                <MapPinned size={18} />
              </span>
              <h3>Tight Santa Barbara geo-fencing</h3>
              <p>
                We target people in the cities you actually serve. A radius that
                swallows Ventura, or a presence-or-interest setting that bills
                trip planners, is how local budgets leak.
              </p>
              <GeoFenceCard />
            </article>

            <article className={`${styles.card} ${styles.span5}`}>
              <span className={styles.icon} aria-hidden="true">
                <Shield size={18} />
              </span>
              <h3>Negative-keyword shield</h3>
              <p>
                DIY, jobs, and free-advice queries get blocked. Tap a pill to
                see why that search never should have been eligible.
              </p>
              <NegativeKeywordShield />
            </article>

            <article className={`${styles.card} ${styles.span5}`}>
              <span className={styles.icon} aria-hidden="true">
                <Smartphone size={18} />
              </span>
              <h3>Landing pages and mobile click-to-call</h3>
              <p>
                Paid traffic goes to a page built for the query, never a
                homepage dump. The phone sits on the first screen a thumb can
                reach.
              </p>
              <ul className={styles.schemaList}>
                <li>
                  <span>Final URL</span>
                  <code>Matched to the search</code>
                </li>
                <li>
                  <span>Call asset</span>
                  <code>On the ad and the page</code>
                </li>
                <li>
                  <span>Load path</span>
                  <code>Built for a phone</code>
                </li>
              </ul>
            </article>

            <article className={`${styles.card} ${styles.span7}`}>
              <span className={styles.icon} aria-hidden="true">
                <PhoneCall size={18} />
              </span>
              <h3>Live call recording and lead attribution in our CRM</h3>
              <p>
                A click is not a job. We track the call, listen to a sample, and
                keep the source in our CRM so the report matches the phone.
              </p>
              <CallAttributionCard />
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

      <section className={styles.anatomy} id="campaign-anatomy">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Campaign anatomy</p>
            <h2 className={styles.h2}>Leaking budget versus a tuned local campaign</h2>
            <p className={styles.sectionCopy}>
              Flip the switch. The difference is not a prettier ad. It is
              whether the click lands on a page that can take the call, with
              tracking that can prove it.
            </p>
          </div>
          <CampaignAnatomySwitcher />
        </div>
      </section>

      <section className={styles.section} id="ninety-days">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>90 days</p>
            <h2 className={styles.h2}>A sequence you can inspect</h2>
            <p className={styles.sectionCopy}>
              Google Ads can start in days. The first 90 days still follow a
              sequence: tracking first, pruning second, scale only what the
              phone confirms.
            </p>
          </div>
          <ExecutionTimeline />
        </div>
      </section>

      <section className={styles.section} id="pricing">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Scope</p>
            <h2 className={styles.h2}>Transparent pricing</h2>
            <p className={styles.sectionCopy}>
              Management is a flat fee. Ad spend stays with Google. The Local
              Lead Plan is the website and follow-up system that can sit beside
              the campaigns.
            </p>
          </div>
          <div className={styles.pricing}>
            <article className={`${styles.priceCard} ${styles.priceCardFeatured}`}>
              <h3>Standalone white-glove Google Ads management</h3>
              <p className={styles.price}>
                ${ppcManagement.monthlyAmount}/mo + ad spend
              </p>
              <p>
                You own your Google Ads account 100 percent. There is no
                percentage-of-spend tax. Cancel anytime with 30-day notice.
              </p>
              <ul>
                <li>Search structure, geo, negatives, and ad copy</li>
                <li>Call and form tracking into our CRM</li>
                <li>You pay Google for the clicks on your own card</li>
              </ul>
              <div className={styles.ctaRow}>
                <Button href="/get-started">Get started</Button>
                <Button href="/services/google-ads" variant="ghost" tone="dark">
                  See Google Ads management
                </Button>
              </div>
            </article>
            <article className={styles.priceCard}>
              <h3>{pricingPlan.name}</h3>
              <p className={styles.price}>
                ${pricingPlan.monthlyAmount}/mo or ${pricingPlan.annualAmount}/yr
              </p>
              <p>
                Custom website, local SEO, full CRM, and hosting to pair with
                your campaigns. Cancel anytime with 30-day written notice.
              </p>
              <ul>
                <li>Custom website built to take the call on a phone</li>
                <li>Local SEO and Google Business Profile</li>
                <li>Full CRM, hosting, and ongoing updates</li>
              </ul>
              <div className={styles.ctaRow}>
                <Button href="/get-started">Get started</Button>
                <Button href="/pricing" variant="ghost">
                  See pricing
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section} id="faq">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>Questions</p>
            <h2 className={styles.h2}>Santa Barbara Google Ads, answered plainly</h2>
          </div>
          <GoogleAdsFaq />
        </div>
      </section>

      <div className={styles.related}>
        <div className={styles.wrap}>
          <IntentNotes path={GOOGLE_ADS_PATH} />
        </div>
      </div>

      <section className={styles.close}>
        <div className={styles.wrap}>
          <h2>Ready to buy calls instead of wasted clicks?</h2>
          <p>
            Get started, or schedule a call. A person looks at the account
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
