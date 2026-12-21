'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type ALaCartePayButtonProps = {
  serviceSlugs: string[];
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
};

export function ALaCartePayButton({
  serviceSlugs,
  children,
  className,
  wrapperClassName,
}: ALaCartePayButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function startCheckout() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/checkout/a-la-carte', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serviceSlugs }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        url?: string;
        error?: string;
      };
      if (!response.ok || !payload.ok || !payload.url) {
        setError(
          payload.error ||
            'Checkout could not start. Call (805) 307-7600 and we will enroll you from there.',
        );
        return;
      }
      window.location.assign(payload.url);
    } catch {
      setError(
        'Checkout could not start. Call (805) 307-7600 and we will enroll you from there.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={wrapperClassName}>
      <button
        type="button"
        className={cn(className)}
        onClick={startCheckout}
        disabled={loading}
        aria-busy={loading}
      >
        {loading ? 'Starting checkout...' : children}
      </button>
      {error ? (
        <p className="mt-3 text-base" role="alert">
          {error}{' '}
          <a href="tel:8053077600">(805) 307-7600</a>
          {' · '}
          <Link href="/get-started">Get started</Link>
        </p>
      ) : null}
    </div>
  );
}
