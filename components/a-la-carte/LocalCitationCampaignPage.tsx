import { AddToBundleButton } from '@/components/a-la-carte/AddToBundleButton';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CheckoutCta } from '@/components/a-la-carte/CheckoutCta';
import {
  CitationTimeline,
  HeroAmbient,
  OwnershipCompare,
} from '@/components/a-la-carte/CitationGraphics';
import Link from 'next/link';
import {
  Batch3Photo,
  CitationBody3Credit,
  batch3PhotoStyles,
} from '@/components/site-audit/Batch3Photos';
import { JsonLd } from '@/components/seo/JsonLd';
import { FAQAccordion } from '@/components/ui/Accordion';
import { Reveal } from '@/components/ui/Reveal';
import {
  checkoutUrlFor,
  localCitationCampaign,
} from '@/data/a-la-carte-services';
import {
  breadcrumbSchema,
  faqPageSchema,
  localCitationCampaignServiceSchema,
  webPageSchema,
} from '@/lib/schema';
import styles from './citation-page.module.css';

const included = [
  {
    title: 'Master NAP lock',
    body: 'Exact legal or DBA name, storefront or service-area address, primary local phone, hours, and website URL, written once and reused everywhere.',
  },
  {
    title: 'Master Optimization Kit',
    body: 'Primary and secondary categories, 3-length local SEO descriptions, core services, attributes, business photos, and seeded FAQs.',
  },
  {
    title: 'Existing listing and duplicate audit',
    body: 'We inventory what is already live, flag duplicates, and stop old pins from fighting the master record.',
  },
  {
    title: 'Optimized directory submissions',
    body: '100% optimized submissions across the Tier 1 Big 4 plus 40+ high-authority, local, and niche directories.',
  },
  {
    title: '100% client-owned logins',
    body: 'Every account is created in your name. There is no rented directory lock-in if you later pause maintenance.',
  },
  {
    title: 'Branded SBMC Citation Proof Report',
    body: 'A clear inventory of submissions, NAP lock, and login ownership so you can see what was built.',
  },
] as const;

const pains = [
  {
    title: 'Old address on the map.',
    body: 'A customer follows directions to a location you left years ago.',
  },
  {
    title: 'Wrong or old phone number.',
    body: 'Calls ring somewhere else, or nowhere.',
  },
  {
    title: 'Duplicate listings.',
    body: 'Two versions of your business compete with each other and split trust.',
  },
] as const;

const outcomes = [
  {
    title: 'Consistent everywhere.',
    body: 'One master record, repeated exactly on every listing we touch.',
  },
  {
    title: 'Fully filled out.',
    body: 'Categories, three lengths of description, services, attributes, photos, and FAQs, so each listing looks complete and professional.',
  },
  {
    title: 'Yours to keep.',
    body: 'Every account is in your name, with the logins listed in your Proof Report.',
  },
] as const;

const handmade = [
  'We start with an audit, so we fix what exists before adding anything new.',
  'Each listing gets the full Master Optimization Kit, not just a name and phone number.',
  'We follow up on submissions and verifications during the 3-month build.',
  'You get a branded SBMC Citation Proof Report showing what was submitted and every login.',
] as const;

const maintenance = [
  {
    title: 'Monthly drift check.',
    body: 'We look for changed names, addresses, phones, and hours across your listings.',
  },
  {
    title: 'Duplicate and suspension watch.',
    body: 'We catch new duplicates and suspended listings early.',
  },
  {
    title: 'Seasonal hours and photos.',
    body: 'Holiday hours and fresh photos updated for you.',
  },
  {
    title: 'Monthly health report.',
    body: 'A short summary of what we checked and what we fixed. Cancel anytime.',
  },
] as const;

