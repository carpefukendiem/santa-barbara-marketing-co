export function ComparisonTable({
  caption,
  columns,
  rows,
  comfortable = false,
}: {
  caption: string
  columns: readonly string[]
  rows: ReadonlyArray<readonly string[]>
  comfortable?: boolean
}) {
  const wide = columns.length > 3
  const cellText = comfortable
    ? 'text-[17px] md:text-lg'
    : 'text-[15px] md:text-base'
  return (
    <div className="overflow-x-auto border border-rule bg-white">
      <table
        className={`w-full table-fixed border-collapse text-left ${wide ? 'md:min-w-[48rem]' : ''}`}
      >
        <caption className="border-b border-rule bg-cream px-4 py-4 text-left text-lg font-medium text-navy md:px-5">
          {caption}
        </caption>
        <thead>
          <tr className="bg-navy text-cream">
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className={`break-words px-2 py-3 font-medium leading-snug md:px-5 ${cellText}`}
              >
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
                    className={`break-words px-2 py-3 font-medium leading-snug text-navy md:px-5 md:py-4 ${cellText}`}
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={`${row[0]}-${index}`}
                    className={`break-words px-2 py-3 leading-relaxed text-ink md:px-5 md:py-4 ${cellText}`}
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
