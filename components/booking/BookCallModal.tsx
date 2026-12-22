'use client';

import dynamic from 'next/dynamic';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { booking } from '@/lib/booking';
import { isBookingConfirmedMessage } from '@/lib/bookingEvents';
import { trackGa4 } from '@/lib/analytics';
import {
  preloadBookCallDialog,
  warmBookingAssets,
} from '@/components/booking/bookingAssets';

export { BookingCalendarEmbed } from '@/components/booking/BookingCalendarEmbed';

const BookCallDialog = dynamic(
  () =>
    import('@/components/booking/BookCallDialog').then(
      (mod) => mod.BookCallDialog,
    ),
  { ssr: false },
);

const BookCallContext = createContext<{
  open: boolean;
  openModal: () => void;
  closeModal: () => void;
  warm: () => void;
}>({
  open: false,
  openModal: () => undefined,
  closeModal: () => undefined,
  warm: () => undefined,
});

export function useBookCall() {
  return useContext(BookCallContext);
}

function warmBookingUi() {
  warmBookingAssets();
  preloadBookCallDialog();
}

export function BookCallProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const openModal = useCallback(() => {
    warmBookingUi();
    setOpen(true);
  }, []);
  const closeModal = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== booking.origin) return;
      if (!isBookingConfirmedMessage(event.data)) return;
      try {
        if (window.sessionStorage.getItem('sbmc_generate_lead_book_a_call')) return;
        window.sessionStorage.setItem('sbmc_generate_lead_book_a_call', '1');
      } catch {
        // Still record the lead if storage is blocked.
      }
      trackGa4('generate_lead', { form_name: 'book_a_call' });
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, closeModal]);

  return (
    <BookCallContext.Provider value={{ open, openModal, closeModal, warm: warmBookingUi }}>
      {children}
      {open ? <BookCallDialog onClose={closeModal} /> : null}
    </BookCallContext.Provider>
  );
}

export function BookCallButton({
  children,
  className,
  variant = 'primary',
}: {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'inverted';
}) {
  const { openModal } = useBookCall();

  return (
    <button
      type="button"
      className={className}
      data-variant={variant}
      onMouseEnter={warmBookingUi}
      onFocus={warmBookingUi}
      onClick={() => {
        if (typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches) {
          openModal();
          return;
        }
        window.location.href = '/book-a-call';
      }}
    >
      {children}
    </button>
  );
}
