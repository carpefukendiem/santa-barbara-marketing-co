import Link from 'next/link'
import {
  AiChatBodyPhoto,
  AiChatHero,
  aiChatBodyPhotos,
} from '@/components/ai-chat/AiChatPhotos'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/services/ai-chat'

export const metadata = buildMetadata({
  title: 'Website Chat for Small Business: AI Chat That Texts',
  description:
    'AI chat for website visitors from Santa Barbara Marketing Co. White-glove setup and instant SMS lead alerts to the owner. See Mission Sanitation in action.',
  path,
  image: heroes.aiChat.src,
  imageWidth: heroes.aiChat.width,
  imageHeight: heroes.aiChat.height,
})

const faqs = [
  {
    question: 'What is website chat for a small business?',
    answer:
      'It is a chat window on the site that answers common questions and captures the lead when the owner cannot sit on the inbox. At Santa Barbara Marketing Co this is Chat AI, a white-glove add-on, with instant SMS lead routing to the owner.',
  },
  {
    question: 'How is AI chat for a website different from a contact form?',
    answer:
      'A form waits. Chat answers the hours, the service area, and the next step while the visitor is still on the page, then texts the owner the moment a real inquiry lands.',
  },
  {
    question: 'Do you have a live example?',
    answer:
      'Yes. Mission Sanitation in Solvang uses website chat that texts the owner when a lead comes in. See /work/mission-sanitation and /industries/portable-restroom-rental.',
  },
  {
    question: 'Is Chat AI the same as Voice AI?',
    answer:
      'No. Chat AI handles website chats. Voice AI answers phone calls. Some shops need one. Some need both. Website chat is the gap this page covers.',
  },
  {
    question: 'How do we start?',
    answer:
      'Schedule a call. Bring the website, the questions customers already ask, and the phone that should receive the SMS. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. Phone (805) 307-7600.',
  },
]

