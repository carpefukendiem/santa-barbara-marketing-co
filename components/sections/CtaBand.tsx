import { Button } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { SealWatermark } from '@/components/ui/SealWatermark';
import { standardPrimaryCta } from '@/data/navigation';

export function CtaBand({
  heading = "Let's Grow Your Business.",
  subline = 'Strategy. Marketing. Real Results.',
  ctaLabel = standardPrimaryCta.label,
  ctaHref = standardPrimaryCta.href,
}: {
  heading?: string;
  subline?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-tile py-24 lg:py-36">
      <SealWatermark
        size={600}
        className="absolute top-1/2 right-0 aspect-square h-auto w-[min(600px,100%)] max-w-full -translate-y-1/2 opacity-[0.08]"
      />
      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-14">
        <Reveal>
          <Heading as="h2" className="text-7xl !text-cream">
            {heading}
          </Heading>
          <p className="mt-4 max-w-xl text-lg leading-[1.6] text-cream">{subline}</p>
          <div className="mt-8">
            <Button href={ctaHref} className="!bg-cream !text-tile">
              {ctaLabel}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export const CTABand = CtaBand;
