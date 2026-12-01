export function ReadList({
  items,
}: {
  items: ReadonlyArray<{ lead: string; body: string }>;
}) {
  return (
    <ul className="mt-6 max-w-3xl list-disc space-y-3 pl-6 marker:text-tile">
      {items.map((item) => (
        <li key={item.lead} className="text-lg leading-[1.6] text-ink">
          <strong className="font-semibold">{item.lead}</strong> {item.body}
        </li>
      ))}
    </ul>
  );
}
