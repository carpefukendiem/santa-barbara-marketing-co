'use client';

import { useId, useState } from 'react';
import { FigureWithCaption } from '@/components/case-studies/FigureWithCaption';
import { RankGridCaption } from '@/components/case-studies/RankGridCaption';
import { cn } from '@/lib/utils';
import type { CaseStudyImage } from '@/data/fredsUpholsteryCaseStudy';

type KeywordGridItem = {
  label: string;
  image: CaseStudyImage;
};

export function KeywordGridAccordion({
  items,
  rankCaption,
}: {
  items: ReadonlyArray<KeywordGridItem>;
  rankCaption: string;
}) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="mt-8 max-w-4xl">
      {rankCaption ? <RankGridCaption>{rankCaption}</RankGridCaption> : null}
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div
            key={item.label}
            className="border-t border-rule py-5 last:border-b"
          >
            <h4>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className={cn(
                  'flex w-full items-center justify-between gap-4 text-left font-display text-xl font-normal',
                  isOpen ? 'text-tile' : 'text-ink',
                )}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span>{item.label}</span>
                <span
                  className={cn(
                    'font-mono text-lg transition-transform duration-200',
                    isOpen && 'rotate-45',
                  )}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
            </h4>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                'grid overflow-hidden transition-[grid-template-rows] duration-300 ease-sbmc',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
            >
              <div className="min-h-0">
                <div className="pt-5">
                  <FigureWithCaption
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    caption={item.image.caption}
                    sizes="(min-width: 1024px) 720px, 100vw"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
