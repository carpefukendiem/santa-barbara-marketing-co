import Image from 'next/image';

export function PhoneMock({
  src,
  alt,
  width,
  height,
  caption,
  sizes = '260px',
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  sizes?: string;
}) {
  return (
    <figure>
      <div className="mx-auto w-full max-w-[260px] border-[8px] border-navy bg-navy shadow-[0_18px_40px_rgba(11,31,51,0.18)] rounded-[2rem]">
        <div className="overflow-hidden rounded-[1.35rem] bg-white">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            className="h-auto w-full"
          />
        </div>
      </div>
      <figcaption className="mt-3 text-center text-body-sm leading-[1.55] text-stone">
        {caption}
      </figcaption>
    </figure>
  );
}
