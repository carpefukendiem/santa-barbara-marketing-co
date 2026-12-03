import {
  ClipboardList,
  LayoutTemplate,
  MapPin,
  Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { IconCircle } from '@/components/ui/IconCircle';

const FEATURE_ICONS = {
  'A site with a page for every job.': LayoutTemplate,
  'A quote form that feeds our system.': ClipboardList,
  'Our system for tracking the flow of business.': Workflow,
  'Local SEO built around Santa Barbara searches.': MapPin,
} as const satisfies Record<string, LucideIcon>;

function iconFor(lead: string): LucideIcon {
  if (Object.prototype.hasOwnProperty.call(FEATURE_ICONS, lead)) {
    return FEATURE_ICONS[lead as keyof typeof FEATURE_ICONS];
  }
  throw new Error(`No icon for feature: ${lead}`);
}

export function FeatureCards({
  items,
}: {
  items: ReadonlyArray<{ lead: string; body: string }>;
}) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">
      {items.map((item) => {
        const Icon = iconFor(item.lead);
        return (
          <li key={item.lead} className="border border-rule bg-cream-2 p-6">
            <IconCircle icon={Icon} />
            <h3 className="mt-4 font-display text-[1.65rem] leading-[1.2] text-ink">
              {item.lead}
            </h3>
            <p className="mt-3 text-body-sm leading-[1.6] text-ink">{item.body}</p>
          </li>
        );
      })}
    </ul>
  );
}
