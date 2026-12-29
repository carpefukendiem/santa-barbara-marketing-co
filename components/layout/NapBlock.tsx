import { site, siteCityLine } from '@/data/site';
import { cn, formatPhone, telHref } from '@/lib/utils';

type NapBlockProps = {
  className?: string;
  /** Visual tone for footer (cream on navy) vs contact (ink on white). */
  tone?: 'footer' | 'contact';
  /** Footer shows the office street. Other surfaces stay city and region only. */
  showStreet?: boolean;
};

/**
 * NAP + email. Hours are omitted.
 * Pass showStreet in the footer. Other surfaces stay city and region,
 * matching the hidden-address listing.
 */
export function NapBlock({
  className,
  tone = 'contact',
  showStreet = false,
}: NapBlockProps) {
  const phone = site.phone;
  const isFooter = tone === 'footer';
  const text = isFooter ? 'text-cream/85' : 'text-ink';
  const link = isFooter
    ? 'text-cream underline-offset-4 hover:text-white hover:underline'
    : 'text-navy hover:text-ocean';
  const nameClass = isFooter
    ? 'font-display text-2xl text-cream'
    : 'text-lg font-medium text-navy';

  return (
    <address
      className={cn(
        'not-italic',
        isFooter ? 'mt-6 space-y-1 text-base leading-relaxed' : 'mt-1 space-y-1 text-lg',
        text,
        className,
      )}
    >
      <p className={cn(nameClass, 'break-words')}>{site.napName}</p>
      {showStreet ? <p className="break-words">{site.officeStreet}</p> : null}
      <p className="break-words">{siteCityLine()}</p>
      {phone ? (
        <p>
          <a
            href={telHref(phone)}
            className={cn(
              'break-words',
              link,
              isFooter
                ? 'tap-link'
                : 'inline-flex min-h-[44px] min-w-[44px] items-center',
            )}
          >
            {formatPhone(phone)}
          </a>
        </p>
      ) : null}
      <p>
        <a
          href={`mailto:${site.email}`}
          className={cn(
            'break-words',
            link,
            isFooter
              ? 'tap-link'
              : 'inline-flex min-h-[44px] min-w-[44px] items-center',
          )}
        >
          {site.email}
        </a>
      </p>
    </address>
  );
}
