import Link from 'next/link';
import { isExternalCheckoutUrl } from '@/data/a-la-carte-services';
import { cn } from '@/lib/utils';

type CheckoutCtaProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function CheckoutCta({ href, children, className }: CheckoutCtaProps) {
  const classes = cn(className);
  if (isExternalCheckoutUrl(href)) {
    return (
      <a
        className={classes}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }
  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  );
}
