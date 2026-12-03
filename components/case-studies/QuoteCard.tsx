import { Star } from 'lucide-react';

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
    <blockquote className="relative overflow-hidden border border-navy bg-navy px-6 py-10 text-cream sm:px-10 sm:py-14">
      <div
        className="pointer-events-none absolute -left-2 -top-6 font-display text-[8rem] leading-none text-ochre/90"
        aria-hidden="true"
      >
        “
      </div>
      <p className="flex gap-1 text-ochre" aria-hidden="true">
        <Star size={16} fill="currentColor" strokeWidth={0} />
        <Star size={16} fill="currentColor" strokeWidth={0} />
        <Star size={16} fill="currentColor" strokeWidth={0} />
        <Star size={16} fill="currentColor" strokeWidth={0} />
        <Star size={16} fill="currentColor" strokeWidth={0} />
      </p>
      <p className="relative mt-6 max-w-4xl font-display text-[clamp(1.75rem,3vw,2.75rem)] font-normal leading-[1.25] text-cream">
        “{pullQuote}”
      </p>
      <p className="relative mt-8 max-w-3xl text-body-sm leading-[1.6] text-cream/75">
        “{fullReview}”
      </p>
      <footer className="relative mt-8 border-t border-cream/20 pt-6">
        <cite className="block text-body-sm not-italic text-cream">
          {attribution}
        </cite>
        <p className="mt-3 max-w-3xl text-[13px] leading-[1.5] text-cream/65">
          {smallPrint}
        </p>
      </footer>
    </blockquote>
  );
}
