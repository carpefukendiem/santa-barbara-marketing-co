import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { ALaCarteCardThumb } from '@/components/a-la-carte/ALaCarteCardThumb';
import { CheckoutCta } from '@/components/a-la-carte/CheckoutCta';
import { CitationProofReport } from '@/components/a-la-carte/CitationGraphics';
import { photos } from '@/data/images';
import type { HomepageCopy } from '@/data/homepage-variants';
import { getHomepageCopy } from '@/data/homepage-variants';
import {
  checkoutUrlFor,
  gridALaCarteServices,
  localCitationCampaign,
} from '@/data/a-la-carte-services';
import {
  HERO_IMAGE_QUALITY,
  HERO_IMAGE_SIZES,
} from '@/lib/heroImage';
import styles from './home-studio.module.css';

const faqs = [
  ['How fast is my site live?', 'Live in 30 days once we have your logins, photos and content.'],
  ['What does it cost?', 'The Local Lead Plan is $297/mo, or $2,970/yr (2 months free).'],
  ['What’s not included?', 'Ad spend, Google Business Profile rebuilds, and print. They are quoted separately if you want them.'],
  ['How do I cancel?', 'Cancel anytime with 30-day written notice.'],
  ['Do I need to be tech-savvy?', 'No. We set it up under your name, train you in person, and handle it for you.'],
] as const;

const cities = ['Santa Barbara', 'Goleta', 'Carpinteria', 'Montecito'] as const;

