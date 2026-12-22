const PACK = [
  {
    rank: '1',
    name: 'Your listing, when the work is done',
    note: 'Hours, category, photos, and reviews match the door.',
  },
  {
    rank: '2',
    name: 'A closer pin with a thinner profile',
    note: 'Distance helps them. Completeness is still a fight you can win.',
  },
  {
    rank: '3',
    name: 'A well-reviewed shop one corridor over',
    note: 'Prominence keeps them in the three even when they are not closest.',
  },
] as const

export function MapPackVisual({ caption }: { caption: string }) {
  return (
    <figure className="border border-rule bg-cream">
      <div className="bg-navy px-5 py-4 text-cream">
        <p className="font-mono text-[14px] tracking-[0.12em] uppercase">
          Google Map Pack
        </p>
        <p className="mt-1 text-lg">The three listings most people tap</p>
      </div>
      <ol className="divide-y divide-rule">
        {PACK.map((item) => (
          <li key={item.rank} className="flex gap-4 px-5 py-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-tile text-xl font-semibold text-cream">
              {item.rank}
            </span>
            <div>
              <p className="text-lg font-medium text-navy">{item.name}</p>
              <p className="mt-1 text-base leading-relaxed text-stone">{item.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="border-t border-rule px-5 py-4 text-base leading-relaxed text-stone">
        {caption}
      </figcaption>
    </figure>
  )
}
