import type { ReactNode } from 'react';
import type { ALaCarteTheme } from '@/data/a-la-carte-services';
import styles from './ala-carte-page.module.css';

function Chrome({
  brand,
  meta,
  children,
}: {
  brand: string;
  meta: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.chrome}>
      <div className={styles.studioBar} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className={styles.uiTop}>
        <p className={styles.uiBrand}>{brand}</p>
        <p className={styles.uiMeta}>{meta}</p>
      </div>
      <div className={styles.uiBody}>{children}</div>
    </div>
  );
}

export function GoogleAdsHeroUi() {
  return (
    <figure
      className={styles.ui}
      aria-label="Illustrative Search Command Preview"
    >
      <figcaption className={styles.uiCaption}>
        Illustrative product UI. Not a client report.
      </figcaption>
      <Chrome brand="Search Command Preview" meta="Sample local query">
        <div className={styles.queryBox}>
          <p className={styles.queryLabel}>High-intent local match</p>
          <p className={styles.queryText}>emergency plumber santa barbara</p>
        </div>
        <ul className={styles.slotRow}>
          <li>
            <span>Call extension</span>
            <span className={`${styles.pill} ${styles.pillOk}`}>Ready</span>
          </li>
          <li>
            <span>Location extension</span>
            <span className={`${styles.pill} ${styles.pillOk}`}>Ready</span>
          </li>
          <li>
            <span>Sitelink slots</span>
            <span className={`${styles.pill} ${styles.pillCool}`}>Mapped</span>
          </li>
          <li>
            <span>Negative keyword shield: jobs</span>
            <span className={`${styles.pill} ${styles.pillBlock}`}>BLOCKED</span>
          </li>
          <li>
            <span>Call and form conversions</span>
            <span className={`${styles.pill} ${styles.pillOk}`}>TRACKED</span>
          </li>
        </ul>
      </Chrome>
    </figure>
  );
}

export function SocialAdsHeroUi() {
  return (
    <figure
      className={styles.ui}
      aria-label="Illustrative Multi-Format Ad Creative Board"
    >
      <figcaption className={styles.uiCaption}>
        Illustrative product UI. Not a client report.
      </figcaption>
      <Chrome brand="Multi-Format Ad Creative Board" meta="Sample studio set">
        <span className={styles.badge}>CUSTOM GRAPHICS INCLUDED</span>
        <div className={styles.frames}>
          <div className={styles.frame}>
            <p className={styles.kicker}>Facebook Feed</p>
            <p>Sample local offer frame, 1:1</p>
          </div>
          <div className={styles.frame}>
            <p className={styles.kicker}>Instagram Story / Reel</p>
            <p>Sample vertical frame, 9:16</p>
          </div>
        </div>
        <div className={styles.pills}>
          <span className={`${styles.pill} ${styles.pillWarm}`}>
            Santa Barbara radius
          </span>
          <span className={`${styles.pill} ${styles.pillWarm}`}>Goleta</span>
          <span className={`${styles.pill} ${styles.pillCool}`}>Retargeting on</span>
        </div>
        <ul className={styles.slotRow}>
          <li>
            <span>Creative rotation</span>
            <span className={`${styles.pill} ${styles.pillOk}`}>Scheduled</span>
          </li>
        </ul>
      </Chrome>
    </figure>
  );
}

export function LocalSeoHeroUi() {
  return (
    <figure
      className={styles.ui}
      aria-label="Illustrative Technical SEO and Schema Blueprint"
    >
      <figcaption className={styles.uiCaption}>
        Illustrative product UI. Not a client report.
      </figcaption>
      <Chrome brand="Technical SEO and Schema Blueprint" meta="Sample lab view">
        <ul className={styles.checkList}>
          <li>
            <span>Crawl and index health</span>
            <span className={`${styles.pill} ${styles.pillOk}`}>Checked</span>
          </li>
          <li>
            <span>Core Web Vitals speed checklist</span>
            <span className={`${styles.pill} ${styles.pillWarm}`}>Queued</span>
          </li>
          <li>
            <span>Canonical, sitemap, robots</span>
            <span className={`${styles.pill} ${styles.pillOk}`}>Checked</span>
          </li>
        </ul>
        <div className={styles.schemaTree}>
          <p className={styles.kicker}>JSON-LD verification tree</p>
          <p>LocalBusiness</p>
          <p>Service</p>
          <p>BreadcrumbList</p>
        </div>
        <div className={styles.reportPreview}>
          <p className={styles.kicker}>SBMC Executive Optimization Report</p>
          <p>Fixes completed, then prioritized next steps.</p>
        </div>
      </Chrome>
    </figure>
  );
}

