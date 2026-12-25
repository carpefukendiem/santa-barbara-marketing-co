import type { ReactNode } from 'react';
import type { PageTheme } from '@/data/wave1PageThemes';

export function ThemedPage({
  theme,
  children,
}: {
  theme?: PageTheme;
  children: ReactNode;
}) {
  if (!theme) return children;
  return (
    <div data-page-theme={theme} className="page-theme-root">
      {children}
    </div>
  );
}
