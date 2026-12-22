const LAYERS = [
  {
    title: 'LocalBusiness + NAP',
    body: 'Name, street, phone, hours, and founding year in one entity machines can cite.',
  },
  {
    title: 'Service + areaServed',
    body: 'What you sell, and the cities you actually cover, without doorway clones.',
  },
  {
    title: 'FAQPage',
    body: 'Direct answers that ChatGPT, Perplexity, and AI Overviews can quote.',
  },
  {
    title: 'BreadcrumbList',
    body: 'One path from Home to the page, so the URL is not an orphan.',
  },
] as const

export function SchemaStackVisual({ caption }: { caption: string }) {
  return (
    <figure className="border border-rule bg-white">
      <div className="bg-navy px-5 py-4 text-cream">
        <p className="font-mono text-[14px] tracking-[0.12em] uppercase">
          Structured data stack
        </p>
        <p className="mt-1 text-lg">JSON-LD a local business can stand behind</p>
      </div>
      <ol className="grid gap-3 p-5">
        {LAYERS.map((layer, index) => (
          <li key={layer.title} className="border border-rule bg-cream p-4">
            <p className="font-mono text-[14px] tracking-[0.12em] text-ocean uppercase">
              Layer {index + 1}
            </p>
            <p className="mt-1 text-lg font-medium text-navy">{layer.title}</p>
            <p className="mt-1 text-base leading-relaxed text-stone">{layer.body}</p>
          </li>
        ))}
      </ol>
      <figcaption className="border-t border-rule px-5 py-4 text-base leading-relaxed text-stone">
        {caption}
      </figcaption>
    </figure>
  )
}
