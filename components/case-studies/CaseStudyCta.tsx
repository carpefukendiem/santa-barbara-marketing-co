import { Button } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';

export function CaseStudyCta({
  heading,
  body,
  primary,
  secondary,
  planLine,
  disclaimer,
}: {
  heading: string;
  body: string;
  primary: { label: string; href: string; dataCta: string };
  secondary: { label: string; href: string; dataCta: string };
  planLine: string;
  disclaimer: string;
}) {
  return (
    <section
      aria-labelledby="freds-cta-heading"
      className="case-study-panel border border-rule bg-cream-2 px-6 py-10 sm:px-8"
    >
      <Heading as="h2" size="lg" className="scroll-mt-24">
        <span id="freds-cta-heading">{heading}</span>
      </Heading>
      <p className="mt-4 max-w-2xl text-lg leading-[1.6] text-ink">{body}</p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
        <Button href={primary.href} data-cta={primary.dataCta}>
          {primary.label}
        </Button>
        <Button
          href={secondary.href}
          variant="ghost"
          data-cta={secondary.dataCta}
          className="underline-offset-4 hover:underline"
        >
          {secondary.label}
        </Button>
      </div>
      <p className="mt-6 max-w-2xl text-body-sm text-stone">{planLine}</p>
      <p className="mt-4 max-w-2xl text-[13px] leading-[1.5] text-stone">
        {disclaimer}
      </p>
    </section>
  );
}
