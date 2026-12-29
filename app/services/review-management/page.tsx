import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { ClientProof } from '@/components/work/ClientProof'
import { heroes } from '@/data/images'
import { buildMetadata } from '@/lib/seo'

const path = '/services/review-management'

export const metadata = buildMetadata({
  title: 'Review Management in Santa Barbara County',
  description:
    'Reputation management and Google review management for Santa Barbara County. Policy-safe review requests and owner replies. Get started with SBMC today.',
  path,
  image: heroes.reviewManagement.src,
  imageWidth: heroes.reviewManagement.width,
  imageHeight: heroes.reviewManagement.height,
})

const faqs = [
  {
    question: 'What is reputation management for a local business?',
    answer:
      'Reputation management here is Google review management: honest asks after completed jobs, replies in your voice, and a public record that stays current. It is not fake stars, gated funnels, or incentives that buy a rating.',
  },
  {
    question: 'Will you write Google reviews for us?',
    answer:
      'No. That violates Google rules and it is dishonest to neighbors who read the listing. We help you ask real customers after real work, and we help you reply.',
  },
  {
    question: 'Can we send unhappy customers to a private form first?',
    answer:
      'No. Gating reviews that way breaks Google policies. Everyone who is invited should get the same public path. If you are afraid of public feedback, fix the service issues that create it.',
  },
  {
    question: 'Are gift cards or discounts for reviews allowed?',
    answer:
      'Incentivized reviews are not allowed under Google policies. We will not build a program that buys ratings.',
  },
  {
    question: 'Is review management the same as Local SEO?',
    answer:
      'No. This service is the ask, the reply, the monitoring, and the policy-safe process. Local SEO also covers Map Pack geography, on-site pages, and a longer measurement cycle.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring the Google Business Profile and how a job actually ends. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function ReviewManagementPage() {
  return (
    <MoneyPage
      path={path}
      title="Review Management in Santa Barbara County"
      description="Reputation management and Google review management for Santa Barbara County businesses."
      h1="Review management for Santa Barbara County businesses"
      accent="management"
      lede="Reviews are how a stranger on the South Coast decides you are safe to call. Recency and specificity matter more than a frozen five-star average from another decade."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: 'Review Management' },
      ]}
      image={heroes.reviewManagement}
      answer="Reputation management at Santa Barbara Marketing Co is Google review management for Santa Barbara County businesses: policy-safe requests after real jobs, replies in your voice, and monitoring a person actually watches. The Local Lead Plan is $297/mo or $2,970/yr and includes review requests when that plan fits. Get started or schedule a call."
      facts={[
        { label: 'Also called', value: 'Reputation management' },
        { label: 'Rules', value: 'No fake or gated reviews' },
        { label: 'Plan', value: '$297/mo or $2,970/yr' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Review management"
      serviceType="Reputation management and Google review management"
      faqs={faqs}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Reputation management and Google review management</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            South Coast searchers still open the Map Pack and scroll the stars
            before they dial. A listing with old one-liners loses to a quieter
            listing with recent notes that mention the job. Reputation
            management is a weekly operating habit: ask after completed work,
            reply in your voice, escalate real problems to the owner, and keep
            the public record honest. Google review management is that habit
            aimed at the listing Maps actually shows.
          </p>
          <ScopeCards
            items={[
              {
                title: 'Policy-safe request flow',
                body: 'A simple ask timed after completed work, by SMS, email, or a card staff can hand over, with a direct path to the Google Business Profile. No filtering unhappy customers to a private form.',
              },
              {
                title: 'Reply voice',
                body: 'Short replies for new five-stars, mixed notes, and hard complaints. You approve anything sensitive. We will not invent awards or results inside a reply.',
              },
              {
                title: 'Profile alignment',
                body: 'The request link, listing name, and categories have to match the business customers find. Duplicate listings that split reviews get flagged.',
              },
              {
                title: 'Staff cadence you can keep',
                body: 'Who asks, when they ask, and what happens if the customer says no. Empty automation with nobody watching is worse than a quieter manual habit.',
              },
            ]}
          />
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Proof from live client sites</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            We show shipped work, not invented review counts. Fred&apos;s
            Upholstery is a Santa Barbara client site with local SEO in the
            published scope. See the{' '}
            <Link
              href="/work/freds-upholstery"
              className="text-ocean underline underline-offset-4"
            >
              Fred&apos;s Upholstery project
            </Link>
            .
          </p>
          <div className="mt-10">
            <ClientProof slugs={['freds-upholstery']} />
          </div>
        </Reveal>
      </Section>

      <Section bg="white">
        <Reveal>
          <Heading as="h2">Honest review work versus shortcuts</Heading>
          <div className="mt-10">
            <ComparisonTable
              caption="Reputation management we will run"
              columns={['Practice', 'What we do', 'What we will not do']}
              rows={[
                [
                  'Asking',
                  'Same public path for every invited customer',
                  'Gate unhappy people to a private form',
                ],
                [
                  'Volume',
                  'A rhythm tied to completed jobs',
                  'Buy reviews, trade gift cards, or write the review',
                ],
                [
                  'Reporting',
                  'Recency and themes in the language customers use',
                  'A guaranteed star average or a target count',
                ],
              ]}
            />
          </div>
          <Heading as="h2" className="mt-12">
            Review management pricing
          </Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            The Local Lead Plan is $297/mo or $2,970/yr and already includes
            review requests for businesses that fit it. Standalone reputation
            management is quoted when you need this work outside the plan.
            There is no setup fee on the plan. Cancel anytime with 30-day
            written notice. Get started or schedule a call.
          </p>
          <RelatedLinks
            links={[
              { href: '/services/google-business-profile', label: 'Google Business Profile' },
              { href: '/services/local-seo', label: 'Local SEO' },
              { href: '/goleta-seo', label: 'Goleta SEO company' },
              { href: '/resources/how-to-get-more-google-reviews', label: 'How to get more Google reviews' },
              { href: '/get-started', label: 'Get started' },
              { href: '/book-a-call', label: 'Schedule a call' },
            ]}
          />
        </Reveal>
      </Section>
    </MoneyPage>
  )
}
