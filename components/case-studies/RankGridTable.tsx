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
      <div className="overflow-x-auto">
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
