export function StatBand({
  items,
}: {
  items: ReadonlyArray<{ value: string; label: string }>;
}) {
  return (
    <div className="bg-navy text-cream">
      <dl className="grid gap-px bg-cream/15 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={`${item.value}-${item.label}`} className="bg-navy px-5 py-8 sm:px-6">
            <dt className="font-display text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.05] text-cream">
              {item.value}
            </dt>
            <dd className="mt-3 text-body-sm leading-snug text-cream/75">
              {item.label}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
