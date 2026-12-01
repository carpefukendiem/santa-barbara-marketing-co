export function StatsTable({
  headlines,
  rows,
  sourceLine,
}: {
  headlines: ReadonlyArray<{ value: string; label: string }>;
  rows: ReadonlyArray<{
    query: string;
    clicks: number;
    avgPosition: number;
  }>;
  sourceLine: string;
}) {
  return (
    <div className="min-w-0">
      <dl className="grid gap-6 sm:grid-cols-3">
        {headlines.map((item) => (
          <div key={item.label} className="border-t border-rule pt-5">
            <dt className="font-display text-display-md text-ink">
              {item.value}
            </dt>
            <dd className="mt-2 text-body-sm text-stone">{item.label}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[28rem] border-collapse text-left">
          <caption className="sr-only">
            Top Google Search queries by clicks
          </caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="border-b border-rule py-3 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] text-stone"
              >
                Search
              </th>
              <th
                scope="col"
                className="border-b border-rule py-3 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] text-stone"
              >
                Clicks
              </th>
              <th
                scope="col"
                className="border-b border-rule py-3 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] text-stone"
              >
                Average position
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.query}>
                <th
                  scope="row"
                  className="border-b border-rule py-3 pr-4 text-body-sm font-medium text-ink"
                >
                  {row.query}
                </th>
                <td className="border-b border-rule py-3 pr-4 text-body-sm tabular-nums text-ink">
                  {row.clicks}
                </td>
                <td className="border-b border-rule py-3 pr-4 text-body-sm tabular-nums text-ink">
                  {row.avgPosition.toFixed(1)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 max-w-3xl text-body-sm text-stone">{sourceLine}</p>
    </div>
  );
}
