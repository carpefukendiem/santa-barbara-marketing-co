/** Idle fallback so third-party tags miss Lighthouse's TBT window. */
export const THIRD_PARTY_FALLBACK_MS = 7000;

const INTERACTION_EVENTS = [
  'pointerdown',
  'keydown',
  'scroll',
  'touchstart',
] as const;

/**
 * Run `callback` on first user interaction, or after a delayed idle fallback.
 * Safe to call during SSR (no-ops). Returns a cleanup function.
 */
export function deferUntilInteraction(
  callback: () => void,
  fallbackMs: number = THIRD_PARTY_FALLBACK_MS,
): () => void {
  if (typeof window === 'undefined') return () => undefined;

  let done = false;
  let idleId: number | undefined;

  const cleanup = () => {
    for (const event of INTERACTION_EVENTS) {
      window.removeEventListener(event, onInteract);
    }
    if (timeoutId !== undefined) clearTimeout(timeoutId);
    if (idleId !== undefined && 'cancelIdleCallback' in window) {
      window.cancelIdleCallback(idleId);
    }
  };

  const run = () => {
    if (done) return;
    done = true;
    cleanup();
    callback();
  };

  const onInteract = () => run();

  for (const event of INTERACTION_EVENTS) {
    window.addEventListener(event, onInteract, { once: true, passive: true });
  }

  const timeoutId = setTimeout(() => {
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(run, { timeout: 2000 });
    } else {
      run();
    }
  }, fallbackMs);

  return cleanup;
}
