import type { DemoData } from '@/data/demos/types';
import { DemoPreviewChrome } from '@/components/demos/DemoPreviewChrome';
import { DemoViewTracker } from '@/components/demos/DemoViewTracker';
import './external.css';

type ExternalDemoPageProps = {
  demo: DemoData;
};

/**
 * Minimal slug page for demos hosted outside this repo.
 * Embeds externalUrl in an iframe under DemoPreviewChrome so lead capture
 * matches in-repo demos (a bare redirect would drop the chrome).
 */
export function ExternalDemoPage({ demo }: ExternalDemoPageProps) {
  const src = demo.externalUrl;
  if (!src) {
    return null;
  }

  return (
    <div className="sbmc-demo-page sbmc-demo-external">
      <DemoViewTracker slug={demo.slug} />
      <div className="sbmc-demo-external__frame-wrap">
        <iframe
          className="sbmc-demo-external__frame"
          title={`${demo.name} redesign preview`}
          src={src}
          loading="eager"
          referrerPolicy="no-referrer-when-downgrade"
          allow="fullscreen"
        />
      </div>
      <p className="sbmc-demo-external__open">
        <a href={src} target="_blank" rel="noopener noreferrer">
          Open full preview
        </a>
      </p>
      <DemoPreviewChrome
        businessName={demo.name}
        crmName={demo.crmName}
        businessSlug={demo.slug}
        locale={demo.chromeLocale ?? 'en'}
      />
    </div>
  );
}
