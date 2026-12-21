import Image from 'next/image';
import Link from 'next/link';
import { photos } from '@/data/images';
import type { HomepageCopy } from '@/data/homepage-variants';
import { getHomepageCopy } from '@/data/homepage-variants';
import {
  aLaCarteServices,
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
            <p className={styles.planLabel}>{hero.priceLabel}</p>
            <p className={styles.planPrice}>
              {hero.priceMonthly}
              <span>{hero.priceMonthlySuffix}</span>
            </p>
            <p className={styles.planNote}>{hero.priceAnnualLine}</p>
            <ul className={styles.planList}>
              {hero.recap.slice(0, 4).map((item) => (
                <li key={item}>{item}</li>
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
          days), local SEO, Google Business Profile work, and a full CRM with
          follow-up. English and Spanish.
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
        className={styles.section}
        id="a-la-carte"
        aria-labelledby="ala-title"
      >
        <div className={styles.wrap}>
          <p className={styles.kicker}>À la carte</p>
          <h2 id="ala-title">À La Carte White-Glove Services</h2>
          <p className={styles.lede}>
            Book a focused, done-for-you project directly online without
            starting The Local Lead Plan. Our local Santa Barbara team handles
            every step white-glove from start to finish. New à la carte offers
            slot into this row as they are ready.
          </p>
          <div className={styles.alaGrid}>
            {aLaCarteServices.map((service) => (
              <article key={service.slug} className={styles.alaCard}>
                <p className={styles.alaPrice}>
                  ${service.initialAmount} for 3 months, then $
                  {service.maintenanceAmount}/mo
                </p>
                <h3>{service.name}</h3>
                <p>{service.cardBlurb}</p>
                <p className={styles.alaMeta}>{service.billingDisclosure}</p>
                <Link className={styles.alaCta} href={service.href}>
                  See the {service.shortName}
                </Link>
              </article>
            ))}
            <article className={styles.slot}>
              <h3>The Local Lead Plan stays the flagship</h3>
              <p>
                À la carte projects sit beside the monthly system. If you want
                the website, full CRM, and follow-up handled together, start
                The Local Lead Plan instead.
              </p>
              <Link className={styles.alaCta} href="/local-lead-plan">
                See The Local Lead Plan
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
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

      <section className={styles.section} id="faq" aria-labelledby="faq-title">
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
