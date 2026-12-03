import { RankChip } from '@/components/case-studies/RankChip';
import { RankGridCaption } from '@/components/case-studies/RankGridCaption';
import type { RankArea, RankKeyword } from '@/data/fredsUpholsteryCaseStudy';

function Cell({
  mid,
  north,
}: {
  mid: number;
  north: number;
}) {
  return (
    <div className="flex flex-col items-start gap-1 py-1">
      <RankChip rank={mid} />
      {north !== mid ? (
        <span className="font-mono text-[11px] tracking-[0.04em] text-stone">
          north search: #{north}
        </span>
      ) : null}
    </div>
  );
}

export function RankGridTable({
  areas,
  keywords,
  caption,
  footnote,
}: {
  areas: ReadonlyArray<RankArea>;
  keywords: ReadonlyArray<RankKeyword>;
  caption: string;
  footnote?: string;
}) {
  return (
    <div className="min-w-0">
      <ul className="grid gap-3 lg:hidden">
        {areas.map((area) => (
          <li
            key={area.area}
            className="border border-rule bg-cream-2 px-4 py-4"
          >
            <p className="text-base font-semibold leading-snug text-ink">
              {area.area}
            </p>
            <ul className="mt-2">
              {keywords.map((keyword) => {
                const point = area.keywords[keyword];
                return (
                  <li
                    key={`${area.area}-${keyword}`}
                    className="flex items-center justify-between gap-3 border-t border-rule py-3"
                  >
                    <span className="min-w-0 text-base leading-snug text-ink">
                      {keyword}
                      {point.north !== point.mid ? (
                        <span className="mt-1 block text-base text-stone">
                          north search: #{point.north}
                        </span>
                      ) : null}
                    </span>
                    <RankChip
                      rank={point.mid}
                      className="case-study-rank-chip shrink-0"
                    />
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[40rem] border-collapse text-left">
          <caption className="sr-only">
            Google Maps mid-area ranks by area and keyword
          </caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="border-b border-rule py-3 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] text-stone"
              >
                Area
              </th>
              {keywords.map((keyword) => (
                <th
                  key={keyword}
                  scope="col"
                  className="border-b border-rule py-3 pr-4 font-mono text-[11px] uppercase tracking-[0.14em] text-stone"
                >
                  {keyword}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {areas.map((area) => (
              <tr key={area.area}>
                <th
                  scope="row"
                  className="border-b border-rule py-4 pr-4 align-top text-body-sm font-medium text-ink"
                >
                  {area.area}
                </th>
                {keywords.map((keyword) => {
                  const point = area.keywords[keyword];
                  return (
                    <td
                      key={`${area.area}-${keyword}`}
                      className="border-b border-rule py-4 pr-4 align-top"
                    >
                      <Cell mid={point.mid} north={point.north} />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footnote ? (
        <p className="mt-3 max-w-3xl text-body-sm leading-[1.55] text-stone">
          {footnote}
        </p>
      ) : null}
      <RankGridCaption>{caption}</RankGridCaption>
    </div>
  );
}
