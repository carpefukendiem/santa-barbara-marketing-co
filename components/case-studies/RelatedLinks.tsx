import Link from 'next/link';

export function RelatedLinks({
  items,
}: {
  items: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <nav aria-labelledby="freds-related-heading">
      <h2
        id="freds-related-heading"
        className="font-display text-h3 text-ink"
      >
        Keep reading
      </h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="tap-link text-lg font-medium text-tile underline underline-offset-4 hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ochre)] max-lg:inline-flex max-lg:min-h-11 max-lg:w-full max-lg:items-center"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
