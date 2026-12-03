import { BrowserMock } from '@/components/case-studies/BrowserMock';
import { PhoneMock } from '@/components/case-studies/PhoneMock';

type GalleryFrame = 'browser' | 'phone';

type GalleryShot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  url: string;
  frame: GalleryFrame;
};

function GalleryShotView({ shot }: { shot: GalleryShot }) {
  switch (shot.frame) {
    case 'browser':
      return (
        <BrowserMock
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          url={shot.url}
          caption={shot.caption}
          sizes="(min-width: 1024px) 448px, 86vw"
        />
      );
    case 'phone':
      return (
        <PhoneMock
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          caption={shot.caption}
          sizes="260px"
        />
      );
    default: {
      const exhaustive: never = shot.frame;
      return exhaustive;
    }
  }
}

export function ScreenshotGallery({ items }: { items: ReadonlyArray<GalleryShot> }) {
  return (
    <div>
      <p className="mt-4 text-body-sm text-stone">Scroll sideways for each page.</p>
      <ul
        aria-label="Fred's Upholstery service pages and quote form"
        className="mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
      >
        {items.map((shot) => (
          <li
            key={shot.src}
            className="w-[min(86%,28rem)] shrink-0 snap-start"
          >
            <GalleryShotView shot={shot} />
          </li>
        ))}
      </ul>
    </div>
  );
}
