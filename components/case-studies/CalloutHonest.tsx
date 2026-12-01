export function CalloutHonest({ children }: { children: string }) {
  return (
    <aside
      className="mt-8 max-w-3xl border-l-4 border-ochre bg-cream-2 px-5 py-4"
      aria-label="Honest note"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ochre-ink">
        Honest note
      </p>
      <p className="mt-2 text-body-sm leading-[1.55] text-ink">{children}</p>
    </aside>
  );
}
