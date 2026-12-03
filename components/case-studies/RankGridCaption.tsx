import { cn } from '@/lib/utils';

export function RankGridCaption({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  if (!children.trim()) {
    throw new Error('RankGridCaption requires non-empty caption text.');
  }

  return (
    <details className="mt-4 max-w-3xl">
      <summary className="flex min-h-11 cursor-pointer items-center font-mono text-sm uppercase tracking-[0.08em] text-stone">
        How we measured
      </summary>
      <p className={cn('mt-2 text-base leading-[1.55]', className ?? 'text-stone')}>
        {children}
      </p>
    </details>
  );
}
