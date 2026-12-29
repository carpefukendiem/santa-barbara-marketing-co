import Link from 'next/link'
import { ComparisonTable } from '@/components/pages/ComparisonTable'
import { MoneyPage, RelatedLinks, ScopeCards } from '@/components/pages/MoneyPage'
import { Heading } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { heroes } from '@/data/images'
import { pricingPlan } from '@/data/pricing'
import { articleSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/utils'

const path = '/resources/agency-vs-freelancer-vs-in-house'

export const metadata = buildMetadata({
  title: 'Marketing Agency vs Freelancer vs In-House',
  description:
    'Marketing agency vs freelancer vs in-house marketing: compare cost, turnaround, skill breadth, and continuity when you decide who should do the work.',
  path,
  image: heroes.guideAgencyVsFreelancer.src,
  imageWidth: heroes.guideAgencyVsFreelancer.width,
  imageHeight: heroes.guideAgencyVsFreelancer.height,
})

const faqs = [
  {
    question: 'Should I hire a marketing agency or a freelancer?',
    answer:
      'Hire a freelancer when the job is one skill and you can manage the work. Hire an agency when you need the site, search, ads, and follow-up to stay connected. Continuity matters more than the logo.',
  },
  {
    question: 'When is in-house marketing the better buy?',
    answer:
      'When you have enough daily work for a person, and someone who can manage them. A junior hire with no site, no listing access, and no budget is not a marketing department.',
  },
  {
    question: 'Where does The Local Lead Plan fit?',
    answer: `The Local Lead Plan is $${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount}/yr. It is a white-glove local system: website, local SEO, reviews, missed-call text back, and a full CRM. It is not a full in-house team and not a one-off freelance project.`,
  },
  {
    question: 'Do you claim to be cheaper than every freelancer?',
    answer:
      'No. A specialist can be the right buy for a logo or a photo shoot. Compare the job, the turnaround, and who is still there in month six.',
  },
  {
    question: 'How do we start?',
    answer:
      'Get started or schedule a call. Bring what you already pay for and who currently owns the website and the listing. Office: 10 E Yanonali St Ste 150, Santa Barbara, CA 93101.',
  },
]

export default function AgencyVsFreelancerVsInHousePage() {
  return (
    <MoneyPage
      path={path}
      title="Marketing Agency vs Freelancer vs In-House"
      description="Honest comparison of agency, freelancer, and in-house marketing."
      h1="Marketing agency vs freelancer vs in-house"
      accent="vs"
      lede="The hire is not a personality contest. Compare cost, turnaround, skill breadth, and who is still accountable when the first person gets busy."
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Resources', href: '/resources' },
        { label: 'Agency vs freelancer vs in-house' },
      ]}
      image={heroes.guideAgencyVsFreelancer}
      answer={`Marketing agency vs freelancer vs in-house comes down to cost, turnaround, skill breadth, and continuity. A freelancer fits a narrow project. An in-house hire fits daily volume with a manager. An agency fits connected local work. The Local Lead Plan at Santa Barbara Marketing Co is $${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount}/yr for a white-glove local lead system. We will not invent a salary survey.`}
      facts={[
        { label: 'Local Lead Plan', value: `$${pricingPlan.monthlyAmount}/mo` },
        { label: 'Compare', value: 'Cost, speed, skills, continuity' },
        { label: 'Delivery', value: 'White-glove, done for you' },
        { label: 'Phone', value: '(805) 307-7600' },
      ]}
      serviceName="Marketing agency versus freelancer versus in-house"
      serviceType="Hire marketing person or agency comparison"
      faqs={faqs}
      extraSchema={[
        articleSchema({
          headline: 'Marketing agency vs freelancer vs in-house',
          description:
            'Honest comparison of cost, turnaround, skill breadth, and continuity.',
          url: absoluteUrl(path),
          datePublished: '2026-12-23',
          dateModified: '2026-12-23',
          image: absoluteUrl(heroes.guideAgencyVsFreelancer.src),
        }),
      ]}
    >
      <Section bg="white">
        <Reveal>
          <Heading as="h2">Compare the four things that actually change</Heading>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone">
            Agency vs in house marketing is a capacity question. Hire a
            marketing person or agency based on the work that has to keep
            moving after launch. Santa Barbara agency cost context is on{' '}
            <Link
              href="/resources/marketing-agency-cost-santa-barbara"
              className="text-ocean underline underline-offset-4"
            >
              marketing agency cost in Santa Barbara
            </Link>
            .
          </p>
          <div className="mt-10">
            <ComparisonTable
              caption="Agency vs freelancer vs in-house"
              columns={['Factor', 'Agency', 'Freelancer', 'In-house']}
              rows={[
                [
                  'Cost',
                  `Local Lead Plan is $${pricingPlan.monthlyAmount}/mo`,
                  'Project or hourly, one skill at a time',
                  'Salary, taxes, tools, and management time',
                ],
                [
                  'Turnaround',
                  'A team can ship site, listing, and follow-up together',
                  'Fast on a narrow task, slower when the brief grows',
                  'Fast on daily requests once the person is trained',
                ],
                [
                  'Skill breadth',
                  'SEO, site, ads, and CRM in one plan',
                  'Usually one craft',
                  'Depends on who you can hire and keep',
                ],
                [
                  'Continuity',
                  'The work continues if one person is out',
                  'Stops when the freelancer is booked or gone',
                  'Stops when the employee leaves',
                ],
              ]}
            />
          </div>
        </Reveal>
      </Section>

      <Section bg="sand">
        <Reveal>
          <Heading as="h2">Where The Local Lead Plan fits</Heading>
          <ScopeCards
            items={[
              {
                title: 'Choose a freelancer',
                body: 'When the job is a logo, a photo day, or a single landing page, and you can manage the brief.',
              },
              {
                title: 'Choose in-house',
                body: 'When daily volume justifies a salary and someone can manage the person. Tools and the website still have to exist.',
              },
              {
                title: 'Choose an agency',
                body: 'When the site, Maps, reviews, and follow-up have to stay connected. White-glove means we do the work.',
              },
              {
                title: 'The Local Lead Plan: Website, Local SEO, and CRM',
                body: `$${pricingPlan.monthlyAmount}/mo or $${pricingPlan.annualAmount}/yr for the local lead system. Google Ads media is separate. See /local-lead-plan.`,
              },
            ]}
          />
          <RelatedLinks
            links={[
              { href: '/local-lead-plan', label: 'The Local Lead Plan' },
              { href: '/pricing', label: 'Pricing' },
              {
                href: '/resources/marketing-agency-cost-santa-barbara',
                label: 'Marketing agency cost',
              },
              {
                href: '/santa-barbara-digital-marketing',
                label: 'Santa Barbara marketing agency',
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
