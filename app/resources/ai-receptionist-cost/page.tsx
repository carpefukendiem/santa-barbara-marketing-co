import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { articleSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/utils'

const path = '/resources/ai-receptionist-cost'

export const metadata = buildMetadata({
  title: 'AI Receptionist Cost: Answering Service vs Voice AI',
  description:
    'AI receptionist cost, AI answering service cost, and virtual receptionist pricing compared: SBMC Voice AI versus answering services and front-desk staffing.',
  path,
  image: heroes.guideAiReceptionistCost.src,
  imageWidth: heroes.guideAiReceptionistCost.width,
  imageHeight: heroes.guideAiReceptionistCost.height,
})

const faqs = [
  {
    question: 'How much does an AI receptionist cost?',
    answer:
      'Santa Barbara Marketing Co scopes Voice AI and the CRM handoff on a call, based on call volume, hours, and handoff rules. Other vendors set their own rates.',
  },
  {
    question: 'How does that compare with a traditional answering service?',
    answer:
      'Answering services usually charge a monthly plan plus per-minute or per-call fees. Overnight coverage often costs more. Compare the invoice, not the slogan.',
  },
  {
    question: 'Is Voice AI cheaper than a front-desk hire?',
    answer:
      'A staffed front desk is a wage, taxes, coverage gaps, and training. Voice AI is not a person. It is cheaper when the job is intake and after-hours answering. It is the wrong buy when the caller needs judgment.',
  },
  {
    question: 'Where is the comparison of AI and human answering?',
    answer:
      'The side-by-side of coverage, transcripts, and booking is on /resources/ai-receptionist-vs-answering-service. Website chat is a separate add-on on /services/ai-chat.',
  },
  {
    question: 'How do we start?',
    answer:
      'Schedule a call. Bring your hours, missed-call pattern, and who owns the callback. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function AiReceptionistCostPage() {
  return (
    <MoneyPage
      path={path}
      title="AI Receptionist Cost: Answering Service vs Voice AI"
      description="Transparent AI receptionist and virtual receptionist pricing."
      h1="AI receptionist cost compared with the alternatives"
      accent="cost"
      lede="The useful pricing question is not the monthly sticker. It is what you pay to answer the call, send the summary, and get the lead into a system someone watches."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'AI receptionist cost' },
      ]}
      image={heroes.guideAiReceptionistCost}
      answer="AI receptionist cost at Santa Barbara Marketing Co depends on scope, and we confirm it on a call before any work starts. Traditional answering services usually bill a monthly plan plus usage. A front-desk hire is a wage plus coverage gaps. Choose the option that matches after-hours volume and how much judgment the call needs."
      facts={[
        { label: 'Voice AI', value: 'Scoped on a call' },
        { label: 'Chat AI', value: 'Separate add-on' },
        { label: 'Compare', value: 'Answering service and desk' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="AI receptionist cost"
      serviceType="AI answering service cost and virtual receptionist pricing"
      faqs={faqs}
      primaryCta={{ href: '/book-a-call', label: 'Schedule a call' }}
      secondaryCta={null}
      ctaSubline="Schedule a call and we will scope Voice AI against your call volume."
      ctaLabel="Schedule a call"
      extraSchema={[
        articleSchema({
          headline: 'AI receptionist cost',
          description:
            'Transparent pricing for Voice AI versus answering services and front-desk staffing.',
          url: absoluteUrl(path),
          datePublished: '2026-12-23',
          dateModified: '2026-12-23',
          image: absoluteUrl(heroes.guideAiReceptionistCost.src),
        }),
      ]}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Price the job, not the product name</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Virtual receptionist pricing is easy to hide behind setup fees and
            per-minute math. This guide compares how SBMC scopes Voice AI with
            the two alternatives owners actually consider. The coverage
            comparison lives on{' '}
            <Link
              href="/resources/ai-receptionist-vs-answering-service"
              className="text-ocean underline underline-offset-4"
            >
              AI receptionist vs answering service
            </Link>
            .
          </p>
          <div className="mt-10">
            <ComparisonTable
              caption="AI receptionist cost versus the usual alternatives"
              columns={['Option', 'Typical cost shape', 'Best when']}
              rows={[
                [
                  'SBMC Voice AI and CRM',
                  'Scoped on a call',
                  'Intake, after-hours answering, and a transcript',
                ],
                [
                  'Traditional answering service',
                  'Monthly plan plus per-minute or per-call fees',
                  'Callers need a human script and live operators',
                ],
                [
                  'Front-desk staffing',
                  'Wage, taxes, training, and coverage gaps',
                  'The desk also greets, schedules, and handles exceptions',
                ],
              ]}
            />
          </div>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">What SBMC Voice AI includes</Heading>
          <ScopeCards
            items={[
              {
                title: 'Voice AI answering',
                body: 'The model answers, collects intake, and sends a call summary and transcript so the owner can call back with the job written down.',
              },
              {
                title: 'CRM handoff',
                body: 'The lead belongs in the full CRM, not only on a phone lock screen. Follow-up still needs a person.',
              },
              {
                title: 'Website chat is separate',
                body: 'If the leak is the site, Chat AI is a separate add-on on /services/ai-chat.',
              },
              {
                title: 'When not to buy it',
                body: 'A caller who needs empathy, a complex quote, or a judgment call should reach a person. We will say that on the call.',
              },
            ]}
          />
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-stone">
            The commercial Voice AI page is{' '}
            <Link
              href="/services/ai-receptionist"
              className="text-ocean underline underline-offset-4"
            >
              AI receptionist
            </Link>
            . This guide stays the pricing page.
          </p>
          <RelatedLinks
            links={[
              {
                href: '/resources/ai-receptionist-vs-answering-service',
                label: 'AI receptionist vs answering service',
              },
              { href: '/services/ai-chat', label: 'Website chat' },
              { href: '/services/ai-receptionist', label: 'AI receptionist' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
