import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { ContactForm } from '@/components/forms/ContactForm';
import { NapBlock } from '@/components/layout/NapBlock';
import { JsonLd } from '@/components/seo/JsonLd';
import { primaryCta } from '@/data/navigation';
import { breadcrumbSchema, webPageSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

const title = 'Contact Santa Barbara Marketing Co, Local SEO and Ads';
const description =
  'Contact Santa Barbara Marketing Co for Local SEO, websites, and Google Ads in the 805. Email us or request a 20-minute call. No spam and no drip.';

export const metadata = buildMetadata({
  title,
  description,
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: '/contact',
            name: title,
            description,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <PageHero
        variant="simple"
        eyebrow="Contact"
        title="Tell us about the business"
        subhead="A person reads this. You will get a next step, not a drip sequence."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
      />
      <Section bg="white">
        <Reveal>
          <div className="grid gap-14 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-lg text-ink">
                If you want the written 90-day plan, use the{' '}
                <Link href={primaryCta.href} className="font-medium text-ocean underline underline-offset-4">
                  20-Minute Call
                </Link>{' '}
                form instead.
              </p>
              <ul className="mt-8 space-y-6">
                <li>
                  <p className="text-eyebrow text-ocean">Reach us</p>
                  <NapBlock tone="contact" />
                </li>
                <li>
                  <p className="text-eyebrow text-ocean">Where we work</p>
                  <p className="mt-1 text-lg text-ink">
                    Service-area business covering all of Santa Barbara County,
                    including Santa Barbara, Goleta, Montecito, Carpinteria,
                    Santa Maria, Lompoc, and the Santa Ynez Valley.
                  </p>
                </li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </Reveal>
      </Section>
    </>
  );
}
