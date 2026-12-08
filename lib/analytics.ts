'use client';

import { track as vercelTrack } from '@vercel/analytics';
import { clarityEvent } from '@/lib/clarity';
import { ga4MeasurementId } from '@/lib/ga4';

type EventProps = Record<string, unknown> | undefined;

function analyticsProps(
  props: EventProps,
): Record<string, string | number | boolean> | undefined {
  if (!props) return undefined;
  const safe: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(props)) {
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      safe[key] = value;
    }
  }
  return safe;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    hj?: (...args: unknown[]) => void;
  }
}

/** dataLayer for GTM. Direct gtag only when a GA4 measurement id is configured. */
export function mirrorToDataLayer(eventName: string, props?: EventProps): void {
  if (typeof window === 'undefined') return;
  const payload = props ?? {};
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: eventName, ...payload });
  if (!ga4MeasurementId()) return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }
}

/** dataLayer, optional GA4, Vercel Analytics, Clarity, and Hotjar when present. */
export function pushAnalytics(eventName: string, props?: EventProps): void {
  try {
    mirrorToDataLayer(eventName, props);
  } catch {
    // ignore tag failures
  }
  try {
    vercelTrack(eventName, analyticsProps(props));
  } catch {
    // ignore analytics failures
  }
  try {
    clarityEvent(eventName);
  } catch {
    // ignore
  }
  try {
    if (typeof window !== 'undefined' && typeof window.hj === 'function') {
      window.hj('event', eventName);
    }
  } catch {
    // ignore
  }
}

export function trackEvent(eventName: string, props?: EventProps): void {
  pushAnalytics(eventName, props);
}

export type AnalyticsEvent =
  | 'book_a_call_click'
  | 'lead_submit'
  | 'cta_click'
  | 'phone_click'
  | 'email_click';

export function track(event: AnalyticsEvent, payload: Record<string, unknown> = {}) {
  pushAnalytics(event, payload);
}

export function trackGa4(eventName: string, params: Record<string, unknown> = {}): void {
  mirrorToDataLayer(eventName, params);
}
