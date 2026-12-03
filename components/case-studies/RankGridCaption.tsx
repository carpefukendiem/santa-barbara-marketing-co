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
    <p
      className={cn(
        'mt-3 max-w-3xl text-body-sm leading-[1.55]',
        className ?? 'text-stone',
      )}
    >
      {children}
    </p>
  );
}
