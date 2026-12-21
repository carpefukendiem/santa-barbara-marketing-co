import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CheckoutCta } from '@/components/a-la-carte/CheckoutCta';
import {
  CitationProofReport,
  CitationTimeline,
  HeroAmbient,
  OwnershipCompare,
} from '@/components/a-la-carte/CitationGraphics';
import { JsonLd } from '@/components/seo/JsonLd';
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
    body: '100% optimized submissions across the Tier 1 Big 4 plus 25 to 40 high-authority, local, and niche directories.',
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

const maintenance = [
  'Monthly NAP drift, duplicate, and suspension checks',
  'Seasonal hours and photo updates',
  'Monthly citation health report',
  'Cancel anytime',
] as const;

export function LocalCitationCampaignPage() {
  const checkoutHref = checkoutUrlFor(localCitationCampaign);
  const disclosure = localCitationCampaign.billingDisclosure;
  const intakeNote = localCitationCampaign.postCheckoutNote;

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

      <section className={styles.hero} aria-labelledby="citation-title">
        <HeroAmbient />
        <div className={styles.heroInner}>
          <div>
            <Breadcrumbs
              light
              className="!text-[14px] sm:!text-[14px]"
              items={[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                { label: localCitationCampaign.name },
              ]}
            />
            <p className={styles.kicker}>White-glove citation build</p>
            <h1 id="citation-title">{localCitationCampaign.h1}</h1>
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
                Start the Local Citation Campaign
              </CheckoutCta>
              <p className={styles.disclosure}>{disclosure}</p>
              <p className={styles.disclosure}>{intakeNote}</p>
              <Link href="/book-a-call" className={styles.secondaryCta}>
                Prefer to talk first? Book a call
              </Link>
            </div>
          </div>
          <CitationProofReport />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="included-title">
        <div className={styles.wrap}>
          <h2 id="included-title">What the 3-month build covers</h2>
          <p className={styles.sectionLead}>
            One location. One master record. Our team handles the audit,
            optimization kit, and directory submissions so the listings agree
            with the door, the license, and the website.
          </p>
          <div className={styles.includeGrid}>
            {included.map((item) => (
              <article key={item.title} className={styles.includeCard}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby="timeline-title"
      >
        <div className={styles.wrap}>
          <h2 id="timeline-title">From the build to Day 91</h2>
          <p className={styles.sectionLead}>
            The $300 fee covers the first 90 days. Ongoing maintenance starts
            automatically on Day 91 at $49/month, and you can cancel anytime.
          </p>
          <CitationTimeline />
          <div className={styles.ctaStack}>
            <CheckoutCta href={checkoutHref} className={styles.primaryCta}>
              Start the 3-month build
            </CheckoutCta>
            <p className={`${styles.disclosure} ${styles.disclosureOnLight}`}>
              {disclosure}
            </p>
            <p className={`${styles.disclosure} ${styles.disclosureOnLight}`}>
              {intakeNote}
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="own-title">
        <div className={styles.wrap}>
          <h2 id="own-title">You keep the logins</h2>
          <p className={styles.sectionLead}>
            Citation work is only useful if you can still edit the listing next
            year. This campaign is built so the accounts stay yours.
          </p>
          <OwnershipCompare />
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby="maintain-title"
      >
        <div className={styles.wrap}>
          <h2 id="maintain-title">$49/month after the build</h2>
          <p className={styles.sectionLead}>
            Directories drift. Hours change. A duplicate can reappear after a
            phone swap. Maintenance is the watch, not a second rebuild.
          </p>
          <ul className={styles.includeGrid}>
            {maintenance.map((item) => (
              <li key={item} className={styles.includeCard}>
                <p>{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="faq-title">
        <div className={styles.wrap}>
          <h2 id="faq-title">Straight answers</h2>
          <div className={styles.faqList}>
            {localCitationCampaign.faqs.map((faq) => (
              <article key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.close} aria-labelledby="close-title">
        <div className={styles.wrap}>
          <h2 id="close-title">Start with a locked NAP.</h2>
          <p className={styles.closeLead}>
            Santa Barbara Marketing Co builds the citation record white-glove,
            hands you the logins, and keeps watch after Day 91 unless you
            cancel.
          </p>
          <div className={styles.closeActions}>
            <CheckoutCta href={checkoutHref} className={styles.lightCta}>
              Start the Local Citation Campaign
            </CheckoutCta>
            <Link href="/services" className={styles.ghostCta}>
              Back to services
            </Link>
          </div>
          <p className={styles.disclosure}>{disclosure}</p>
          <p className={styles.disclosure}>{intakeNote}</p>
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
