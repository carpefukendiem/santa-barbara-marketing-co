import {
  Braces,
  Gauge,
  MapPin,
  Monitor,
  Palette,
  ScanSearch,
  Search,
  Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const items: ReadonlyArray<{ label: string; detail: string; icon: LucideIcon }> = [
  { label: 'Keyword research', detail: 'The searches people actually type.', icon: Search },
  { label: 'Competitive analysis', detail: 'Who already shows up, and where.', icon: ScanSearch },
  { label: 'Graphic creation', detail: 'Marks, photos, and page graphics.', icon: Palette },
  { label: 'Website build', detail: 'A site that states the work plainly.', icon: Monitor },
  { label: 'Local SEO', detail: 'Pages, profile, and citations for the city.', icon: MapPin },
  { label: 'Schema markup', detail: 'Structured data for the business and pages.', icon: Braces },
  { label: 'Speed optimization', detail: 'A fast first view on a phone.', icon: Gauge },
  { label: 'Full CRM', detail: 'Leads, follow-up, and the job in one place.', icon: Workflow },
];

export function WorkScopeGrid() {
  return (
    <ul className="grid grid-cols-2 gap-px border border-navy/10 bg-navy/10 sm:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.label} className="flex min-h-40 flex-col bg-cream px-4 py-5 sm:px-5 sm:py-6">
            <span className="inline-flex size-11 items-center justify-center bg-navy text-cream">
              <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-[1.35rem] leading-tight text-ink">{item.label}</p>
            <p className="mt-2 text-sm leading-snug text-stone">{item.detail}</p>
          </li>
        );
      })}
    </ul>
  );
}
