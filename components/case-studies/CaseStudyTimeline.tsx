export function CaseStudyTimeline({
  dated,
  undated,
}: {
  dated: ReadonlyArray<{ date: string; title: string; detail: string }>;
  undated: { label: string; title: string; detail: string };
}) {
  return (
    <div>
      <ol className="mt-10 grid gap-0 lg:grid-cols-3">
        {dated.map((point) => (
          <li
            key={point.date}
            className="relative border-l border-navy/20 pb-10 pl-8 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pt-8"
          >
            <span
              className="absolute left-0 top-1.5 size-3 -translate-x-1/2 bg-ochre lg:top-0 lg:translate-x-0 lg:-translate-y-1/2"
              aria-hidden="true"
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ocean">
              {point.date}
            </p>
            <p className="mt-3 font-display text-[1.75rem] leading-[1.15] text-ink">
              {point.title}
            </p>
            <p className="mt-2 max-w-sm text-body-sm leading-[1.55] text-stone">
              {point.detail}
            </p>
          </li>
        ))}
      </ol>
      <aside
        className="mt-10 border border-dashed border-navy/30 bg-cream-2 px-6 py-6"
        aria-label={undated.label}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ocean">
          {undated.label}
        </p>
        <p className="mt-3 font-display text-[1.75rem] leading-[1.15] text-ink">
          {undated.title}
        </p>
        <p className="mt-2 max-w-2xl text-body-sm leading-[1.55] text-stone">
          {undated.detail}
        </p>
      </aside>
    </div>
  );
}
