import type { HomepageVariantId } from '@/data/homepage-variants';

/** Public Microsoft Clarity project id. Safe to ship in client code. */
export const CLARITY_PROJECT_ID = 'zmyfjnl4aa';

type ClarityCommand = (...args: unknown[]) => void;

declare global {
  interface Window {
    clarity?: ClarityCommand;
  }
}

/** A/B label Clarity should store. Matches the variant already chosen for this render. */
export function clarityVariantLabel(variant: HomepageVariantId): 'A' | 'B' {
  switch (variant) {
    case 'a':
      return 'A';
    case 'b':
      return 'B';
    default: {
      const exhaustive: never = variant;
      return exhaustive;
    }
  }
}

function assertClarityProjectId(projectId: string): void {
  if (!/^[a-z0-9]+$/.test(projectId)) {
    throw new Error('Invalid Clarity project id');
  }
}

/**
 * Queue stub only. Defines `window.clarity` immediately so later calls
 * are stored until the tag finishes loading.
 */
export function clarityStubScript(): string {
  return `window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};`;
}

/**
 * Official Clarity bootstrap. Defines `window.clarity` immediately so later
 * calls queue until `https://www.clarity.ms/tag/{id}` finishes loading.
 */
export function clarityBootstrapScript(
  projectId: string = CLARITY_PROJECT_ID,
): string {
  assertClarityProjectId(projectId);
  return `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${projectId}");`;
}

function clarityInvoke(...args: unknown[]): boolean {
  if (typeof window === 'undefined') return false;
  const clarity = window.clarity;
  // The official snippet stubs this function before the tag loads, and the
  // stub queues arguments. Calling before that stub exists would throw.
  if (typeof clarity !== 'function') return false;
  try {
    clarity(...args);
    return true;
  } catch {
    return false;
  }
}

/** Queue `clarity('set', key, value)` once the bootstrap stub exists. */
export function claritySet(key: string, value: string): boolean {
  return clarityInvoke('set', key, value);
}

/** Queue `clarity('event', name)` once the bootstrap stub exists. */
export function clarityEvent(name: string): boolean {
  return clarityInvoke('event', name);
}
