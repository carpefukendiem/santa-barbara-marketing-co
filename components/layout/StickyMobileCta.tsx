'use client';

import { usePathname } from 'next/navigation';
import { useBundleOptional } from '@/components/a-la-carte/BundleProvider';
import { Button } from '@/components/ui/Button';
import { standardPrimaryCta } from '@/data/navigation';

const HIDDEN_ON = [
  '/',
  '/book-a-call',
  '/contact',
  '/get-started',
  '/pricing',
  '/services/local-citation-campaign',
  '/services/google-ads',
  '/services/social-ads',
  '/services/local-seo',
  '/santa-barbara-web-design',
  '/santa-barbara-google-ads',
  '/services/strategy',
  '/santa-ynez-valley-web-design',
  '/goleta-web-design',
  '/services/ai-implementation',
  '/services/ai-automation',
  '/services/ai-receptionist',
  '/services/ai-workflow-automation',
  '/services/ai-agents',
  '/services/ai-consulting',
  '/santa-barbara-ai-automation',
  '/services/ai-receptionist-home-services',
  '/services/ai-dental-med-spa',
  '/services/ai-law-firm-intake',
  '/services/ai-auto-repair-shops',
  '/ventura-ai-automation',
  '/resources/ai-receptionist-vs-answering-service',
  '/local-ai-search-statistics',
  '/services/local-seo-technical-optimization',
  '/services/website-hosting',
  '/services/technical-setup',
  '/services/social-posting',
];

export function StickyMobileCta() {
  const pathname = usePathname();
  const { summary, ready } = useBundleOptional();

  if (HIDDEN_ON.includes(pathname) || pathname.startsWith('/hp/')) return null;
  if (ready && summary.services.length > 0) return null;

  const spanish = pathname === '/es' || pathname.startsWith('/es/');
  const scheduleCallOnly =
    pathname === '/services/ai-chat' ||
    pathname === '/services/ai-search-optimization' ||
    pathname === '/resources/ai-receptionist-cost' ||
    pathname === '/resources/ai-search-visibility-local-business';

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 lg:hidden">
      <Button
        href={scheduleCallOnly ? '/book-a-call' : standardPrimaryCta.href}
        className="w-full"
      >
        {scheduleCallOnly
          ? 'Schedule a call'
          : spanish
            ? 'Comenzar ahora'
            : standardPrimaryCta.label}
      </Button>
    </div>
  );
}
