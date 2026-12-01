export function DisclosureNote({ children }: { children: string }) {
  return (
    <aside
      className="mt-10 max-w-3xl border border-rule bg-cream-2 px-5 py-4 text-body-sm leading-[1.55] text-ink"
      aria-label="Disclosure"
    >
      {children}
    </aside>
  );
}
