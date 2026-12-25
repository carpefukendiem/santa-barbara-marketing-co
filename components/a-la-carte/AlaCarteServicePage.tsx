import { AddToBundleButton } from '@/components/a-la-carte/AddToBundleButton';
import { ALaCartePayButton } from '@/components/a-la-carte/ALaCartePayButton';
import { AlaCarteHeroGraphic } from '@/components/a-la-carte/AlaCarteHeroGraphics';
import { ProofHeroVisual } from '@/components/ui/ProofHeroVisual';
import { ALaCarteVisualShowcase } from '@/components/a-la-carte/ALaCarteVisualShowcase';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { IntentNotes } from '@/components/seo/IntentNotes';
import { JsonLd } from '@/components/seo/JsonLd';
import { FAQAccordion } from '@/components/ui/Accordion';
import { BodyVisualSection } from '@/components/ui/EditorialFigure';
import { Reveal } from '@/components/ui/Reveal';
import { getALaCartePageContent } from '@/data/a-la-carte-page-content';
import { type ALaCarteService } from '@/data/a-la-carte-services';
import { serviceBodyVisuals } from '@/data/inbodyVisuals';
import { wave1ServicePage } from '@/data/wave1PageThemes';
import {
  aLaCarteServiceSchema,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from '@/lib/schema';
import styles from './ala-carte-page.module.css';

export function AlaCarteServicePage({
  service,
}: {
  service: ALaCarteService;
}) {
  const content = getALaCartePageContent(service.slug);
  if (!content) {
    throw new Error(`Missing à la carte page content for ${service.slug}`);
  }

  const lightHero = service.theme === 'social-posting';
  const wave1 = wave1ServicePage(service.slug);
  const bodyVisuals = serviceBodyVisuals(service.slug);

  return (
    <div
      className={styles.page}
      data-theme={service.theme}
      data-page-theme={wave1?.theme}
    >
      <JsonLd
        data={[
          webPageSchema({
            path: service.href,
            name: service.metaTitle,
            description: service.metaDescription,
            dateModified: service.dateModified,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.name, path: service.href },
          ]),
          aLaCarteServiceSchema(service),
          faqPageSchema(service.faqs),
        ]}
      />

      <section className={styles.hero} aria-labelledby={`${service.slug}-title`}>
        <div className={styles.ambient} aria-hidden="true">
          <div className={styles.mesh} />
          <div className={styles.gridGlow} />
          <div className={styles.pulse} />
          <div className={styles.grain} />
        </div>
        <div className={wave1 ? `${styles.heroInner} ${styles.heroInnerWave1}` : styles.heroInner}>
          {wave1 ? (
            <>
              <div className={styles.wave1Head}>
                <Breadcrumbs
                  light={!lightHero}
                  className="!text-[14px] sm:!text-[14px]"
                  items={[
                    { label: 'Home', href: '/' },
                    { label: 'Services', href: '/services' },
                    { label: service.name },
                  ]}
                />
                <h1 id={`${service.slug}-title`}>{service.h1}</h1>
              </div>
              <div className={styles.wave1Visual}>
                <ProofHeroVisual image={wave1.image} />
              </div>
              <div className={styles.wave1Rest}>
                <p className={styles.lede}>{service.heroLede}</p>
                <div className={styles.priceRow}>
                  <div className={styles.priceBlock}>
                    <p>White-glove price</p>
                    <p>{service.priceLabel}</p>
                  </div>
                </div>
                <div className={styles.ctaStack}>
                  <div className={styles.ctaRow}>
                    <ALaCartePayButton
                      serviceSlugs={[service.slug]}
                      className={styles.primaryCta}
                      wrapperClassName={styles.ctaPay}
                    >
                      Pay now
                    </ALaCartePayButton>
                    <AddToBundleButton
                      slug={service.slug}
                      tone={lightHero ? 'light' : 'dark'}
                      addedLabel="Added ✓"
                      className={styles.heroBundleCta}
                    />
                  </div>
                  <p className={styles.disclosure}>{service.billingDisclosure}</p>
                  <p className={styles.disclosure}>{service.postCheckoutNote}</p>
                  <a href="tel:8053077600" className={styles.secondaryCta}>
                    Prefer to talk first? Call (805) 307-7600
                  </a>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <Breadcrumbs
                  light={!lightHero}
                  className="!text-[14px] sm:!text-[14px]"
                  items={[
                    { label: 'Home', href: '/' },
                    { label: 'Services', href: '/services' },
                    { label: service.name },
                  ]}
                />
                <h1 id={`${service.slug}-title`}>{service.h1}</h1>
                <p className={styles.lede}>{service.heroLede}</p>
                <div className={styles.priceRow}>
                  <div className={styles.priceBlock}>
                    <p>White-glove price</p>
                    <p>{service.priceLabel}</p>
                  </div>
                </div>
                <div className={styles.ctaStack}>
                  <div className={styles.ctaRow}>
                    <ALaCartePayButton
                      serviceSlugs={[service.slug]}
                      className={styles.primaryCta}
                      wrapperClassName={styles.ctaPay}
                    >
                      Pay now
                    </ALaCartePayButton>
                    <AddToBundleButton
                      slug={service.slug}
                      tone={lightHero ? 'light' : 'dark'}
                      addedLabel="Added ✓"
                      className={styles.heroBundleCta}
                    />
                  </div>
                  <p className={styles.disclosure}>{service.billingDisclosure}</p>
                  <p className={styles.disclosure}>{service.postCheckoutNote}</p>
                  <a href="tel:8053077600" className={styles.secondaryCta}>
                    Prefer to talk first? Call (805) 307-7600
                  </a>
                </div>
              </div>
              <AlaCarteHeroGraphic theme={service.theme} />
            </>
          )}
        </div>
      </section>

      <ALaCarteVisualShowcase service={service} />
      <IntentNotes path={service.href} />

      <section className={styles.section} aria-labelledby={`${service.slug}-proof`}>
        <div className={styles.wrap}>
          <Reveal>
            <h2 id={`${service.slug}-proof`}>{content.proofTitle}</h2>
            <p className={styles.sectionLead}>{content.proofLead}</p>
            <div className={styles.proofGrid}>
              {content.proofItems.map((item) => (
                <article key={item.title} className={styles.proofCard}>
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
        aria-labelledby={`${service.slug}-included`}
      >
        <div className={styles.wrap}>
          <Reveal>
            <h2 id={`${service.slug}-included`}>{content.deliverablesTitle}</h2>
            <p className={styles.sectionLead}>{content.deliverablesLead}</p>
            <div className={styles.includeGrid}>
              {content.deliverables.map((item) => (
                <article key={item.title} className={styles.includeCard}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <BodyVisualSection visual={bodyVisuals?.mid} bg="white" />

      <section
        className={`${styles.section} ${styles.sectionNavy}`}
        aria-labelledby={`${service.slug}-process`}
      >
        <div className={styles.wrap}>
          <Reveal>
            <h2 id={`${service.slug}-process`}>{content.processTitle}</h2>
            <p className={styles.sectionLead}>{content.processLead}</p>
            <div className={styles.processGrid}>
              {content.process.map((item, index) => (
                <article key={item.title} className={styles.processCard}>
                  <span className={styles.processNum}>{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <BodyVisualSection visual={bodyVisuals?.lower} bg="cream" />

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby={`${service.slug}-faq`}
      >
        <div className={styles.wrap}>
          <h2 id={`${service.slug}-faq`}>Straight answers</h2>
          <FAQAccordion className={styles.faqAccordion} items={service.faqs} />
        </div>
      </section>

      <section className={styles.close} aria-labelledby={`${service.slug}-close`}>
        <div className={styles.wrap}>
          <h2 id={`${service.slug}-close`}>{content.closeTitle}</h2>
          <p className={styles.closeLead}>{content.closeLead}</p>
          <div className={styles.closeActions}>
            <ALaCartePayButton
              serviceSlugs={[service.slug]}
              className={styles.lightCta}
            >
              Pay now
            </ALaCartePayButton>
            <AddToBundleButton slug={service.slug} tone="dark" addedLabel="Added ✓" />
          </div>
          <p className={styles.disclosure}>{service.billingDisclosure}</p>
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
