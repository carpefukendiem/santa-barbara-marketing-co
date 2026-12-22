'use client';

import { ga4MeasurementId } from '@/lib/ga4';

type EventProps = Record<string, unknown> | undefined;

export function trackEvent(eventName: string, props?: EventProps): void {
  try {
    const w = window as unknown as {
      gtag?: (...args: unknown[]) => void;
      dataLayer?: Array<Record<string, unknown>>;
    };
    if (typeof w.gtag === 'function') {
      w.gtag('event', eventName, props ?? {});
      return;
    }
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event: eventName, ...(props ?? {}) });
    }
  } catch {
    // no-op when analytics is unavailable
  }
}

export type AnalyticsEvent =
  | 'book_a_call_click'
  | 'lead_submit'
  | 'cta_click'
  | 'phone_click'
  | 'email_click';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: AnalyticsEvent, payload: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...payload });
}

type Gtag = (...args: unknown[]) => void;

export function trackGa4(eventName: string, params: Record<string, unknown> = {}): void {
  if (!ga4MeasurementId()) return;
  if (typeof window === 'undefined') return;
  const w = window as Window & { gtag?: Gtag };
  if (typeof w.gtag !== 'function') return;
  w.gtag('event', eventName, params);
}
