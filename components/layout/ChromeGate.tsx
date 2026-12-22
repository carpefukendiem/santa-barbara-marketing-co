'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

function isBareRoute(pathname: string): boolean {
  return (
    pathname === '/demos' ||
    pathname.startsWith('/demos/') ||
    pathname === '/admin' ||
    pathname.startsWith('/admin/')
  );
}

/** Skip marketing chrome on demo and admin routes. */
export function ChromeGate({
  bare,
  children,
}: {
  bare: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  if (isBareRoute(pathname)) return <>{bare}</>;
  return <>{children}</>;
}
