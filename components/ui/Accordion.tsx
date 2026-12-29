'use client';

import { useId, useState, type CSSProperties } from 'react';
import { useReveal } from '@/lib/useReveal';
import { cn } from '@/lib/utils';
import styles from './city-page-motion.module.css';

export type AccordionItem = {
  question: string;
  answer: string;
};

export function FAQAccordion({
  items,
  className,
  revealItems = false,
  buttonClassName,
}: {
  items: AccordionItem[];
  className?: string;
  revealItems?: boolean;
  buttonClassName?: string;
}) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);
  const { ref, waiting } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={revealItems ? ref : undefined}
      data-stagger={revealItems ? (waiting ? 'wait' : 'shown') : undefined}
      className={cn('max-w-4xl', revealItems && styles.stagger, className)}
    >
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div
            key={item.question}
            className={cn(
              'border-t border-rule py-7 last:border-b',
              revealItems && styles.staggerItem,
            )}
            style={
              revealItems
                ? ({ '--stagger-index': String(index) } as CSSProperties)
                : undefined
            }
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className={cn(
                  'flex w-full items-center justify-between gap-4 text-left font-display text-2xl font-normal',
                  isOpen ? 'text-tile' : 'text-ink',
                  buttonClassName,
                )}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span className="min-w-0 break-words">{item.question}</span>
                <span
                  className={cn(
                    'font-mono text-lg motion-safe:transition-transform motion-safe:duration-200',
                    isOpen && 'rotate-45',
                  )}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                'grid overflow-hidden motion-safe:transition-[grid-template-rows] motion-safe:duration-300 ease-sbmc',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
            >
              <p className="min-h-0 max-w-3xl text-lg text-stone">
                <span className="block pt-4">{item.answer}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export const Accordion = FAQAccordion;
