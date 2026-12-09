'use client';

import { useReveal } from '@/lib/useReveal';
import { cn } from '@/lib/utils';

export function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, waiting } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-reveal={waiting ? 'wait' : 'shown'}
      className={cn('reveal', className)}
    >
      {children}
    </div>
  );
}
