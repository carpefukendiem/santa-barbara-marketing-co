import styles from './citation-page.module.css';

const directories = [
  { name: 'Google Business Profile', tier: 'Tier 1', status: 'Locked' },
  { name: 'Apple Business Connect', tier: 'Tier 1', status: 'Locked' },
  { name: 'Bing Places', tier: 'Tier 1', status: 'Queued' },
  { name: 'Yelp', tier: 'Tier 1', status: 'Queued' },
  { name: 'Local chamber listing', tier: 'Local', status: 'Ready' },
  { name: 'Niche trade directory', tier: 'Niche', status: 'Ready' },
] as const;

export function CitationProofReport() {
  return (
    <figure className={styles.report} aria-label="Illustrative SBMC Citation Proof Report preview">
      <figcaption className={styles.reportCaption}>
        Illustrative product UI. Not a client report.
      </figcaption>
      <div className={styles.reportChrome}>
        <div className={styles.reportTop}>
          <p className={styles.reportBrand}>SBMC Citation Proof Report</p>
          <p className={styles.reportMeta}>Sample listing · 3-month build</p>
        </div>
        <div className={styles.napLock}>
          <p className={styles.reportKicker}>Master NAP lock</p>
          <p className={styles.napName}>Sample Storefront LLC</p>
          <p>100 State Street, Santa Barbara, CA 93101</p>
          <p>(805) 555-0140 · Open until 6:00 p.m.</p>
          <p>https://example-sample.test</p>
        </div>
        <ul className={styles.dirList}>
          {directories.map((row) => (
            <li key={row.name}>
              <span>
                <strong>{row.name}</strong>
                <em>{row.tier}</em>
              </span>
              <span className={styles.dirStatus}>{row.status}</span>
            </li>
          ))}
        </ul>
        <p className={styles.reportFoot}>
          Client-owned logins · Duplicate audit attached · No rented accounts
        </p>
      </div>
    </figure>
  );
}

export function CitationTimeline() {
  const steps = [
    {
      day: 'Day 1',
      title: 'NAP lock and kit',
      body: 'Legal or DBA name, address, phone, hours, URL, categories, and the optimization kit.',
    },
    {
      day: 'Days 1 to 90',
      title: 'Audit and submissions',
      body: 'Existing listings and duplicates get cleaned. Optimized submissions go out across the Big 4 plus 25 to 40 directories.',
    },
    {
      day: 'Day 90',
      title: 'Proof Report',
      body: 'You receive the branded SBMC Citation Proof Report with the login inventory.',
    },
    {
      day: 'Day 91',
      title: 'Maintenance begins',
      body: '$49/month ongoing checks, seasonal updates, and a monthly health report. Cancel anytime.',
    },
  ] as const;

  return (
    <ol className={styles.timeline}>
      {steps.map((step) => (
        <li key={step.day}>
          <p className={styles.timelineDay}>{step.day}</p>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function OwnershipCompare() {
  return (
    <div className={styles.ownGrid}>
      <article className={styles.ownCard}>
        <p className={styles.reportKicker}>Client-owned</p>
        <h3>Your logins. Your listings.</h3>
        <ul>
          <li>Accounts created in your name</li>
          <li>You keep access if you cancel</li>
          <li>No rented directory lock-in</li>
          <li>Proof Report lists every login</li>
        </ul>
      </article>
      <article className={`${styles.ownCard} ${styles.ownCardMuted}`}>
        <p className={styles.reportKicker}>Rented listings</p>
        <h3>The vendor holds the keys.</h3>
        <ul>
          <li>Logins stay on the agency side</li>
          <li>Canceling can take the listings with it</li>
          <li>Harder to audit what is actually live</li>
          <li>You wait on someone else to make edits</li>
        </ul>
      </article>
    </div>
  );
}

export function HeroAmbient() {
  return (
    <div className={styles.ambient} aria-hidden="true">
      <svg viewBox="0 0 800 520" className={styles.ambientSvg}>
        <defs>
          <linearGradient id="citationGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d9a441" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#b8432b" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <circle cx="640" cy="90" r="180" fill="url(#citationGlow)" />
        <path
          d="M40 360c90-70 170-40 250-90s150-20 230-70 160-10 240-80"
          fill="none"
          stroke="#d9a441"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <path
          d="M20 430c110-50 180-20 270-80s170-30 260-70 150-20 230-90"
          fill="none"
          stroke="#f7f1e6"
          strokeOpacity="0.18"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
