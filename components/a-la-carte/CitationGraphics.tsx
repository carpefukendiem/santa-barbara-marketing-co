import styles from './citation-page.module.css';

const directories = [
  { name: 'Google Business Profile', tier: 'Tier 1', status: 'Locked' },
  { name: 'Apple Business Connect', tier: 'Tier 1', status: 'Locked' },
  { name: 'Bing Places', tier: 'Tier 1', status: 'Queued' },
  { name: 'Yelp', tier: 'Tier 1', status: 'Queued' },
  { name: 'Local chamber listing', tier: 'Local', status: 'Ready' },
  { name: 'Niche trade directory', tier: 'Niche', status: 'Ready' },
] as const;

function statusClass(status: (typeof directories)[number]['status']): string {
  switch (status) {
    case 'Locked':
      return styles.pillLocked ?? '';
    case 'Queued':
      return styles.pillQueued ?? '';
    case 'Ready':
      return styles.pillReady ?? '';
    default: {
      const unreachable: never = status;
      return unreachable;
    }
  }
}

export function CitationProofReport({
  compact = false,
}: {
  compact?: boolean;
}) {
  const rows = compact
    ? directories.slice(0, 4).map((row) => ({ ...row, status: 'Locked' as const }))
    : directories;

  return (
    <figure
      className={compact ? `${styles.report} ${styles.reportCompact}` : styles.report}
      aria-label="Illustrative SBMC Citation Proof Report preview"
    >
      {compact ? null : (
        <figcaption className={styles.reportCaption}>
          Illustrative product UI. Not a client report.
        </figcaption>
      )}
      <div className={styles.reportChrome}>
        <div className={styles.reportStudioBar} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className={styles.reportTop}>
          <p className={styles.reportBrand}>SBMC Citation Proof Report</p>
          <p className={styles.reportMeta}>Sample listing · 3-month build</p>
        </div>
        <div className={styles.napLock}>
          <p className={styles.reportKicker}>Master NAP lock</p>
          <p className={styles.napName}>Sample Storefront LLC</p>
          <p>100 State Street, Santa Barbara, CA 93101</p>
          <p>(805) 555-0140 · Open until 6:00 p.m.</p>
          {compact ? null : <p>https://example-sample.test</p>}
        </div>
        <ul className={styles.dirList}>
          {rows.map((row) => (
            <li key={row.name}>
              <span>
                <strong>{row.name}</strong>
                {compact ? null : <em>{row.tier}</em>}
              </span>
              <span className={`${styles.dirStatus} ${statusClass(row.status)}`}>
                <i aria-hidden="true" />
                {row.status}
              </span>
            </li>
          ))}
        </ul>
        <p className={styles.reportFoot}>
          <span className={styles.ownedBadge}>Client-owned logins</span>
          Logins transferred to business owner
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

const compareRows = [
  {
    label: 'Who holds the logins',
    ours: 'You. Accounts are created in your name.',
    rented: 'The platform or vendor.',
  },
  {
    label: 'If you stop paying',
    ours: 'Listings and logins stay with you.',
    rented:
      "Synced details can revert or the listings can drop out of the platform's control.",
  },
  {
    label: 'How listings are built',
    ours: 'By hand, fully filled out, including local and niche directories.',
    rented: 'Automated feed to a set list of sites.',
  },
  {
    label: 'Proof',
    ours: 'Branded Proof Report with every submission and login.',
    rented: 'A dashboard view inside their system.',
  },
  {
    label: 'Who does the work',
    ours: 'Our Santa Barbara team, white-glove.',
    rented: 'You manage the software, or pay to keep it running.',
  },
] as const;

export function OwnershipCompare() {
  return (
    <div className={styles.compareWrap}>
      <table className={styles.compareTable}>
        <thead>
          <tr>
            <th scope="col"> </th>
            <th scope="col">SBMC Local Citation Campaign</th>
            <th scope="col">Rented listing platforms</th>
          </tr>
        </thead>
        <tbody>
          {compareRows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td>
                <span className={styles.checkMark} aria-hidden="true">
                  ✓
                </span>
                {row.ours}
              </td>
              <td>{row.rented}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function HeroAmbient() {
  return (
    <div className={styles.ambient} aria-hidden="true">
      <div className={styles.mesh} />
      <div className={styles.gridGlow} />
      <div className={styles.grain} />
    </div>
  );
}
