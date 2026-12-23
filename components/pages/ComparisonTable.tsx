export function ComparisonTable({
  caption,
  columns,
  rows,
}: {
  caption: string
  columns: readonly string[]
  rows: ReadonlyArray<readonly string[]>
}) {
  const wide = columns.length > 3
  return (
    <div className="overflow-x-auto border border-rule bg-white">
      <table
        className={`w-full border-collapse text-left ${wide ? 'min-w-[48rem]' : 'min-w-[36rem]'}`}
      >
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
              {row.map((cell, index) =>
                index === 0 ? (
                  <th
                    key={`${row[0]}-${index}`}
                    scope="row"
                    className="px-5 py-4 text-base font-medium text-navy"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={`${row[0]}-${index}`}
                    className="px-5 py-4 text-base leading-relaxed text-ink"
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
