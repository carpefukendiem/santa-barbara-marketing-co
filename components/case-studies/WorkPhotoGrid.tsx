import Image from 'next/image';
import { Heading } from '@/components/ui/Heading';

type WorkPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export function WorkPhotoGrid({
  groups,
}: {
  groups: ReadonlyArray<{ label: string; photos: ReadonlyArray<WorkPhoto> }>;
}) {
  return (
    <div className="mt-10 space-y-14">
      {groups.map((group) => (
        <div key={group.label}>
          <Heading as="h3" size="sm">
            {group.label}
          </Heading>
          <div className="mt-6 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {group.photos.map((photo) => (
              <figure key={photo.src} className="mb-5 break-inside-avoid">
                <div className="border border-navy/15 bg-navy p-2">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-body-sm leading-[1.55] text-stone">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
