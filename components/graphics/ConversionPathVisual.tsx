const STEPS = [
  { title: 'Find', body: 'Maps, search, or an ad puts the store in front of a buyer.' },
  { title: 'Trust', body: 'Product facts, photos, shipping, and pickup rules sit above the fold.' },
  { title: 'Cart', body: 'The phone checkout states tax, shipping, and pickup before payment.' },
  { title: 'Follow-up', body: 'The order or inquiry lands in the full CRM the same day.' },
] as const

export function ConversionPathVisual({ caption }: { caption: string }) {
  return (
    <figure className="border border-rule bg-white">
      <div className="bg-navy px-5 py-4 text-cream">
        <p className="font-mono text-[14px] tracking-[0.12em] uppercase">
          Conversion path
        </p>
        <p className="mt-1 text-lg">From the first tap to a recorded order</p>
      </div>
      <ol className="grid gap-4 p-5 sm:grid-cols-2">
        {STEPS.map((step, index) => (
          <li key={step.title} className="border border-rule p-4">
            <p className="font-mono text-[14px] tracking-[0.12em] text-ocean uppercase">
              Step {index + 1}
            </p>
            <p className="mt-1 text-lg font-medium text-navy">{step.title}</p>
            <p className="mt-1 text-base leading-relaxed text-stone">{step.body}</p>
          </li>
        ))}
      </ol>
      <figcaption className="border-t border-rule px-5 py-4 text-base leading-relaxed text-stone">
        {caption}
      </figcaption>
    </figure>
  )
}
