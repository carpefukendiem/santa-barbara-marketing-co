export function PreviewRibbon({ show }: { show: boolean }) {
  if (!show) return null;

  return (
    <div
      role="status"
      className="sticky top-0 z-[60] border-b border-[color:var(--navy)] bg-navy px-4 py-2 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-cream"
    >
      Preview, not published
    </div>
  );
}
