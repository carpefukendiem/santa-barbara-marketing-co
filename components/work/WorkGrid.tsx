'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Chip } from '@/components/ui/Chip';
import { Reveal } from '@/components/ui/Reveal';
import type { CaseStudy } from '@/data/caseStudies';
import type { WorkShot } from '@/data/workShots';
import {
  FREDS_CASE_STUDY_PATH,
  fredsCaseStudyPublished,
} from '@/data/fredsUpholsteryCaseStudy';
import { cn } from '@/lib/utils';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'website', label: 'Website' },
  { id: 'local-seo', label: 'Local SEO' },
  { id: 'crm', label: 'Full CRM' },
  { id: 'google-ads', label: 'Google Ads' },
] as const;

type FilterId = (typeof filters)[number]['id'];

function matchesFilter(study: CaseStudy, filter: FilterId): boolean {
  switch (filter) {
    case 'all':
      return true;
    case 'website':
      return study.servicesUsed.includes('Website');
    case 'local-seo':
      return study.servicesUsed.includes('Local SEO');
    case 'crm':
      return study.servicesUsed.includes('Full CRM');
    case 'google-ads':
      return study.servicesUsed.includes('Google Ads');
    default: {
      const exhaustive: never = filter;
      return exhaustive;
    }
  }
}

function CardShot({ shot, client }: { shot?: WorkShot; client: string }) {
  if (!shot) {
    return (
      <div className="flex aspect-[16/10] items-end bg-navy p-5">
        <p className="font-display text-3xl leading-none text-cream">{client}</p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-navy">
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function WorkGrid({
  studies,
  shots,
}: {
  studies: CaseStudy[];
  shots: Record<string, { desktop?: WorkShot }>;
}) {
  const [filter, setFilter] = useState<FilterId>('all');
  const visible = useMemo(
    () => studies.filter((study) => !study.isPlaceholder && matchesFilter(study, filter)),
    [studies, filter],
  );

  return (
    <Reveal>
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={cn(
              'inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full px-4 py-2 text-sm transition-colors duration-200',
              filter === item.id
                ? 'bg-navy text-cream'
                : 'border border-navy/15 text-navy hover:bg-navy hover:text-white',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((study) => (
          <li key={study.slug}>
            <article className="group flex h-full flex-col border border-navy/10 bg-white shadow-[0_16px_40px_rgba(11,31,51,0.06)]">
              <Link href={`/work/${study.slug}`} className="flex h-full flex-col">
                <CardShot shot={shots[study.slug]?.desktop} client={study.client} />
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
                    {study.industry} · {study.location}
                  </p>
                  <h2 className="mt-2 font-display text-[1.85rem] leading-none text-ink">
                    {study.client}
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {study.servicesUsed.map((service) => (
                      <li key={service}>
                        <Chip className="px-3 py-1 text-xs">{service}</Chip>
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
              {fredsCaseStudyPublished && study.slug === 'freds-upholstery' ? (
                <div className="px-5 pb-5">
                  <Link
                    href={FREDS_CASE_STUDY_PATH}
                    className="tap-link text-sm font-medium text-tile underline underline-offset-4 hover:text-navy"
                  >
                    Read the full case study
                  </Link>
                </div>
              ) : null}
            </article>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
