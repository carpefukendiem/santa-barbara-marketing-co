import { Prose } from '@/components/ui/Prose';
import { Section } from '@/components/ui/Section';
import { PageHero } from '@/components/ui/PageHero';
import { LegalCallout } from '@/components/legal/LegalCallout';
import { JsonLd } from '@/components/seo/JsonLd';
import { site } from '@/data/site';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Accessibility Statement for the SBMC Website Pages',
  description:
    'Santa Barbara Marketing Co aims for WCAG 2.1 AA. Learn how to report an accessibility issue on sbmc.io and read our commitment to usable, accessible pages.',
  path: '/accessibility',
});

export default function AccessibilityPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Accessibility', path: '/accessibility' },
        ])}
      />
      <PageHero
        variant="simple"
        title="Accessibility Statement for the SBMC Website Pages"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Accessibility' },
        ]}
      />
      <Section bg="white">
        <div className="mx-auto max-w-prose">
          <LegalCallout />
          <Prose className="mt-10">
            <p>
              {site.name} is committed to making this website usable by people
              with disabilities. The target standard is Web Content
              Accessibility Guidelines (WCAG) 2.1 Level AA. That means readable
              type, sufficient color contrast, keyboard access to navigation
              and forms, visible focus, captions or text alternatives for
              meaningful images, and forms that announce errors.
            </p>
            <h2>What we build for</h2>
            <p>
              Primary navigation can be operated with a keyboard. Menus expose
              expanded and collapsed state. Skip-to-content is available at the
              top of each page. Buttons and links have accessible names. Form
              fields have labels, and errors are tied to the field they
              describe. Decorative palm overlays and brand textures are hidden
              from assistive technology. This is an ongoing practice, not a
              badge we print on the homepage.
            </p>
            <h2>How to report an issue</h2>
            <p>
              If you have trouble using a page, email {site.email} with the
              subject line “Accessibility.” Please include the URL, the browser
              and device you were using, and what you were trying to do. We
              will reply and work to fix the barrier. We cannot promise a
              specific turnaround on every third-party widget (maps, analytics
              consent, or future booking tools), but we will not ignore a
              report about our own pages.
            </p>
            <p>
              If you need a 20-minute call or another document in an alternate
              format, say so in the same email. We serve Santa Barbara County
              businesses and want the site to work for the owners, staff, and
              customers who use it.
            </p>
            <p>
              For California business context on WCAG 2.1 AA, overlays, and
              semantic builds, read the educational guide on{' '}
              <a href="/resources/ada-website-accessibility-california">
                ADA website compliance California
              </a>
              . That guide is not legal advice.
            </p>
          </Prose>
        </div>
      </Section>
    </>
  );
}