function Ambient() {
  return (
    <div className={styles.ambient} aria-hidden="true">
      <svg className={styles.ambientSvg} viewBox="0 0 720 420">
        <path
          d="M20 280c90-60 160-20 250-80s170-30 250-90 140-20 190-70"
          fill="none"
          stroke="#d9a441"
          strokeOpacity="0.4"
          strokeWidth="1.4"
        />
        <path
          d="M10 340c100-40 170-10 260-70s180-20 250-80 130-30 190-80"
          fill="none"
          stroke="#f7f1e6"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

export function HomeStudio({
  copy = getHomepageCopy('a'),
}: {
  copy?: HomepageCopy;
}) {
  const hero = copy.hero;
  const trim = copy.trim;
  const included = [
    ...trim.crmPrimary.slice(0, 3),
    ...trim.doneForYou.slice(0, 3),
  ];
  const citationCheckout = checkoutUrlFor(localCitationCampaign);
  const citationDeliverables = [
    'Big 4 plus 25 to 40 directories',
    'Master NAP and duplicate cleanup',
    '100% client-owned logins',
    'Branded Proof Report',
  ] as const;

  return (
    <div className={styles.root}>
      <section className={`${styles.hero} hero-overlay`} aria-labelledby="hero-title">
        <div className={styles.photo} aria-hidden="true">
          <Image
            src={photos.hero.src}
            alt=""
            fill
            priority
            fetchPriority="high"
            loading="eager"
            quality={HERO_IMAGE_QUALITY}
            sizes={HERO_IMAGE_SIZES}
            className={styles.photoImg}
          />
          <div className={styles.overlay} />
        </div>
        <Ambient />
        <div className={styles.heroInner}>
          <div>
            <p className={styles.eyebrow}>{hero.eyebrow}</p>
            <h1 id="hero-title">
              {hero.headline}
              {hero.headlinePrice ? ` ${hero.headlinePrice}` : ''}
            </h1>
            <p className={styles.support}>{hero.supportDesk}</p>
            {hero.priceLine ? (
              <p className={styles.priceLine}>{hero.priceLine}</p>
            ) : null}
            <div className={styles.actions}>
              <Link
                className={styles.primary}
                href="/get-started"
                data-ab-cta="start_plan"
              >
                {hero.primaryCta}
              </Link>
              <Link
                className={styles.secondary}
                href="/book-a-call"
                data-ab-cta="book_call"
              >
                {hero.secondaryCta}
              </Link>
            </div>
            <p className={styles.trust}>{hero.trustCombined}</p>
          </div>
          <aside className={styles.planCard} aria-label="The Local Lead Plan">
            <div className={styles.planGlow} aria-hidden="true" />
            <p className={styles.planLabel}>{hero.priceLabel}</p>
            <div className={styles.badgeRow}>
              <span>30-Day Launch</span>
              <span>Website + Full CRM + Follow-Up</span>
              <span>No Setup Fee</span>
            </div>
            <p className={styles.planPrice}>
              {hero.priceMonthly}
              <span>{hero.priceMonthlySuffix}</span>
            </p>
            <p className={styles.planNote}>{hero.priceAnnualLine}</p>
            <ul className={styles.planList}>
              {hero.recap.slice(0, 4).map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              className={styles.cardCta}
              href="/get-started"
              data-ab-cta="start_plan"
            >
              {hero.pricePrimaryCta}
            </Link>
          </aside>
        </div>
      </section>

      <section className={styles.summary} aria-label="Summary">
        <p>
          Santa Barbara Marketing Co is a marketing agency based in Santa
          Barbara, serving all of Santa Barbara County. The Local Lead Plan is
          $297/mo or $2,970/yr and includes a website (typically live in 30
          days), SEO, local SEO, Google Business Profile work, and a full CRM
          with follow-up. We also set up and manage schema markup, AI search
          visibility, analytics, Search Console, and conversion tracking.
          English and Spanish.
        </p>
      </section>

      <section className={styles.section} id="included" aria-labelledby="inc-title">
        <div className={styles.wrap}>
          <p className={styles.kicker}>{trim.includedKicker}</p>
          <h2 id="inc-title">{trim.includedTitle}</h2>
          <p className={styles.lede}>{trim.includedLede}</p>
          <div className={styles.includeGrid}>
            {included.map(([name, outcome]) => (
              <article key={name} className={styles.card}>
                <h3>{name}</h3>
                <p>{outcome}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        id="technical-stack"
        aria-labelledby="stack-title"
      >
        <div className={styles.wrap}>
          <p className={styles.kicker}>{trim.stackKicker}</p>
          <h2 id="stack-title">{trim.stackTitle}</h2>
          <p className={styles.lede}>{trim.stackLede}</p>
          <div className={styles.stackGroups}>
            {trim.stackGroups.map((group) => (
              <article key={group.title} className={styles.stackGroup}>
                <h3>{group.title}</h3>
                <ul className={styles.stackList}>
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <h4>{item.name}</h4>
                      <p>{item.description}</p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className={styles.stackNote}>{trim.stackNote}</p>
        </div>
      </section>

      <section
        className={styles.section}
        id="how-it-starts"
        aria-labelledby="how-title"
      >
        <div className={styles.wrap}>
          <p className={styles.kicker}>{trim.howKicker}</p>
          <h2 id="how-title">{trim.howTitle}</h2>
          <p className={styles.lede}>{trim.howLede}</p>
          <ol className={styles.stepGrid}>
            {trim.howSteps.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNum}>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        id="a-la-carte"
        aria-labelledby="ala-title"
      >
        <div className={styles.wrap}>
          <p className={styles.kicker}>À la carte</p>
          <h2 id="ala-title">À La Carte White-Glove Services</h2>
          <p className={styles.lede}>
            Book a focused, done-for-you project directly online without
            starting The Local Lead Plan. Our local Santa Barbara team handles
            every step white-glove from start to finish.
          </p>
          <article className={styles.featureCard}>
            <div className={styles.featureCopy}>
              <p className={styles.alaPrice}>
                ${localCitationCampaign.initialAmount} for the 3-month build,
                then ${localCitationCampaign.maintenanceAmount}/mo maintenance
              </p>
              <h3>{localCitationCampaign.name}</h3>
              <p className={styles.featureLead}>
                Lock one master record, clean old and duplicate listings, and
                hand-build fully filled-out citations your business owns.
              </p>
              <ul className={styles.featureList}>
                {citationDeliverables.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className={styles.featureActions}>
                <Link
                  className={styles.alaCta}
                  href={localCitationCampaign.href}
                >
                  See the Local Citation Campaign
                </Link>
                <CheckoutCta
                  href={citationCheckout}
                  className={styles.featureLink}
                >
                  Start my citation campaign
                </CheckoutCta>
              </div>
              <p className={styles.alaMeta}>
                {localCitationCampaign.billingDisclosure}
              </p>
            </div>
            <div className={styles.featureVisual}>
              <CitationProofReport compact />
            </div>
          </article>
          <ul className={styles.alaGrid}>
            {gridALaCarteServices.map((service) => (
              <li key={service.slug}>
                <Link className={styles.alaCard} href={service.href}>
                  <ALaCarteCardThumb service={service} />
                  <span className={styles.alaCardBody}>
                    <span
                      className={styles.alaDot}
                      style={{ background: service.accent }}
                      aria-hidden="true"
                    />
                    <p className={styles.alaCardPrice}>{service.priceLabel}</p>
                    <h3>{service.shortName}</h3>
                    <p>{service.cardPromise}</p>
                    <span className={styles.alaCardLink}>See {service.shortName}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <aside className={styles.flagshipBar}>
            <div>
              <p className={styles.flagshipKicker}>Flagship system</p>
              <h3>The Local Lead Plan stays the monthly home base.</h3>
              <p>
                If you want the website, full CRM, and follow-up handled
                together, start The Local Lead Plan. À la carte projects sit
                beside that system.
              </p>
            </div>
            <Link className={styles.flagshipCta} href="/local-lead-plan">
              See The Local Lead Plan
            </Link>
          </aside>
        </div>
      </section>

      <section
        className={styles.section}
        id="local"
        aria-labelledby="local-title"
      >
        <div className={styles.wrap}>
          <p className={styles.kicker}>{trim.localKicker}</p>
          <h2 id="local-title">{trim.localTitle}</h2>
          <p className={styles.lede}>{trim.localNote}</p>
          <div className={styles.cities} aria-label="Cities we come to">
            {cities.map((city) => (
              <span key={city}>{city}</span>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        id="faq"
        aria-labelledby="faq-title"
      >
        <div className={styles.wrap}>
          <p className={styles.kicker}>Questions</p>
          <h2 id="faq-title">A few straight answers.</h2>
          <div className={styles.faq}>
            {faqs.map(([question, answer]) => (
              <article key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </article>
            ))}
            <article>
              <h3>Do I have to set up SEO, analytics, or tracking myself?</h3>
              <p>
                No. We handle the technical setup under your name: search,
                listings, schema, analytics, Search Console, and conversion
                tracking. You do not need to be technical.
              </p>
            </article>
            <article>
              <h3>Can I buy citations without the full plan?</h3>
              <p>
                Yes. The {localCitationCampaign.name} is a done-for-you
                white-glove project: $300 for the 3-month build, then $49/month
                maintenance starting in 90 days. Cancel anytime.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionNavy}`}
        id="close"
        aria-labelledby="close-title"
      >
        <div className={styles.wrap}>
          <p className={styles.kicker}>{trim.closeKicker}</p>
          <h2 id="close-title">{trim.closeTitle}</h2>
          <p className={styles.lede}>{trim.closeLede}</p>
          <div className={styles.closeActions}>
            <Link
              className={styles.primary}
              href="/get-started"
              data-ab-cta="start_plan"
            >
              {trim.closePrimaryCta}
            </Link>
            <Link
              className={styles.secondary}
              href="/book-a-call"
              data-ab-cta="book_call"
            >
              {trim.closeSecondaryCta}
            </Link>
          </div>
          <p className={styles.contact}>
            <a href="tel:+18053077600">(805) 307-7600</a>
            {' · '}
            <a href="mailto:info@sbmc.io">info@sbmc.io</a>
          </p>
        </div>
      </section>
    </div>
  );
}
