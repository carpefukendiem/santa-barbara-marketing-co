'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export function FooterGate({
  full,
  minimal,
}: {
  full: ReactNode;
  minimal: ReactNode;
}) {
  const pathname = usePathname();
  return <>{pathname === '/book-a-call' ? minimal : full}</>;
}
