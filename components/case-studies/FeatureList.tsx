export function FeatureList({
  items,
}: {
  items: ReadonlyArray<{ lead: string; body: string }>;
}) {
  return (
    <ul className="mt-8 space-y-8">
      {items.map((item) => (
        <li key={item.lead} className="max-w-3xl">
          <p className="text-lg leading-[1.6] text-ink">
            <strong className="font-semibold">{item.lead}</strong> {item.body}
          </p>
        </li>
      ))}
    </ul>
  );
}
