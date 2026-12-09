import type { ReactNode } from 'react';
import type { MarketSketchVariant } from '@/data/sketches';

function Frame({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <figure className="bg-navy p-6 sm:p-8">
      <div className="grid gap-4">{children}</div>
      <figcaption className="mt-5 text-base leading-relaxed text-cream">
        {label}
      </figcaption>
    </figure>
  );
}

function Tile({
  title,
  note,
  tone = 'cream',
}: {
  title: string;
  note: string;
  tone?: 'cream' | 'tile' | 'line';
}) {
  const toneClass =
    tone === 'tile'
      ? 'bg-tile text-cream'
      : tone === 'line'
        ? 'border border-cream text-cream'
        : 'bg-cream text-navy';
  return (
    <div className={`p-4 ${toneClass}`}>
      <p className="font-display text-xl leading-tight">{title}</p>
      <p className={`mt-1 text-base leading-snug ${tone === 'cream' ? 'text-ink' : 'text-cream'}`}>
        {note}
      </p>
    </div>
  );
}

function scene(variant: MarketSketchVariant): { label: string; body: ReactNode } {
  switch (variant) {
    case 'valley':
      return {
        label: 'Highway 246 links four different decisions: Buellton, Solvang, Santa Ynez, and Los Olivos.',
        body: (
          <div className="grid gap-3 sm:grid-cols-4">
            <Tile title="Buellton" note="101 exit, practical errands" />
            <Tile title="Solvang" note="Visitors already parked" tone="tile" />
            <Tile title="Santa Ynez" note="Residents, not the sidewalk" tone="line" />
            <Tile title="Los Olivos" note="Tastings and appointments" />
          </div>
        ),
      };
    case 'lompoc':
      return {
        label: 'Lompoc search is Old Town, H Street, and Vandenberg schedules. It is not Solvang with the name swapped.',
        body: (
          <div className="grid gap-3 sm:grid-cols-3">
            <Tile title="Old Town" note="Walk-in and repeat local" />
            <Tile title="H Street" note="Errands from the car" tone="tile" />
            <Tile title="Vandenberg" note="Shift-change demand" tone="line" />
          </div>
        ),
      };
    case 'slo':
      return {
        label: 'Santa Barbara and San Luis Obispo are different counties. Your pin competes in SLO. Ours stays on Yanonali.',
        body: (
          <div className="grid items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
            <Tile title="Santa Barbara" note="Our office, 10 E Yanonali" />
            <div className="flex items-center justify-center bg-navy px-2 text-base text-ochre">
              Highway 101
            </div>
            <Tile title="San Luis Obispo" note="Client pin, separate pack" tone="tile" />
          </div>
        ),
      };
    case 'ads':
      return {
        label: 'Three ways to buy attention. One management pattern: $150 a month plus the budget you pay the platform. No setup fee.',
        body: (
          <div className="grid gap-3 sm:grid-cols-3">
            <Tile title="Google Ads" note="$150/mo + Google budget" />
            <Tile title="Meta ads" note="$150/mo + Meta budget" tone="tile" />
            <Tile title="Retargeting" note="People who already visited" tone="line" />
          </div>
        ),
      };
    case 'website':
      return {
        label: 'The first screen of a small business site: the offer, proof, and a phone number.',
        body: (
          <div className="mx-auto grid max-w-md gap-3 bg-cream p-4 text-navy">
            <p className="bg-navy px-3 py-3 text-center text-base text-cream">What you do, in this city</p>
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2 bg-tile p-4 text-base text-cream">Proof from the real shop</div>
              <div className="bg-ochre p-4 text-base text-navy">Call</div>
            </div>
            <p className="bg-navy px-3 py-3 text-center text-base text-cream">(805) 307-7600</p>
          </div>
        ),
      };
    case 'maps':
      return {
        label: 'Google Maps optimization is the listing: category, reviews, photos, and hours that match the door.',
        body: (
          <div className="grid gap-3 sm:grid-cols-[8rem_1fr] sm:items-center">
            <div className="flex h-28 items-center justify-center bg-tile text-center text-base text-cream">
              Map pin
            </div>
            <div className="grid gap-3">
              <Tile title="Category" note="Matches the job people typed" />
              <Tile title="Reviews" note="Recent, not a frozen score" tone="line" />
              <Tile title="Photos and hours" note="The real shop, the real door" />
            </div>
          </div>
        ),
      };
    case 'hosting':
      return {
        label: 'Hosting, forms, and edits sit on one care plan: the Local Lead Plan at $297 a month.',
        body: (
          <div className="grid gap-3">
            <div className="grid gap-3 sm:grid-cols-3">
              <Tile title="Hosting" note="DNS and SSL stay watched" />
              <Tile title="Forms" note="Still reach the full CRM" tone="tile" />
              <Tile title="Edits" note="Hours and offers stay true" tone="line" />
            </div>
            <p className="bg-tile px-4 py-4 text-center text-lg text-cream">Local Lead Plan · $297/mo</p>
          </div>
        ),
      };
    case 'store':
      return {
        label: 'Santa Barbara ecommerce web design is product, cart, and a checkout that can ship or do local pickup.',
        body: (
          <div className="grid gap-3 sm:grid-cols-3">
            <Tile title="Product" note="Photos and facts you can keep" />
            <Tile title="Cart" note="Tax and shipping before payment" tone="line" />
            <Tile title="Ship or pickup" note="The rule you will actually honor" tone="tile" />
          </div>
        ),
      };
    default: {
      const exhaustive: never = variant;
      return exhaustive;
    }
  }
}

export function MarketSketch({
  variant,
  caption,
}: {
  variant: MarketSketchVariant;
  caption: string;
}) {
  const drawn = scene(variant);
  return <Frame label={caption || drawn.label}>{drawn.body}</Frame>;
}
