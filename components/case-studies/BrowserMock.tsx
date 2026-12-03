import Image from 'next/image';

export function BrowserMock({
  src,
  alt,
  width,
  height,
  url,
  caption,
  sizes,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  url: string;
  caption: string;
  sizes: string;
}) {
  return (
    <figure>
      <div className="overflow-hidden border border-navy/15 bg-white shadow-[0_18px_40px_rgba(11,31,51,0.12)]">
        <div className="flex items-center gap-2 border-b border-rule bg-cream-2 px-3 py-2.5">
          <span className="size-2.5 bg-navy/25" aria-hidden="true" />
          <span className="size-2.5 bg-navy/40" aria-hidden="true" />
          <span className="size-2.5 bg-navy/70" aria-hidden="true" />
          <p className="ml-2 min-w-0 truncate font-mono text-[11px] tracking-normal text-stone normal-case">
            {url}
          </p>
        </div>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-body-sm leading-[1.55] text-stone">
        {caption}
      </figcaption>
    </figure>
  );
}
