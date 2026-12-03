export function QuoteCard({
  pullQuote,
  fullReview,
  attribution,
  smallPrint,
}: {
  pullQuote: string;
  fullReview: string;
  attribution: string;
  smallPrint: string;
}) {
  return (
    <blockquote className="max-w-3xl border border-rule bg-cream-2 px-6 py-8 sm:px-8 max-lg:px-5 max-lg:py-6">
      <p className="font-display text-display-md leading-[1.25] text-ink">
        “{pullQuote}”
      </p>
      <p className="mt-6 text-body-sm leading-[1.55] text-stone">
        “{fullReview}”
      </p>
      <cite className="mt-6 block text-body-sm not-italic text-ink">
        {attribution}
      </cite>
      <p className="mt-3 text-[13px] leading-[1.5] text-stone">{smallPrint}</p>
    </blockquote>
  );
}