export function HostingHeroUi() {
  return (
    <figure
      className={styles.ui}
      aria-label="Illustrative Managed Edge Hosting Console"
    >
      <figcaption className={styles.uiCaption}>
        Illustrative product UI. Not a client report.
      </figcaption>
      <Chrome brand="Managed Edge Hosting Console" meta="Sample vault view">
        <ul className={styles.statusList}>
          <li>
            <span>Global Edge CDN</span>
            <span className={`${styles.pill} ${styles.pillOk}`}>ACTIVE</span>
          </li>
          <li>
            <span>SSL/TLS Certificate</span>
            <span className={`${styles.pill} ${styles.pillOk}`}>LOCKED</span>
          </li>
          <li>
            <span>Automated Backups</span>
            <span className={`${styles.pill} ${styles.pillCool}`}>SCHEDULED</span>
          </li>
          <li>
            <span>Uptime Monitoring</span>
            <span className={`${styles.pill} ${styles.pillWarm}`}>WATCHING</span>
          </li>
          <li>
            <span>Local support</span>
            <span>(805) 307-7600</span>
          </li>
        </ul>
      </Chrome>
    </figure>
  );
}

export function TechnicalSetupHeroUi() {
  return (
    <figure
      className={styles.ui}
      aria-label="Illustrative Live Signal and Conversion Pipeline"
    >
      <figcaption className={styles.uiCaption}>
        Illustrative product UI. Not a client report.
      </figcaption>
      <Chrome brand="Live Signal and Conversion Pipeline" meta="Sample routing">
        <div className={styles.pipe}>
          <div className={styles.pipeNode}>Website</div>
          <div className={styles.pipeArrow}>Verified event routing</div>
          <ul className={styles.pipeList}>
            <li>
              <span>Google Analytics 4 (GA4)</span>
              <span className={`${styles.pill} ${styles.pillOk}`}>Verified</span>
            </li>
            <li>
              <span>Google Search Console</span>
              <span className={`${styles.pill} ${styles.pillOk}`}>Verified</span>
            </li>
            <li>
              <span>Meta Pixel</span>
              <span className={`${styles.pill} ${styles.pillOk}`}>Verified</span>
            </li>
            <li>
              <span>Google Ads Tag</span>
              <span className={`${styles.pill} ${styles.pillOk}`}>Verified</span>
            </li>
            <li>
              <span>Phone and Form Conversions</span>
              <span className={`${styles.pill} ${styles.pillWarm}`}>Verified</span>
            </li>
          </ul>
          <div className={styles.pipeArrow}>Owner accounts</div>
          <div className={styles.pipeNode}>Verified Owner Accounts</div>
        </div>
      </Chrome>
    </figure>
  );
}

export function SocialPostingHeroUi() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const;
  return (
    <figure
      className={styles.ui}
      aria-label="Illustrative Monthly Content Calendar and Branded Feed Grid"
    >
      <figcaption className={styles.uiCaption}>
        Illustrative product UI. Not a client report.
      </figcaption>
      <Chrome brand="Monthly Content Calendar" meta="Sample week">
        <div className={styles.calendar} aria-hidden="true">
          {days.map((day, index) => (
            <span
              key={`${day}-${index}`}
              className={index === 1 || index === 3 || index === 5 ? styles.busy : undefined}
            >
              {day}
            </span>
          ))}
        </div>
        <div className={styles.feedGrid}>
          <div className={styles.feedTile}>Local tile</div>
          <div className={styles.feedTile}>Offer tile</div>
          <div className={styles.feedTile}>Team tile</div>
        </div>
        <p className={styles.captionPreview}>
          Human-written caption preview: a Tuesday note that sounds like the
          business, not generic filler.
        </p>
        <div className={styles.channelRow}>
          <span>Facebook</span>
          <span>Instagram</span>
          <span>Google Business Profile</span>
        </div>
      </Chrome>
    </figure>
  );
}

export function AlaCarteHeroGraphic({ theme }: { theme: ALaCarteTheme }) {
  switch (theme) {
    case 'citation':
      return null;
    case 'google-ads':
      return <GoogleAdsHeroUi />;
    case 'social-ads':
      return <SocialAdsHeroUi />;
    case 'local-seo-technical':
      return <LocalSeoHeroUi />;
    case 'website-hosting':
      return <HostingHeroUi />;
    case 'technical-setup':
      return <TechnicalSetupHeroUi />;
    case 'social-posting':
      return <SocialPostingHeroUi />;
    default: {
      const unreachable: never = theme;
      return unreachable;
    }
  }
}
