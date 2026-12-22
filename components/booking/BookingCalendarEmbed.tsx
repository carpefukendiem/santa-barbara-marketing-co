'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { booking } from '@/lib/booking';
import { site } from '@/data/site';
import { warmBookingAssets } from '@/components/booking/bookingAssets';

export function BookingCalendarEmbed({
  className,
  fallback = true,
}: {
  className?: string;
  fallback?: boolean;
}) {
  const iframeId = `${booking.calendarId}_booking`;
  const rootRef = useRef<HTMLDivElement>(null);
  const [loadScript, setLoadScript] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || loadScript) return;

    const activate = () => {
      warmBookingAssets();
      setLoadScript(true);
    };

    if (typeof IntersectionObserver === 'undefined') {
      activate();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          activate();
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px', threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [loadScript]);

  return (
    <div ref={rootRef} className="bg-cream">
      <iframe
        id={iframeId}
        src={booking.embedSrc}
        title="Book a 20-minute call"
        allow="payment"
        scrolling="no"
        loading="lazy"
        className={className ?? 'w-full min-h-[880px] border-0'}
        style={{ overflow: 'hidden' }}
      />
      {loadScript ? (
        <Script src={booking.scriptSrc} strategy="lazyOnload" />
      ) : null}
      {fallback ? (
        <p className="border-t border-rule px-6 py-4 text-sm text-stone">
          If the calendar does not load,{' '}
          <a
            href={booking.schedulingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink underline underline-offset-4 hover:text-tile"
          >
            open it in a new tab
          </a>
          {` or email ${site.email}.`}
        </p>
      ) : null}
    </div>
  );
}
