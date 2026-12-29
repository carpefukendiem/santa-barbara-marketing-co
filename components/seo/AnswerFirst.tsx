type AnswerFirstProps = {
  /** 40 to 60 word direct answer shown near the top of the page. */
  answer: string;
  /** Optional quick facts shown under the answer. */
  facts?: Array<{ label: string; value: string }>;
  className?: string;
  /** Accessible name for the summary region. */
  label?: string;
  /** Keep labels and values at 14px or larger. */
  comfortable?: boolean;
  /** Body-size fact values, 17px. */
  largeFacts?: boolean;
};

/**
 * Answer-first summary for AI search and scanners.
 * Place after the hero (or as the opening of the main content) on money pages.
 */
export function AnswerFirst({
  answer,
  facts,
  className,
  label = 'Summary',
  comfortable = false,
  largeFacts = false,
}: AnswerFirstProps) {
  return (
    <section
      aria-label={label}
      className={
        className ??
        'border-b border-rule bg-cream px-6 py-8 lg:px-14'
      }
    >
      <div className="mx-auto max-w-[1440px]">
        <p
          className={
            comfortable
              ? 'max-w-3xl text-lg leading-relaxed text-ink'
              : 'max-w-3xl text-base leading-relaxed text-ink md:text-lg'
          }
        >
          {answer}
        </p>
        {facts && facts.length > 0 ? (
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt
                  className={
                    comfortable
                      ? 'font-mono text-sm tracking-[0.12em] text-stone uppercase'
                      : 'font-mono text-[13px] tracking-[0.12em] text-stone uppercase'
                  }
                >
                  {fact.label}
                </dt>
                <dd
                  className={
                    largeFacts
                      ? 'mt-1 text-[17px] leading-normal text-ink'
                      : comfortable
                        ? 'mt-1 text-base leading-normal text-ink'
                        : 'mt-1 text-sm leading-normal text-ink'
                  }
                >
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}
