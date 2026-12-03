export function StatBand({
  items,
}: {
  items: ReadonlyArray<{ value: string; label: string }>;
}) {
  return (
    <dl className="grid gap-x-8 gap-y-8 border-t border-rule pt-8 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div key={`${item.value}-${item.label}`} className="min-w-0">
          <dt className="font-display text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.05] text-ink">
            {item.value}
          </dt>
          <dd className="mt-3 max-w-xs text-base leading-snug text-stone">{item.label}</dd>
        </div>
      ))}
    </dl>
  );
}
