import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { CtaBand } from '@/components/sections/CtaBand';
import { WorkGrid } from '@/components/work/WorkGrid';
import { WorkScopeGrid } from '@/components/work/WorkScopeGrid';
import { JsonLd } from '@/components/seo/JsonLd';
import { caseStudies, hasCaseStudies, shotsFor } from '@/data/caseStudies';
import { primaryCta } from '@/data/navigation';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Our Work | SBMC',
  description:
    'Websites, local SEO, and a full CRM for Santa Barbara, Goleta, Montecito, and Santa Ynez Valley businesses. Screenshots from the live sites. Numbers only when verified.',
  path: '/work',
  absoluteTitle: true,
});

export default function WorkPage() {
  const shots = Object.fromEntries(
    caseStudies.map((study) => [study.slug, shotsFor(study.slug) ?? {}]),
  );

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
        ])}
      />
      <Section
        bg="cream"
        padded={false}
        lightFirst
        className="hero-overlay hero-pad hero-pad-work pb-16"
      >
        <Reveal>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Work' },
            ]}
            className="pt-4"
          />
          <Eyebrow className="mt-8">Our work</Eyebrow>
          <Heading as="h1" className="mt-4" accent="the work.">
            Real businesses. Real sites. The work, on the page.
          </Heading>
          <p className="mt-6 max-w-2xl text-lg text-stone">
            Websites and local search for businesses in Santa Barbara County.
            Each card is a client. The picture is their live site. A number
            shows up only when we already have it on file.
          </p>
          <div className="mt-8">
            <Button href={primaryCta.href}>{primaryCta.label}</Button>
          </div>
        </Reveal>
      </Section>

      <Section bg="cream" className="!pt-0">
        <Reveal>
          <Eyebrow>On every project</Eyebrow>
          <Heading as="h2" className="mt-4">
            What we did
          </Heading>
          <p className="mt-4 max-w-2xl text-stone">
            The same build, start to finish, for every client on this page.
          </p>
          <div className="mt-8">
            <WorkScopeGrid />
          </div>
        </Reveal>
      </Section>

      <Section bg="cream" className="!pt-0">
        {hasCaseStudies ? <WorkGrid studies={caseStudies} shots={shots} /> : null}
      </Section>

      <CtaBand
        heading="See how we would measure yours."
        subline="A 20-minute call ends with a written 90-day list, not a pitch deck."
      />
    </>
  );
}
