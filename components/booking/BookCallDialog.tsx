'use client';

import { BookingCalendarEmbed } from '@/components/booking/BookingCalendarEmbed';

export function BookCallDialog({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-navy/70 p-4 pt-16 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-call-title"
    >
      <div className="relative w-full max-w-4xl bg-cream">
        <div className="flex items-center justify-between border-b border-rule px-6 py-4">
          <h2 id="book-call-title" className="font-display text-2xl text-ink">
            Book a 20-Minute Call
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-xs uppercase tracking-[0.16em] text-stone"
          >
            Close
          </button>
        </div>
        <BookingCalendarEmbed fallback={false} />
      </div>
    </div>
  );
}
