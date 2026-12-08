import type { AnalyticsReport } from '@/lib/funnel/report'
import type { AbVariantStats } from '@/lib/ab/store'

function pct(rate: number | null): string {
  if (rate == null) return 'n/a'
  return `${(rate * 100).toFixed(1)}%`
}

function num(value: number): string {
  return new Intl.NumberFormat('en-US').format(value)
}

function bar(value: number, max: number): string {
  if (max <= 0 || value <= 0) return '0%'
  return `${Math.max(4, Math.round((value / max) * 100))}%`
}

const VARIANT_LABEL: Record<AbVariantStats['variant'], string> = {
  a: 'Variant A',
  b: 'Variant B',
}

export function AnalyticsDashboard({
  report,
  source,
  range,
  ab,
  abError,
}: {
  report: AnalyticsReport
  source: 'memory' | 'supabase'
  range: '7' | '30' | '90'
  ab: AbVariantStats[] | null
  abError: string | null
}) {
  const maxFunnel = Math.max(1, ...report.funnel.map((step) => step.sessions))
  const maxPage = Math.max(1, ...report.topPages.map((row) => row.count))
  const empty = report.pageViews === 0 && report.formSubmits === 0 && report.bookingClicks === 0
  const emailSources = report.sources.filter(
    (row) => row.medium === 'email' || row.source.toLowerCase().includes('email'),
  )

  return (
    <div className="dash">
      <p className="note">
        {source === 'memory'
          ? 'These counts are from this server process only. They reset when the process restarts. Set SUPABASE_URL, SUPABASE_ANON_KEY, and ANALYTICS_REPORT_SECRET, then apply the analytics migration, for counts that survive a restart.'
          : 'Counts are stored events for this range. Empty cells are real zeros, not sample numbers.'}
      </p>
      {empty ? <p className="note">No events in this range yet.</p> : null}

      <div className="tiles">
        <Tile label="Visits" value={num(report.visits)} />
        <Tile label="Page views" value={num(report.pageViews)} />
        <Tile label="Form starts" value={num(report.formStarts)} />
        <Tile label="Form submits" value={num(report.formSubmits)} />
        <Tile label="Conversion" value={pct(report.conversion)} />
        <Tile label="Booking clicks" value={num(report.bookingClicks)} />
        <Tile label="Pricing clicks" value={num(report.pricingClicks)} />
        <Tile label="Checkout clicks" value={num(report.checkoutClicks)} />
      </div>

      <section>
        <h2>Funnel</h2>
        <p className="lede">
          Unique sessions. Drop-off is how many sessions from the previous step did not reach this one.
          Conversion is form submits divided by visits.
        </p>
        <div className="stack">
          {report.funnel.map((step) => (
            <div key={step.label} className="funnel-row">
              <div className="funnel-label">
                <strong>{step.label}</strong>
                <span>{num(step.sessions)} sessions</span>
              </div>
              <div className="track" aria-hidden="true">
                <div className="fill" style={{ width: bar(step.sessions, maxFunnel) }} />
              </div>
              <div className="funnel-meta">
                {step.fromPrevious == null
                  ? step.label === 'Visits'
                    ? 'First step'
                    : 'n/a'
                  : `${pct(step.fromPrevious)} from previous, drop-off ${num(step.dropOff ?? 0)}`}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Form step drop-off</h2>
        {report.formSteps.length === 0 ? (
          <p>No form steps in this range.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Form</th>
                <th>Step</th>
                <th>Sessions</th>
                <th>Drop-off</th>
              </tr>
            </thead>
            <tbody>
              {report.formSteps.map((step) => (
                <tr key={`${step.form}-${step.step}`}>
                  <td>{step.form}</td>
                  <td>{step.step}</td>
                  <td>{num(step.sessions)}</td>
                  <td>{step.dropOff == null ? 'First step' : num(step.dropOff)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section>
        <h2>Top pages</h2>
        {report.topPages.length === 0 ? (
          <p>No page views in this range.</p>
        ) : (
          <div className="stack">
            {report.topPages.map((row) => (
              <div key={row.label} className="bar-row">
                <div className="bar-label">
                  <span>{row.label}</span>
                  <span>
                    {num(row.count)} views, {num(row.sessions)} sessions
                  </span>
                </div>
                <div className="track" aria-hidden="true">
                  <div className="fill" style={{ width: bar(row.count, maxPage) }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2>Clicks</h2>
        {report.topClicks.length === 0 ? (
          <p>No clicks in this range.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Event</th>
                <th>Count</th>
                <th>Sessions</th>
              </tr>
            </thead>
            <tbody>
              {report.topClicks.map((row) => (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  <td>{num(row.count)}</td>
                  <td>{num(row.sessions)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section>
        <h2>Traffic sources</h2>
        <p className="lede">
          First-touch utm_source, utm_medium, and utm_campaign on the visit. (direct) has no source.
          (none) has no medium or campaign. Email rows are cold-email and other email campaigns.
        </p>
        {report.sources.length === 0 ? (
          <p>No attributed visits in this range.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Source</th>
                <th>Medium</th>
                <th>Campaign</th>
                <th>Visits</th>
                <th>Submits</th>
              </tr>
            </thead>
            <tbody>
              {report.sources.map((row) => (
                <tr key={`${row.source}-${row.medium}-${row.campaign}`}>
                  <td>{row.source}</td>
                  <td>{row.medium}</td>
                  <td>{row.campaign}</td>
                  <td>{num(row.visits)}</td>
                  <td>{num(row.submits)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <h3>Email campaigns</h3>
        {emailSources.length === 0 ? (
          <p>No email-campaign visits in this range.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Source</th>
                <th>Campaign</th>
                <th>Visits</th>
                <th>Submits</th>
              </tr>
            </thead>
            <tbody>
              {emailSources.map((row) => (
                <tr key={`email-${row.source}-${row.campaign}`}>
                  <td>{row.source}</td>
                  <td>{row.campaign}</td>
                  <td>{num(row.visits)}</td>
                  <td>{num(row.submits)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section>
        <h2>Homepage variant on these events</h2>
        <p className="lede">
          Variant A or B is the homepage test cookie when the event fired. Unset means the visitor
          had no variant cookie. Range: last {range} days.
        </p>
        <table>
          <thead>
            <tr>
              <th>Variant</th>
              <th>Visits</th>
              <th>Form starts</th>
              <th>Form submits</th>
              <th>Booking clicks</th>
              <th>Checkout clicks</th>
              <th>Conversion</th>
            </tr>
          </thead>
          <tbody>
            {report.variants.map((row) => (
              <tr key={row.variant}>
                <td>{row.variant === 'unset' ? 'Unset' : `Variant ${row.variant.toUpperCase()}`}</td>
                <td>{num(row.visits)}</td>
                <td>{num(row.formStarts)}</td>
                <td>{num(row.formSubmits)}</td>
                <td>{num(row.bookingClicks)}</td>
                <td>{num(row.checkoutClicks)}</td>
                <td>{pct(row.conversion)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>Scroll depth</h2>
        <p className="lede">Sessions that reached 25, 50, or 75 percent of a scrollable page.</p>
        <div className="tiles">
          {report.scroll.map((row) => (
            <Tile key={row.depth} label={`${row.depth}%`} value={num(row.sessions)} />
          ))}
        </div>
      </section>

      <section>
        <h2>Existing homepage test store</h2>
        <p className="lede">
          Separate from the chart above. This is the homepage test event store already used by the
          results API. It is all-time, not limited to the range switch.
        </p>
        {abError ? <p>{abError}</p> : null}
        {ab ? (
          <table>
            <thead>
              <tr>
                <th>Variant</th>
                <th>Exposures</th>
                <th>Plan clicks</th>
                <th>Checkout starts</th>
                <th>Checkout completes</th>
                <th>Booking clicks</th>
                <th>Bookings</th>
              </tr>
            </thead>
            <tbody>
              {ab.map((row) => (
                <tr key={row.variant}>
                  <td>{VARIANT_LABEL[row.variant]}</td>
                  <td>{num(row.exposures)}</td>
                  <td>{num(row.visitors.start_plan_click)}</td>
                  <td>{num(row.visitors.checkout_start)}</td>
                  <td>{num(row.visitors.checkout_complete)}</td>
                  <td>{num(row.visitors.book_call_click)}</td>
                  <td>{num(row.visitors.booking_complete)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
      </section>
    </div>
  )
}

function Tile({ label, value }: { label: string; value: string }) {
  return (
    <div className="tile">
      <p className="tile-label">{label}</p>
      <p className="tile-value">{value}</p>
    </div>
  )
}
