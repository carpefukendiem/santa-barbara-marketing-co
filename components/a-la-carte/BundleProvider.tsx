'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import {
  BUNDLE_STORAGE_KEY,
  parseBundleSlugs,
  summarizeBundle,
  uniqueBundleSlugs,
  type BundleSummary,
} from '@/lib/a-la-carte-bundle';

type BundleContextValue = {
  slugs: string[];
  summary: BundleSummary;
  ready: boolean;
  drawerOpen: boolean;
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
};

const BundleContext = createContext<BundleContextValue | null>(null);
const EMPTY_SLUGS: string[] = [];
const listeners = new Set<() => void>();

let hydrated = false;
let memorySlugs: string[] = EMPTY_SLUGS;
let drawerOpen = false;

function emit() {
  for (const listener of listeners) listener();
}

function readStorage(): string[] {
  if (typeof window === 'undefined') return EMPTY_SLUGS;
  return parseBundleSlugs(window.localStorage.getItem(BUNDLE_STORAGE_KEY));
}

function writeStorage(slugs: string[]) {
  memorySlugs = slugs;
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(BUNDLE_STORAGE_KEY, JSON.stringify(slugs));
  }
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!hydrated && typeof window !== 'undefined') {
    memorySlugs = readStorage();
    hydrated = true;
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === BUNDLE_STORAGE_KEY) {
      memorySlugs = parseBundleSlugs(event.newValue);
      emit();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function getSlugsSnapshot() {
  return memorySlugs;
}

function getReadySnapshot() {
  return hydrated;
}

function getDrawerSnapshot() {
  return drawerOpen;
}

function getServerSlugs() {
  return EMPTY_SLUGS;
}

function getServerReady() {
  return false;
}

function getServerDrawer() {
  return false;
}

export function BundleProvider({ children }: { children: ReactNode }) {
  const slugs = useSyncExternalStore(subscribe, getSlugsSnapshot, getServerSlugs);
  const ready = useSyncExternalStore(subscribe, getReadySnapshot, getServerReady);
  const isDrawerOpen = useSyncExternalStore(
    subscribe,
    getDrawerSnapshot,
    getServerDrawer,
  );

  const toggle = useCallback((slug: string) => {
    const next = memorySlugs.includes(slug)
      ? memorySlugs.filter((item) => item !== slug)
      : uniqueBundleSlugs([...memorySlugs, slug]);
    writeStorage(next);
  }, []);

  const remove = useCallback((slug: string) => {
    writeStorage(memorySlugs.filter((item) => item !== slug));
  }, []);

  const clear = useCallback(() => {
    writeStorage([]);
    drawerOpen = false;
    emit();
  }, []);

  const value = useMemo<BundleContextValue>(
    () => ({
      slugs,
      summary: summarizeBundle(slugs),
      ready,
      drawerOpen: isDrawerOpen,
      has: (slug: string) => slugs.includes(slug),
      toggle,
      remove,
      clear,
      openDrawer: () => {
        drawerOpen = true;
        emit();
      },
      closeDrawer: () => {
        drawerOpen = false;
        emit();
      },
    }),
    [clear, isDrawerOpen, ready, remove, slugs, toggle],
  );

  return (
    <BundleContext.Provider value={value}>{children}</BundleContext.Provider>
  );
}

const UNREADY_BUNDLE: BundleContextValue = {
  slugs: EMPTY_SLUGS,
  summary: summarizeBundle(EMPTY_SLUGS),
  ready: false,
  drawerOpen: false,
  has: () => false,
  toggle: () => undefined,
  remove: () => undefined,
  clear: () => undefined,
  openDrawer: () => undefined,
  closeDrawer: () => undefined,
};

export function useBundle(): BundleContextValue {
  const value = useContext(BundleContext);
  if (!value) {
    throw new Error('useBundle must be used within BundleProvider');
  }
  return value;
}

/** Safe on routes that skip cart hydration until a saved bundle is found. */
export function useBundleOptional(): BundleContextValue {
  return useContext(BundleContext) ?? UNREADY_BUNDLE;
}
