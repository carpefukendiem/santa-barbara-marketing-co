import Image from 'next/image';
import Link from 'next/link';
import { getCaseStudy, shotsFor } from '@/data/caseStudies';
import { FREDS_CASE_STUDY_PATH } from '@/data/fredsUpholsteryCaseStudy';

export function ClientProof({ slugs }: { slugs: string[] }) {
  const items = slugs.flatMap((slug) => {
    const study = getCaseStudy(slug);
    if (!study || study.isPlaceholder) return [];
    return [{ study, shot: shotsFor(slug)?.desktop }];
  });

  if (items.length === 0) return null;

  return (
    <ul className="grid gap-6 lg:grid-cols-2">
      {items.map(({ study, shot }) => (
        <li key={study.slug} className="overflow-hidden bg-white">
          {shot ? (
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              loading="eager"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="h-auto w-full object-cover object-top"
            />
          ) : null}
          <div className="p-6">
            <p className="font-display text-2xl text-navy">{study.client}</p>
            <p className="mt-2 text-lg leading-relaxed text-stone">{study.summary}</p>
            <p className="mt-4 text-lg">
              <Link
                href={`/work/${study.slug}`}
                className="tap-link font-medium text-ocean underline underline-offset-4"
              >
                See the {study.client} project
              </Link>
              {study.slug === 'freds-upholstery' ? (
                <>
                  {' · '}
                  <Link
                    href={FREDS_CASE_STUDY_PATH}
                    className="tap-link font-medium text-ocean underline underline-offset-4"
                  >
                    Boat upholstery Maps case study
                  </Link>
                </>
              ) : null}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