export default function AiChatPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'AI Chat' },
  ]

  return (
    <MoneyPage
      path={path}
      title="Website Chat for Small Business: AI Chat That Texts"
      description="White-glove AI chat for website visitors, with instant SMS lead routing."
      h1="Website chat for small business"
      accent="chat"
      lede="A visitor who cannot reach you on the first try will open the next listing. AI chat for a website answers, qualifies, and texts the owner before that happens."
      breadcrumbs={breadcrumbs}
      image={heroes.aiChat}
      comfortableSummary
      largeFacts
      controlClassName="min-h-[44px] min-w-[44px]"
      hero={
        <AiChatHero
          title="Website chat for small business"
          accent="chat"
          lede="A visitor who cannot reach you on the first try will open the next listing. AI chat for a website answers, qualifies, and texts the owner before that happens."
          breadcrumbs={breadcrumbs}
        />
      }
      answer="Santa Barbara Marketing Co offers website chat for small business as a white-glove Chat AI add-on. The chat answers common questions and sends an instant SMS lead alert to the owner. Mission Sanitation in Solvang is a live example. Voice AI for phone calls is a separate add-on."
      facts={[
        { label: 'Chat AI', value: 'White-glove add-on' },
        { label: 'Lead alert', value: 'Instant SMS to the owner' },
        { label: 'Proof', value: 'Mission Sanitation' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Website chat and Chat AI"
      serviceType="AI chat for website lead capture"
      faqs={faqs}
      primaryCta={{ href: '/book-a-call', label: 'Schedule a call' }}
      secondaryCta={null}
      ctaSubline="Schedule a call and we will scope website chat for your shop."
      ctaLabel="Schedule a call"
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">The chat has to finish as a text, not a transcript</Heading>
          <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-stone sm:text-lg">
            Website chat for a small business fails when the visitor types a
            real job and the message sits until morning. We set the answers,
            the handoff, and the SMS so the owner sees the lead while the
            customer is still deciding. This is done for you. You do not
            configure a bot on a weekend.
          </p>
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="order-2 lg:order-1">
              <ScopeCards
                className="grid gap-5"
                items={[
                  {
                    title: 'Answers that match the business',
                    body: 'Hours, service area, what you sell, and the next step. We write those from how you already answer the phone, not from a generic script.',
                  },
                  {
                    title: 'Instant SMS lead routing',
                    body: 'When a real inquiry lands, the owner gets a text. The lead also belongs in the full CRM so it does not live only on a phone lock screen.',
                  },
                  {
                    title: 'White-glove setup',
                    body: 'We install, train, and watch the first conversations. Chat AI sits on top of the site and follow-up system that already hold the contact.',
                  },
                  {
                    title: 'Honest limits',
                    body: 'Chat does not replace a person for a quote that needs judgment. It captures the job, the callback number, and the urgency, then gets out of the way.',
                  },
                ]}
              />
            </div>
            <AiChatBodyPhoto
              photo={aiChatBodyPhotos.body1}
              frameClassName="order-1 aspect-[4/3] w-full lg:order-2 lg:aspect-[3/2]"
              imageClassName="object-[56%_52%] lg:object-[55%_50%]"
              sizes="(min-width: 1024px) 46vw, 100vw"
            />
          </div>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <AiChatBodyPhoto
            photo={aiChatBodyPhotos.body2}
            frameClassName="aspect-[4/5] w-full lg:aspect-[3/2]"
            imageClassName="object-[50%_58%] lg:object-[50%_55%]"
            sizes="(min-width: 1024px) 90vw, 100vw"
          />
          <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
            <div>
              <Heading as="h2">Mission Sanitation: chat that texts the owner</Heading>
              <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-stone sm:text-lg">
                Mission Sanitation rents portable restrooms in Solvang and the
                Santa Ynez Valley. Chat leads on the site reach the owner by text
                the moment they come in. That is the proof we will stand behind.
                We will not invent a conversion rate. See the{' '}
                <Link
                  href="/work/mission-sanitation"
                  className="inline-flex min-h-[44px] items-center text-[17px] text-ocean underline underline-offset-4 sm:text-lg"
                >
                  Mission Sanitation work page
                </Link>{' '}
                and the{' '}
                <Link
                  href="/industries/portable-restroom-rental"
                  className="inline-flex min-h-[44px] items-center text-[17px] text-ocean underline underline-offset-4 sm:text-lg"
                >
                  portable restroom rental marketing page
                </Link>
                .
              </p>
            </div>
            <AiChatBodyPhoto
              photo={aiChatBodyPhotos.body3}
              frameClassName="aspect-[4/5] w-full lg:aspect-[1600/2363]"
              imageClassName="object-[50%_38%] lg:object-[50%_32%]"
              sizes="(min-width: 1024px) 36vw, 100vw"
            />
          </div>
          <div className="mt-12">
            <ComparisonTable
              comfortable
              caption="Which URL owns which chat search"
              columns={['Search intent', 'Canonical page', 'Keep separate']}
              rows={[
                [
                  'Website chat for small business / AI chat for website',
                  'This page',
                  '/services/ai-receptionist stays phone answering',
                ],
                [
                  'AI receptionist vs answering service',
                  '/resources/ai-receptionist-vs-answering-service',
                  'The comparison guide, not the chat offer',
                ],
                [
                  'Portable restroom rental marketing',
                  '/industries/portable-restroom-rental',
                  'Industry page that links here for chat-to-SMS',
                ],
              ]}
            />
          </div>
          <RelatedLinks
            links={[
              { href: '/services', label: 'All services' },
              { href: '/book-a-call', label: 'Schedule a call' },
              {
                href: '/industries/portable-restroom-rental',
                label: 'Portable restroom rental marketing',
              },
              { href: '/work/mission-sanitation', label: 'Mission Sanitation' },
              { href: '/services/ai-receptionist', label: 'AI receptionist' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
