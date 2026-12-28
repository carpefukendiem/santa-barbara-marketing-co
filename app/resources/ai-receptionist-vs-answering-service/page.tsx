import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { ADDONS } from '@/lib/addons'
import { articleSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/utils'

const path = '/resources/ai-receptionist-vs-answering-service'

export const metadata = buildMetadata({
  title: 'AI Receptionist vs Answering Service',
  description:
    'AI receptionist vs answering service: response time, cost, after-hours coverage, call summaries, transcripts, and booking. Feeds the $99/mo Voice AI system.',
  path,
  image: heroes.guideAiReceptionistVsAnswering.src,
  imageWidth: heroes.guideAiReceptionistVsAnswering.width,
  imageHeight: heroes.guideAiReceptionistVsAnswering.height,
})

const faqs = [
  {
    question: 'What is the difference between an AI receptionist and an answering service?',
    answer:
      'An answering service uses people on a shared script. An AI receptionist uses Voice AI to answer, collect intake, and send a summary. Neither replaces a trained person for every call. The right choice depends on hours, urgency, and how the lead has to land.',
  },
  {
    question: 'What does Santa Barbara Marketing Co charge for Voice AI?',
    answer: `Voice AI and the CRM handoff are $${ADDONS.voice_ai.monthlyAmount}/mo. The commercial page is /services/ai-receptionist. Chat AI for the website is a separate $${ADDONS.chat_ai.monthlyAmount}/mo add-on.`,
  },
  {
    question: 'Does Voice AI send a transcript?',
    answer:
      'Yes. The useful part is an instant call summary and transcript alert so the owner can call back with the job already written down.',
  },
  {
    question: 'When is a human answering service the better buy?',
    answer:
      'When callers need empathy, complex scheduling, or a person who can make a judgment the script should not make. We will say that on the call.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring your hours, the missed-call pattern, and who owns the callback. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function AiReceptionistVsAnsweringPage() {
  return (
    <MoneyPage
      path={path}
      title="AI Receptionist vs Answering Service"
      description="Honest comparison of AI receptionist and answering service coverage."
      h1="AI receptionist vs answering service"
      accent="vs"
      lede="The phone still rings when you are on a roof. The question is who answers, how fast the owner hears about it, and whether the lead becomes a booking."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'AI receptionist vs answering service' },
      ]}
      image={heroes.guideAiReceptionistVsAnswering}
      answer={`An AI receptionist answers with Voice AI, collects intake, and sends a call summary and transcript. An answering service uses human operators on a shared script. Santa Barbara Marketing Co Voice AI and CRM is $${ADDONS.voice_ai.monthlyAmount}/mo. Choose the tool that matches after-hours coverage, booking, and how much judgment the call needs.`}
      facts={[
        { label: 'Voice AI', value: `$${ADDONS.voice_ai.monthlyAmount}/mo` },
        { label: 'Alert', value: 'Summary and transcript' },
        { label: 'Chat AI', value: `$${ADDONS.chat_ai.monthlyAmount}/mo` },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="AI receptionist versus answering service"
      serviceType="AI receptionist comparison"
      faqs={faqs}
      extraSchema={[
        articleSchema({
          headline: 'AI receptionist vs answering service',
          description:
            'Honest comparison of AI receptionist and answering service coverage.',
          url: absoluteUrl(path),
          datePublished: '2026-12-23',
          dateModified: '2026-12-23',
          image: absoluteUrl(heroes.guideAiReceptionistVsAnswering.src),
        }),
      ]}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Compare the job, not the slogan</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Both products exist because owners miss calls. The useful
            comparison is response time, cost, after-hours coverage, whether
            you get a transcript, and whether the call can become a booking.
          </p>
          <div className="mt-10">
            <ComparisonTable
              caption="AI receptionist vs answering service"
              columns={['Factor', 'AI receptionist / Voice AI', 'Answering service']}
              rows={[
                [
                  'Response time',
                  'Answers on the ring when the line is free to the model',
                  'Depends on queue length and staffing',
                ],
                [
                  'Cost',
                  `SBMC Voice AI is $${ADDONS.voice_ai.monthlyAmount}/mo`,
                  'Usually a monthly plan plus per-minute or per-call fees',
                ],
                [
                  'After-hours coverage',
                  'Can run nights and weekends on the hours you set',
                  'Often available, at a higher overnight rate',
                ],
                [
                  'Call summary and transcript',
                  'Instant summary and transcript alerts to the owner',
                  'Often a short message slip, sometimes delayed',
                ],
                [
                  'Booking',
                  'Can collect the window and create a CRM task',
                  'Can book if the operators have your calendar rules',
                ],
              ]}
            />
          </div>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Where Voice AI fits, and where it does not</Heading>
          <ScopeCards
            items={[
              {
                title: 'Good fit',
                body: 'Intake: name, callback, address, urgency, and a task in the full CRM. After-hours coverage when staff cannot pick up.',
              },
              {
                title: 'Poor fit',
                body: 'A caller who needs a person to make a judgment, quote a complex job, or handle a complaint. Escalate those.',
              },
              {
                title: 'Website chat is a different gap',
                body: 'If the leak is the site, not the phone, Chat AI is $29/mo on /services/ai-chat.',
              },
              {
                title: 'Missed-call text-back still matters',
                body: 'If you only need a text when a call is missed, that cheaper workflow may be enough. See /services/missed-call-text-back.',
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
            . This guide stays the comparison.
          </p>
          <RelatedLinks
            links={[
              { href: '/services/ai-receptionist', label: 'AI receptionist' },
              {
                href: '/services/ai-receptionist-vs-answering',
                label: 'AI receptionist vs answering',
              },
              { href: '/services/ai-chat', label: 'Website chat' },
              {
                href: '/services/missed-call-text-back',
                label: 'Missed call text-back',
              },
              { href: '/get-started', label: 'Get started' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
