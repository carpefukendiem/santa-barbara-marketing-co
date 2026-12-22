const SAMPLE_GRID = [
  [4, 3, 2, 2, 3, 5, 8],
  [5, 2, 1, 1, 2, 4, 7],
  [6, 3, 1, 1, 1, 3, 6],
  [8, 4, 2, 1, 2, 4, 9],
  [11, 6, 3, 2, 3, 6, 12],
  [14, 9, 5, 4, 5, 8, 16],
  [18, 12, 8, 7, 9, 13, 20],
] as const

function cellTone(rank: number): string {
  if (rank <= 3) return 'bg-[#1f7a4d] text-white'
  if (rank <= 10) return 'bg-[#c4922a] text-navy'
  return 'bg-[#b8432b] text-white'
}

export function RankGridVisual({
  caption,
  queryLabel,
}: {
  caption: string
  queryLabel: string
}) {
  return (
    <figure className="overflow-hidden border border-rule bg-white">
      <div className="border-b border-rule bg-navy px-5 py-4 text-cream">
        <p className="font-mono text-[14px] tracking-[0.12em] uppercase">
          Local rank grid
        </p>
        <p className="mt-1 text-lg">{queryLabel}</p>
      </div>
      <div className="overflow-x-auto p-5">
        <table className="w-full min-w-[28rem] border-collapse text-center">
          <caption className="sr-only">{caption}</caption>
          <tbody>
            {SAMPLE_GRID.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((rank, colIndex) => (
                  <td key={`${rowIndex}-${colIndex}`} className="p-1">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center text-lg font-semibold ${cellTone(rank)}`}
                    >
                      {rank}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="mt-5 flex flex-wrap gap-4 text-base text-ink">
          <li className="flex items-center gap-2">
            <span className="inline-block h-4 w-4 bg-[#1f7a4d]" aria-hidden />
            Rank 1 to 3
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block h-4 w-4 bg-[#c4922a]" aria-hidden />
            Rank 4 to 10
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block h-4 w-4 bg-[#b8432b]" aria-hidden />
            Rank 11 or lower
          </li>
        </ul>
      </div>
      <figcaption className="border-t border-rule px-5 py-4 text-base leading-relaxed text-stone">
        {caption}
      </figcaption>
    </figure>
  )
}
