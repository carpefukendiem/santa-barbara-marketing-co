'use client';

import { useSyncExternalStore, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { BundleChrome } from '@/components/a-la-carte/BundleChrome';
import { BundleProvider } from '@/components/a-la-carte/BundleProvider';
import {
  BUNDLE_STORAGE_KEY,
  parseBundleSlugs,
} from '@/lib/a-la-carte-bundle';

function isBundleRoute(pathname: string): boolean {
  return (
    pathname === '/services' ||
    pathname.startsWith('/services/') ||
    pathname === '/get-started' ||
    pathname.startsWith('/get-started/')
  );
}

function subscribeStoredBundle(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  return () => window.removeEventListener('storage', onStoreChange);
}

function getStoredBundleSnapshot() {
  try {
    return parseBundleSlugs(window.localStorage.getItem(BUNDLE_STORAGE_KEY)).length > 0;
  } catch {
    return false;
  }
}

function getServerStoredBundleSnapshot() {
  return false;
}

/**
 * Hydrate cart state on a la carte / checkout routes, or when a saved bundle
 * already exists. The homepage stays free of cart hydration on a clean visit.
 */
export function BundleRoot({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const immediate = isBundleRoute(pathname);
  const stored = useSyncExternalStore(
    subscribeStoredBundle,
    getStoredBundleSnapshot,
    getServerStoredBundleSnapshot,
  );

  if (immediate || stored) {
    return (
      <BundleProvider>
        {children}
        <BundleChrome />
      </BundleProvider>
    );
  }

  return <>{children}</>;
}
