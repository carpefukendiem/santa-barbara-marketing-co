import { RankGridCaption } from '@/components/case-studies/RankGridCaption';
import type { FullGridKeywordSummary } from '@/data/fredsUpholsteryCaseStudy';

function formatAvg(value: number): string {
  return value.toFixed(1);
}

export function FullGridStatsTable({
  rows,
  tableCaption,
  honestyCaption,
}: {
  rows: ReadonlyArray<FullGridKeywordSummary>;
  tableCaption: string;
  honestyCaption: string;
}) {
  return (
    <div className="min-w-0">
      <ul className="grid gap-3 lg:hidden">
        {rows.map((row) => (
          <li
            key={row.keyword}
            className="border border-rule bg-cream-2 px-4 py-4"
          >
            <p className="text-base font-semibold leading-snug text-ink">
              {row.keyword}
            </p>
            <dl className="mt-2">
              <div className="flex items-baseline justify-between gap-4 border-t border-rule py-2.5">
                <dt className="text-base text-stone">Avg rank</dt>
                <dd className="text-base font-medium tabular-nums text-ink">
                  {formatAvg(row.avgRank)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-rule py-2.5">
                <dt className="text-base text-stone">Ranked #1</dt>
                <dd className="text-base font-medium tabular-nums text-ink">
                  {`${row.pctRank1}%`}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-rule py-2.5">
                <dt className="text-base text-stone">Top 3</dt>
                <dd className="text-base font-medium tabular-nums text-ink">
                  {`${row.pctTop3}%`}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-rule py-2.5">
                <dt className="text-base text-stone">Never listed</dt>
                <dd className="text-base font-medium tabular-nums text-ink">
                  {row.pointsNeverListed}
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[36rem] border-collapse text-left">
          <caption className="sr-only">{tableCaption}</caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="border-b border-rule py-3 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] text-stone"
              >
                Keyword
              </th>
              <th
                scope="col"
                className="border-b border-rule py-3 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] text-stone"
              >
                Avg rank
              </th>
              <th
                scope="col"
                className="border-b border-rule py-3 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] text-stone"
              >
                Ranked #1
              </th>
              <th
                scope="col"
                className="border-b border-rule py-3 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] text-stone"
              >
                Top 3
              </th>
              <th
                scope="col"
                className="border-b border-rule py-3 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] text-stone"
              >
                Never listed
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.keyword}>
                <th
                  scope="row"
                  className="border-b border-rule py-3 pr-4 text-body-sm font-medium text-ink"
                >
                  {row.keyword}
                </th>
                <td className="border-b border-rule py-3 pr-4 text-body-sm tabular-nums text-ink">
                  {formatAvg(row.avgRank)}
                </td>
                <td className="border-b border-rule py-3 pr-4 text-body-sm tabular-nums text-ink">
                  {`${row.pctRank1}%`}
                </td>
                <td className="border-b border-rule py-3 pr-4 text-body-sm tabular-nums text-ink">
                  {`${row.pctTop3}%`}
                </td>
                <td className="border-b border-rule py-3 pr-4 text-body-sm tabular-nums text-ink">
                  {row.pointsNeverListed}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 max-w-3xl text-body-sm text-stone">{tableCaption}</p>
      <RankGridCaption>{honestyCaption}</RankGridCaption>
    </div>
  );
}
