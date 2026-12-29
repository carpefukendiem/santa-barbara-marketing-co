import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export type Crumb = {
  label: string;
  href?: string;
};

export function Breadcrumbs({
  items,
  className,
  light = false,
}: {
  items: Crumb[];
  className?: string;
  light?: boolean;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        'min-w-0 max-w-full font-mono text-[14px] uppercase tracking-[0.12em] sm:tracking-[0.14em]',
        light ? 'text-cream' : 'text-stone',
        className,
      )}
    >
      {/* Single path breadcrumb. Wraps on small screens so the last crumb stays readable. */}
      <ol className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li
              key={`${item.label}-${index}`}
              className={cn(
                'flex items-center gap-1.5',
                isLast ? 'min-w-0' : 'shrink-0',
              )}
            >
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={cn(
                    'inline-flex min-h-[44px] min-w-[44px] items-center justify-center',
                    light
                      ? 'text-cream/90 underline-offset-2 hover:text-white hover:underline'
                      : 'hover:text-[color:var(--ochre-ink)]',
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className={cn(
                    isLast && (light ? 'text-white' : 'text-navy'),
                    isLast && 'min-w-0',
                  )}
                  title={isLast ? item.label : undefined}
                >
                  {item.label}
                </span>
              )}
              {!isLast ? (
                <ChevronRight
                  size={14}
                  aria-hidden="true"
                  className="shrink-0 opacity-50"
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
