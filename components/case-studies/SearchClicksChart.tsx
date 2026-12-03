import { fredsMonthlySearch } from '@/data/fredsUpholsteryCaseStudy';

const VIEW_W = 760;
const LABEL_X = 168;
const BAR_X = 184;
const BAR_MAX = 470;
const ROW_H = 28;
const TOP = 12;

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function SearchClicksChart() {
  const points = fredsMonthlySearch;
  const fullMonths = points.filter((point) => !point.partial);
  const fullMin = Math.min(...fullMonths.map((point) => point.clicks));
  const fullMax = Math.max(...fullMonths.map((point) => point.clicks));
  const scaleMax =
    Math.ceil(Math.max(...points.map((point) => point.clicks)) / 20) * 20;
  const height = TOP + points.length * ROW_H + 8;

  const rows = points
    .map((point, index) => {
      const y = TOP + index * ROW_H;
      const barW = Math.max(2, (point.clicks / scaleMax) * BAR_MAX);
      const fill = point.partial ? 'url(#freds-partial-month)' : '#0b1f33';
      const stroke = point.partial
        ? ' stroke="#0b1f33" stroke-width="1"'
        : '';
      const label = escapeXml(point.label);
      return `<g><text x="${LABEL_X}" y="${y + 14}" text-anchor="end" fill="#3e4652" font-size="13" font-family="var(--font-sans), sans-serif">${label}</text><rect x="${BAR_X}" y="${y + 4}" width="${barW}" height="16" fill="${fill}"${stroke}></rect><text x="${BAR_X + barW + 8}" y="${y + 16}" fill="#111418" font-size="13" font-weight="600" font-family="var(--font-sans), sans-serif">${point.clicks}</text></g>`;
    })
    .join('');

  const title = `Steady search volume. Monthly Google Search clicks from Oct 21, 2025 to Nov 30, 2026. Full months run from ${fullMin} to ${fullMax} clicks.`;
  const markup = `<title>${escapeXml(title)}</title><defs><pattern id="freds-partial-month" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)"><rect width="6" height="6" fill="#efe6d4"></rect><line x1="0" y1="0" x2="0" y2="6" stroke="#0b1f33" stroke-width="2"></line></pattern></defs>${rows}`;

  return (
    <div className="mt-8">
      <h4 className="font-display text-[1.75rem] leading-[1.15] text-ink">
        Steady search volume
      </h4>
      <p className="mt-3 max-w-3xl text-body-sm leading-[1.55] text-stone">
        Google Search clicks by month, Oct 21, 2025 to Nov 30, 2026. Full
        months run from {fullMin} to {fullMax} clicks. The striped bar is Oct
        21-31, 2025 only. This is steady volume, not a climb.
      </p>
      <figure className="mt-6 border border-rule bg-cream-2 px-4 py-6 sm:px-6">
        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${VIEW_W} ${height}`}
            role="img"
            aria-label={title}
            className="h-auto min-w-[40rem] w-full"
            dangerouslySetInnerHTML={{ __html: markup }}
          />
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-body-sm text-stone">
          <li className="flex items-center gap-2">
            <span className="inline-block h-3 w-6 bg-navy" aria-hidden="true" />
            Full month
          </li>
          <li className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-6 border border-navy bg-[repeating-linear-gradient(45deg,#0b1f33_0_2px,#efe6d4_2px_6px)]"
              aria-hidden="true"
            />
            Oct 21-31, 2025 only
          </li>
        </ul>
        <table className="sr-only">
          <caption>Google Search clicks by month</caption>
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col">Clicks</th>
            </tr>
          </thead>
          <tbody>
            {points.map((point) => (
              <tr key={point.key}>
                <th scope="row">{point.label}</th>
                <td>{point.clicks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
    </div>
  );
}
