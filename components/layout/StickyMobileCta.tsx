'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useBundleOptional } from '@/components/a-la-carte/BundleProvider';
import { Button } from '@/components/ui/Button';
import {
  checkoutUrlFor,
  localCitationCampaign,
} from '@/data/a-la-carte-services';
import { standardPrimaryCta } from '@/data/navigation';

const HIDDEN_ON = [
  '/',
  '/book-a-call',
  '/contact',
  '/get-started',
  '/pricing',
  '/services/google-ads',
  '/services/social-ads',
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
  '/services/ai-chat',
  '/services/ai-search-optimization',
  '/services/local-seo-technical-optimization',
  '/services/website-hosting',
  '/services/technical-setup',
  '/services/social-posting',
];

const DEFER_HERO_PATHS = [
  '/services/ecommerce-websites',
  '/services/google-business-profile',
  '/services/local-citation-campaign',
  '/services/local-seo',
];

function heroIsFullyOutOfView(hero: Element) {
  return hero.getBoundingClientRect().bottom <= 0;
}

export function StickyMobileCta() {
  const pathname = usePathname();
  const { summary, ready } = useBundleOptional();
  const deferUntilHeroLeaves = DEFER_HERO_PATHS.includes(pathname);
  const [heroCleared, setHeroCleared] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(true);
  const [slidIn, setSlidIn] = useState(false);

  useEffect(() => {
    if (!deferUntilHeroLeaves) {
      setHeroCleared(false);
      return;
    }

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReduceMotion(media.matches);
    syncMotion();
    media.addEventListener('change', syncMotion);

    const hero = document.querySelector('[data-sticky-hero]');
    if (!hero) {
      return () => media.removeEventListener('change', syncMotion);
    }

    const update = () => setHeroCleared(heroIsFullyOutOfView(hero));
    update();

    const observer = new IntersectionObserver(
      () => {
        update();
      },
      { threshold: 0 },
    );
    observer.observe(hero);

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      media.removeEventListener('change', syncMotion);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [deferUntilHeroLeaves, pathname]);

  useEffect(() => {
    if (!deferUntilHeroLeaves || !heroCleared) {
      setSlidIn(false);
      return;
    }
    if (reduceMotion) {
      setSlidIn(true);
      return;
    }
    const frame = window.requestAnimationFrame(() => setSlidIn(true));
    return () => window.cancelAnimationFrame(frame);
  }, [deferUntilHeroLeaves, heroCleared, reduceMotion]);

  if (HIDDEN_ON.includes(pathname) || pathname.startsWith('/hp/')) return null;
  if (ready && summary.services.length > 0) return null;
  if (deferUntilHeroLeaves && !heroCleared) return null;

  const spanish = pathname === '/es' || pathname.startsWith('/es/');
  const scheduleCallOnly =
    pathname === '/services/local-seo' ||
    pathname === '/services/ai-chat' ||
    pathname === '/services/ai-search-optimization' ||
    pathname === '/resources/ai-receptionist-cost' ||
    pathname === '/resources/ai-search-visibility-local-business';
  const citation = pathname === '/services/local-citation-campaign';
  const slideIn = deferUntilHeroLeaves && !reduceMotion;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 lg:hidden ${
        slideIn
          ? `transition-transform duration-300 ease-out ${slidIn ? 'translate-y-0' : 'translate-y-full'}`
          : ''
      }`}
      data-sticky-mobile-cta=""
    >
      <Button
        href={
          citation
            ? checkoutUrlFor(localCitationCampaign)
            : scheduleCallOnly
              ? '/book-a-call'
              : standardPrimaryCta.href
        }
        className={`w-full ${deferUntilHeroLeaves ? 'min-h-[44px]' : ''}`}
      >
        {citation
          ? 'Start my citation campaign'
          : scheduleCallOnly
            ? 'Schedule a call'
            : spanish
              ? 'Comenzar ahora'
              : standardPrimaryCta.label}
      </Button>
    </div>
  );
}
