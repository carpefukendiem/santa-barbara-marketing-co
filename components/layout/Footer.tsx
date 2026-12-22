'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Wordmark } from '@/components/brand/Wordmark';
import { NapBlock } from '@/components/layout/NapBlock';
import { Button } from '@/components/ui/Button';
import { site, siteSocialLinks } from '@/data/site';
import {
  checkoutCta,
  footerColumns,
  legalLinks,
  type FooterLink,
} from '@/data/navigation';

export function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();
  const socials = siteSocialLinks();
  const isMinimal = pathname === '/book-a-call';

  if (isMinimal) {
    return (
      <footer className="bg-navy text-cream">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-cream/80">
            © {year} Santa Barbara Marketing Co
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-cream/80">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-navy pb-28 text-cream lg:pb-0">
      <div className="mx-auto max-w-[1440px] px-6 py-14 lg:px-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(17rem,24rem)_minmax(0,1fr)] lg:gap-16">
          <div>
            <Link href="/" className="inline-block max-w-[240px]">
              <Wordmark inverted className="!h-16 !max-w-[240px]" />
            </Link>
            <p className="mt-5 max-w-xs text-lg leading-snug text-cream">
              {site.tagline}
            </p>
            <NapBlock tone="footer" showStreet />
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap">
              <Button href={checkoutCta.href} className="!text-base">
                Get started
              </Button>
              <Button
                href="/book-a-call"
                variant="ghost"
                tone="dark"
                className="!rounded-full !border !border-cream/45 !px-7 !py-3.5 !text-base hover:!bg-cream/10 [&>.btn-arrow]:!hidden"
              >
                Schedule a call
              </Button>
            </div>
            {socials.length > 0 ? (
              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
                {socials.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-cream/80 underline-offset-4 hover:text-cream hover:underline"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <nav aria-label="Footer" className="min-w-0">
            <div className="hidden lg:grid lg:grid-cols-4 lg:gap-8">
              {footerColumns.map((column) => (
                <FooterColumn
                  key={column.title}
                  title={column.title}
                  links={column.links}
                />
              ))}
            </div>
            <div className="divide-y divide-cream/15 border-y border-cream/15 lg:hidden">
              {footerColumns.map((column) => (
                <details key={column.title} className="group">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between py-3 text-base font-medium text-cream [&::-webkit-details-marker]:hidden">
                    {column.title}
                    <span
                      aria-hidden="true"
                      className="text-xl font-light text-cream/50 group-open:hidden"
                    >
                      +
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden text-xl font-light text-cream/50 group-open:inline"
                    >
                      −
                    </span>
                  </summary>
                  <FooterLinkList links={column.links} className="pb-4" />
                </details>
              ))}
            </div>
          </nav>
        </div>
      </div>
      <div className="border-t border-cream/20">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-6 text-sm text-cream/75 sm:flex-row sm:items-center sm:justify-between lg:px-14">
          <p>© {year} Santa Barbara Marketing Co · Santa Barbara, California</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <div>
      <h2 className="text-sm font-medium tracking-[0.14em] text-cream/70 uppercase">
        {title}
      </h2>
      <FooterLinkList links={links} className="mt-4" />
    </div>
  );
}

function FooterLinkList({
  links,
  className,
}: {
  links: FooterLink[];
  className?: string;
}) {
  return (
    <ul className={className}>
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className={
              link.hub
                ? 'inline-flex py-1.5 text-base font-medium text-cream underline-offset-4 hover:underline'
                : 'inline-flex py-1.5 text-base text-cream/85 hover:text-cream'
            }
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
