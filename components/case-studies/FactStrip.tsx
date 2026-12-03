export function FactStrip({
  items,
}: {
  items: ReadonlyArray<{ value: string; label: string }>;
}) {
  return (
    <dl className="case-study-metrics grid gap-6 border-t border-rule pt-8 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div key={`${item.value}-${item.label}`}>
          <dt className="font-display text-display-md text-ink">{item.value}</dt>
          <dd className="mt-2 text-body-sm leading-[1.5] text-stone">
            {item.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}
