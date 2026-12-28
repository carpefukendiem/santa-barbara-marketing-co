import Link from 'next/link';
import { FAQAccordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { DualCta } from '@/components/pages/DualCta';
import { CtaBand } from '@/components/sections/CtaBand';
import { FeaturedAiImplementationBand } from '@/components/sections/FeaturedAiImplementationBand';
import { AnswerFirst } from '@/components/seo/AnswerFirst';
import { IntentNotes } from '@/components/seo/IntentNotes';
import { JsonLd } from '@/components/seo/JsonLd';
import { faqsByCategory } from '@/data/faqs';
import { NumberedList } from '@/components/ui/NumberedList';
import { ALaCarteCardThumb } from '@/components/a-la-carte/ALaCarteCardThumb';
import { AddToBundleButton } from '@/components/a-la-carte/AddToBundleButton';
import { aLaCarteServices } from '@/data/a-la-carte-services';
import { printHub, printServices } from '@/data/printServices';
import { pricingPlan } from '@/data/pricing';
import { getService, serviceHref, services, type ServiceNavGroup } from '@/data/services';
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema';

const groupOrder: ServiceNavGroup[] = ['found', 'convert', 'systems'];

const groupCopy: Record<ServiceNavGroup, { title: string; lede: string }> = {
  found: {
    title: 'Get Found',
    lede: 'Search, Maps, and ads so a resident on the Mesa or a visitor on Cabrillo can actually find you.',
  },
  convert: {
    title: 'Convert & Grow',
    lede: 'The site, the offer, and the public presence that turn a tap into a call or a booking.',
  },
  systems: {
    title: 'Systems',
    lede: 'Follow-up, measurement, and a written plan so the channels do not cancel each other out.',
  },
};

const scenarios = [
  {
    title: 'People search. The phone stays quiet.',
    body: 'You have a listing and a website, but the Map Pack still goes to shops closer to the searcher or with a livelier profile. Start with Local SEO so you work the geography your pin can actually win.',
    serviceSlug: 'local-seo',
  },
  {
    title: 'Maps sends them. The page loses them.',
    body: 'Taps from the pier or a hotel room die on a slow homepage with a buried phone number. Start with the website so a few-minute visitor decision can actually complete.',
    serviceSlug: 'web-design',
  },
  {
    title: 'Leads arrive. Nobody catches them.',
    body: 'After-hours voicemail and a two-day callback habit waste traffic you already paid to earn. Start with follow-up, not another channel, until someone answers.',
    serviceSlug: 'marketing-automation',
  },
] as const;

export function ServicesOverview({
  checkoutCanceled = false,
}: {
  checkoutCanceled?: boolean;
}) {
  const faqs = faqsByCategory('working-together');

  return (
    <>
      {checkoutCanceled ? (
        <div className="bg-navy px-6 py-4 text-center text-base text-cream">
          Checkout was canceled. Your bundle is still saved on this device. You
          can reopen it from the bundle bar, or call (805) 307-7600.
        </div>
      ) : null}
      <JsonLd
        data={[
          webPageSchema({
            path: '/services',
            name: 'Digital Marketing Services in Santa Barbara',
            description:
              'Local SEO, websites, Google Ads, and follow-up as one system for Santa Barbara County businesses.',
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
          faqPageSchema(faqs),
        ]}
      />
      <PageHero
        variant="simple"
        eyebrow="Services"
        title="Full-Service Digital Marketing for Santa Barbara Businesses."
        accent="Santa Barbara"
        subhead="Most 805 businesses do not need five vendors and a stack of disconnected retainers. They need to get found, convert the visit, and follow up when the lead actually arrives. We group the work that way on purpose."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services' },
        ]}
      />
      <AnswerFirst
        answer={`Santa Barbara Marketing Co offers Local SEO, websites, Google Ads, Google Business Profile work, and CRM follow-up for Santa Barbara County businesses. The Local Lead Plan is $${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount}/yr.`}
      />
      <IntentNotes path="/services" />
      <Section bg="cream" className="!py-8">
        <p className="text-lg text-ink">
          AI visibility for local business is a service:{' '}
          <Link
            href="/services/ai-search-optimization"
            className="font-medium text-ocean underline underline-offset-4"
          >
            AI search optimization
          </Link>
          . SEO content writing and website copywriting live on{' '}
          <Link
            href="/services/content-marketing"
            className="font-medium text-ocean underline underline-offset-4"
          >
            content marketing
          </Link>
          . Santa Barbara ecommerce builds live on{' '}
          <Link
            href="/santa-barbara-ecommerce-web-design"
            className="font-medium text-ocean underline underline-offset-4"
          >
            Santa Barbara ecommerce web design
          </Link>
          .
        </p>
      </Section>

      <FeaturedAiImplementationBand />

      <Section bg="white">
        <Reveal>
          <p className="max-w-[65ch] text-lg text-stone">
            Get Found is search, Maps, and ads. Convert &amp; Grow is the site
            and the presence that turns a tap into a call. Systems is follow-up,
            measurement, and a plan so those pieces stay one job. You will not
            always buy all eleven. You should know how they connect before you
            buy any of them.
          </p>
          <div className="mt-8">
            <DualCta />
          </div>
          <NumberedList
            className="mt-14"
            items={[
              ...services
                .filter((service) => service.slug !== 'meta-ads')
                .map((service, index) => ({
                index: index + 1,
                name: service.name,
                description: service.cardBlurb,
                href: serviceHref(service.slug),
                group: index === 0 ? 'Digital Marketing' : undefined,
              })),
              {
                index: services.length + 1,
                name: printHub.name,
                description: printHub.subhead,
                href: `/services/${printHub.slug}`,
                group: 'Print & Apparel',
              },
              ...printServices.map((service, index) => ({
                index: services.length + index + 2,
                name: service.name,
                description: service.cardBlurb,
                href: `/services/${service.slug}`,
              })),
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="white">
        <Reveal>
          <Eyebrow>À la carte</Eyebrow>
          <Heading className="mt-4">À La Carte White-Glove Services</Heading>
          <p className="mt-4 max-w-[65ch] text-lg text-stone">
            Book a focused, done-for-you project without starting The Local
            Lead Plan. Our Santa Barbara team handles every step white-glove.
            Each offer has its own page, price, and checkout path. You can also
            add more than one service to a bundle and check them out together.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {aLaCarteServices.map((service) => (
              <li key={service.slug}>
                <Card className="flex h-full flex-col overflow-hidden rounded-2xl !border !border-rule !p-0">
                  <ALaCarteCardThumb service={service} />
                  <div className="flex flex-1 flex-col p-7">
                    <p className="font-mono text-sm uppercase tracking-[0.12em] text-ocean">
                      {service.priceLabel}
                    </p>
                    <h3 className="mt-3 text-h3 text-navy">{service.name}</h3>
                    <p className="mt-3 flex-1 text-stone">{service.cardPromise}</p>
                    <p className="mt-4 text-base text-navy">
                      {service.billingDisclosure}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Button href={service.href}>See {service.shortName}</Button>
                      <AddToBundleButton
                        slug={service.slug}
                        addedLabel="In Bundle ✓"
                      />
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          {groupOrder.map((groupId) => {
            const copy = groupCopy[groupId];
            const groupServices = services.filter(
              (service) =>
                service.navGroup === groupId && service.slug !== 'meta-ads',
            );
            return (
              <section
                key={groupId}
                aria-labelledby={`services-${groupId}`}
                className="mt-16 first:mt-0"
              >
                <h2 id={`services-${groupId}`} className="text-h2 text-navy">
                  {copy.title}
                </h2>
                <p className="mt-3 max-w-[65ch] text-lg text-stone">{copy.lede}</p>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {groupId === 'systems' ? (
                    <>
                      <li>
                        <Button variant="ghost" href="/services/ai-implementation">
                          AI Implementation
                        </Button>
                      </li>
                      <li>
                        <Button variant="ghost" href="/services/ai-workflow-automation">
                          AI Workflow Automation
                        </Button>
                      </li>
                      <li>
                        <Button variant="ghost" href="/services/ai-agents">
                          Custom AI Agents
                        </Button>
                      </li>
                      <li>
                        <Button variant="ghost" href="/services/ai-consulting">
                          AI Consulting
                        </Button>
                      </li>
                      <li>
                        <Button variant="ghost" href="/santa-barbara-ai-automation">
                          Santa Barbara AI Automation
                        </Button>
                      </li>
                      <li>
                        <Button variant="ghost" href="/services/ai-receptionist-home-services">
                          Home services AI receptionist
                        </Button>
                      </li>
                      <li>
                        <Button variant="ghost" href="/services/ai-dental-med-spa">
                          Dental and med spa AI
                        </Button>
                      </li>
                      <li>
                        <Button variant="ghost" href="/services/ai-law-firm-intake">
                          Law firm AI intake
                        </Button>
                      </li>
                      <li>
                        <Button variant="ghost" href="/services/ai-auto-repair-shops">
                          Auto repair shop AI
                        </Button>
                      </li>
                      <li>
                        <Button variant="ghost" href="/ventura-ai-automation">
                          Ventura AI automation
                        </Button>
                      </li>
                      <li>
                        <Button variant="ghost" href="/services/ai-receptionist-vs-answering">
                          AI receptionist vs answering
                        </Button>
                      </li>
                    </>
                  ) : null}
                  {groupServices.map((service) => (
                    <li key={service.slug}>
                      <Button variant="ghost" href={serviceHref(service.slug)}>
                        {service.shortName}
                      </Button>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </Reveal>
      </Section>

      <Section bg="white">
        <Reveal>
          <Eyebrow align="center">One system</Eyebrow>
          <Heading className="mt-4 text-center">
            Not five vendors. One sequence.
          </Heading>
          <p className="mx-auto mt-5 max-w-[58ch] text-center text-lg text-stone">
            Traffic is wasted if the page cannot take the call. A fast page is
            wasted if nobody follows up after 5 p.m. Follow-up is guesswork if
            you cannot tell which search produced the job. We plan those four
            steps as one system, even when you only hire us for one of them.
          </p>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Traffic', note: 'Search, Maps, ads' },
              { label: 'Site', note: 'The page that converts' },
              { label: 'Follow-up', note: 'Call, text, after hours' },
              { label: 'Measurement', note: 'Calls and booked work' },
            ].map((node, index) => (
              <li key={node.label}>
                <Card className="h-full p-6 text-center">
                  <p className="font-display text-sm text-ocean">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-2 text-h3 text-navy">{node.label}</h3>
                  <p className="mt-2 text-sm text-stone">{node.note}</p>
                </Card>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Eyebrow align="center">Where to start</Eyebrow>
          <Heading className="mt-4 text-center">Which do I need?</Heading>
          <p className="mx-auto mt-5 max-w-[58ch] text-center text-lg text-stone">
            Three common 805 situations, and the service we would usually open
            with. A 20-minute call is how we confirm that for your pin and your
            category, instead of selling the whole menu.
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {scenarios.map((scenario) => {
              const recommended = getService(scenario.serviceSlug);
              if (!recommended) return null;
              return (
                <Card key={scenario.title} className="flex h-full flex-col p-7">
                  <h3 className="text-h3 text-navy">{scenario.title}</h3>
                  <p className="mt-3 flex-1 text-stone">{scenario.body}</p>
                  <p className="mt-6 text-eyebrow text-ocean">Start with</p>
                  <div className="mt-3">
                    <Button variant="ghost" href={serviceHref(recommended.slug)}>
                      {recommended.shortName}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </Reveal>
      </Section>

      <Section bg="white">
        <Reveal>
          <Eyebrow>Working together</Eyebrow>
          <Heading className="mt-4">Questions before you pick a service</Heading>
          <FAQAccordion className="mt-10" items={faqs} />
        </Reveal>
      </Section>

      <CtaBand
        heading="Not sure which service comes first?"
        subline="A 20-minute call is a written 90-day priority list, not a pitch deck."
      />
    </>
  );
}
