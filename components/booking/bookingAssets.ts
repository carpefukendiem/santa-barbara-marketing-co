import { booking } from '@/lib/booking';

export function warmBookingAssets() {
  if (typeof document === 'undefined') return;
  if (!document.head.querySelector(`link[data-booking-preconnect="${booking.origin}"]`)) {
    const preconnect = document.createElement('link');
    preconnect.rel = 'preconnect';
    preconnect.href = booking.origin;
    preconnect.crossOrigin = 'anonymous';
    preconnect.setAttribute('data-booking-preconnect', booking.origin);
    document.head.appendChild(preconnect);
  }
  if (!document.querySelector(`script[src="${booking.scriptSrc}"]`)) {
    const script = document.createElement('script');
    script.src = booking.scriptSrc;
    script.async = true;
    document.body.appendChild(script);
  }
  void fetch(booking.embedSrc, { mode: 'no-cors', credentials: 'omit' });
}

export function preloadBookCallDialog() {
  void import('@/components/booking/BookCallDialog');
}
