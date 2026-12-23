import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';

type CardProps = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  accent?: boolean;
  dark?: boolean;
  style?: CSSProperties;
};

export function Card({
  children,
  className,
  dark = false,
  style,
}: CardProps) {
  return (
    <div
      data-card=""
      style={style}
      className={cn(
        'border-t border-rule pt-6',
        dark && 'border-cream/20',
        className,
      )}
    >
      {children}
    </div>
  );
}
