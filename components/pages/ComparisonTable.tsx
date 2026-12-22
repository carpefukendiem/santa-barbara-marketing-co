export function ComparisonTable({
  caption,
  columns,
  rows,
}: {
  caption: string
  columns: [string, string, string]
  rows: Array<[string, string, string]>
}) {
  return (
    <div className="overflow-x-auto border border-rule bg-white">
      <table className="w-full min-w-[36rem] border-collapse text-left">
        <caption className="border-b border-rule bg-cream px-5 py-4 text-left text-lg font-medium text-navy">
          {caption}
        </caption>
        <thead>
          <tr className="bg-navy text-cream">
            {columns.map((column) => (
              <th key={column} scope="col" className="px-5 py-3 text-base font-medium">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-rule">
              <th scope="row" className="px-5 py-4 text-base font-medium text-navy">
                {row[0]}
              </th>
              <td className="px-5 py-4 text-base leading-relaxed text-ink">{row[1]}</td>
              <td className="px-5 py-4 text-base leading-relaxed text-ink">{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