export function LocalCitationCampaignPage() {
  const checkoutHref = checkoutUrlFor(localCitationCampaign);
  const disclosure = localCitationCampaign.billingDisclosure;
  const microLine = localCitationCampaign.postCheckoutNote;

  return (
    <div className={styles.page}>
      <JsonLd
        data={[
          webPageSchema({
            path: localCitationCampaign.href,
            name: localCitationCampaign.metaTitle,
            description: localCitationCampaign.metaDescription,
            dateModified: localCitationCampaign.dateModified,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            {
              name: localCitationCampaign.name,
              path: localCitationCampaign.href,
            },
          ]),
          localCitationCampaignServiceSchema(),
          faqPageSchema(localCitationCampaign.faqs),
        ]}
      />

      <section className={styles.hero} data-sticky-hero="" aria-labelledby="citation-title">
        <HeroAmbient />
        <div className={`${styles.heroInner} ${styles.heroPhotoLayout}`}>
          <div className={styles.heroIntro}>
            <Breadcrumbs
              light
              className="!text-[14px] sm:!text-[14px]"
              items={[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                { label: localCitationCampaign.name },
              ]}
            />
            <h1 id="citation-title">{localCitationCampaign.h1}</h1>
          </div>
          <div className={styles.heroPhoto}>
            <Batch3Photo slot="citationHero" priority />
          </div>
          <div className={styles.heroRest}>
            <p className={styles.lede}>{localCitationCampaign.heroLede}</p>
            <div className={styles.priceRow}>
              <div className={styles.priceBlock}>
                <p>3-month build</p>
                <p>
                  $300<span> today</span>
                </p>
              </div>
              <div className={styles.priceBlock}>
                <p>From Day 91</p>
                <p>
                  $49<span>/month</span>
                </p>
              </div>
            </div>
            <div className={styles.ctaStack}>
              <CheckoutCta href={checkoutHref} className={styles.primaryCta}>
                Start my citation campaign
              </CheckoutCta>
              <AddToBundleButton
                slug={localCitationCampaign.slug}
                tone="dark"
                addedLabel="Added ✓"
              />
              <p className={styles.disclosure}>{disclosure}</p>
              <p className={styles.disclosure}>{microLine}</p>
              <a href="tel:8053077600" className={styles.secondaryCta}>
                Prefer to talk first? Call (805) 307-7600
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="pain-title">
        <div className={styles.wrap}>
          <Reveal>
            <h2 id="pain-title">Wrong details quietly cost you calls.</h2>
            <p className={styles.sectionLead}>
              A customer who finds an old phone number, a past address, or two
              listings for the same business does not stop to figure out which
              one is right. They call the next business on the list. Search
              engines and AI assistants have the same problem: conflicting
              details make them less sure who you are. In a 2026 survey, 20%
              of people said missing or wrong details were a reason they looked
              at a local business and did not contact it. Our{' '}
              <Link
                href="/local-ai-search-statistics#ch-4"
                style={{ color: '#0b1f33', textDecoration: 'underline', textUnderlineOffset: '0.2em' }}
              >
                local citation and AI search statistics
              </Link>{' '}
              page lists that figure and its source.
            </p>
            <div className={styles.painGrid}>
              {pains.map((item) => (
                <article key={item.title} className={styles.painCard}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
            <div className={styles.outcomeGrid}>
              {outcomes.map((item) => (
                <article key={item.title} className={styles.outcomeCard}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby="handmade-title"
      >
        <div className={styles.wrap}>
          <Reveal>
            <div className={`${batch3PhotoStyles.split} ${styles.handmadeSplit}`}>
              <Batch3Photo slot="citationBody1" />
              <div>
                <h2 id="handmade-title">Built by people, one listing at a time.</h2>
                <p className={styles.sectionLead}>
                  Automated listing tools push the same feed to a fixed set of big
                  sites. Our team logs in, checks what is already there, and fills
                  out each listing by hand, including the local Santa Barbara County
                  directories and the niche sites for your trade.
                </p>
              </div>
            </div>
            <ul className={styles.pointList}>
              {handmade.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2 id="included-title" className={styles.subhead}>
              What the 3-month build covers
            </h2>
            <div className={styles.includeGrid}>
              {included.map((item) => (
                <article key={item.title} className={styles.includeCard}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
            <CitationTimeline />
            <div className={styles.ctaStack}>
              <CheckoutCta href={checkoutHref} className={styles.primaryCta}>
                Start my citation campaign
              </CheckoutCta>
              <p className={`${styles.disclosure} ${styles.disclosureOnLight}`}>
                {disclosure}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionNavy}`}
        aria-labelledby="own-title"
      >
        <div className={styles.wrap}>
          <Reveal>
            <h2 id="own-title">Own your listings. Never rent them.</h2>
            <div className="mt-8">
              <Batch3Photo slot="citationBody3" />
              <CitationBody3Credit />
            </div>
            <p className={styles.sectionLead}>
              Some listing platforms sync your details from their own system.
              That can be convenient, but the listings depend on staying
              subscribed. We build each listing directly, in an account created
              in your name, so it stays yours whether or not you keep
              maintenance.
            </p>
            <OwnershipCompare />
          </Reveal>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="maintain-title">
        <div className={styles.wrap}>
          <Reveal>
            <div className={batch3PhotoStyles.split}>
              <div>
            <h2 id="maintain-title">
              The build locks it in. Maintenance keeps it locked.
            </h2>
            <p className={styles.sectionLead}>
              You own your listings from day one, so maintenance is never rent.
              It is a monthly check by our team so the work does not slowly come
              undone.
            </p>
            <p className={styles.bodyCopy}>
              After a build, listings can still change without you touching
              them. A directory can pick up old details from another source. A
              duplicate can reappear after a move, a rebrand, or a phone change.
              Holiday and seasonal hours go stale. A listing can get suspended.
              For $49/month starting Day 91, we watch for all of that, fix what
              we find, update your seasonal hours and photos, and send you a
              monthly citation health report. If you ever cancel, your listings
              and logins stay yours.
            </p>
              </div>
              <Batch3Photo slot="citationBody2" />
            </div>
            <div className={styles.includeGrid}>
              {maintenance.map((item) => (
                <article key={item.title} className={styles.includeCard}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
            <blockquote className={styles.pullQuote}>
              Paying monthly does not keep your listings alive. It keeps a
              person watching them.
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby="faq-title"
      >
        <div className={styles.wrap}>
          <h2 id="faq-title">Straight answers</h2>
          <FAQAccordion
            className={styles.faqAccordion}
            items={localCitationCampaign.faqs}
          />
        </div>
      </section>

      <section className={styles.close} aria-labelledby="close-title">
        <div className={styles.wrap}>
          <h2 id="close-title">One master record. Every listing. All yours.</h2>
          <p className={styles.closeLead}>
            Santa Barbara Marketing Co builds your citations by hand, fills out
            every listing, hands you the logins, and keeps watch after Day 91
            unless you cancel.
          </p>
          <div className={styles.closeActions}>
            <CheckoutCta href={checkoutHref} className={styles.lightCta}>
              Start my citation campaign
            </CheckoutCta>
            <AddToBundleButton
              slug={localCitationCampaign.slug}
              tone="dark"
              addedLabel="Added ✓"
            />
          </div>
          <p className={styles.disclosure}>{disclosure}</p>
          <p className={styles.contact}>
            <a href="tel:+18053077600">(805) 307-7600</a>
            {' · '}
            <a href="mailto:info@sbmc.io">info@sbmc.io</a>
            {' · '}
            10 E Yanonali St Ste 150, Santa Barbara, CA 93101
          </p>
        </div>
      </section>
    </div>
  );
}
