import type { ReactNode } from 'react'
import Link from 'next/link'
import { AnswerFirst } from '@/components/seo/AnswerFirst'
import { IntentNotes } from '@/components/seo/IntentNotes'
import { JsonLd } from '@/components/seo/JsonLd'
import { DualCta } from '@/components/pages/DualCta'
import { CtaBand } from '@/components/sections/CtaBand'
import { FAQAccordion } from '@/components/ui/Accordion'
import { Card } from '@/components/ui/Card'
import { Heading } from '@/components/ui/Heading'
import { PageHero } from '@/components/ui/PageHero'
import { PageScrollProgress } from '@/components/ui/PageScrollProgress'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { StaggerReveal } from '@/components/ui/StaggerReveal'
import cityPageStyles from '@/components/ui/city-page-motion.module.css'
import type { SiteImage } from '@/data/images'
import {
  breadcrumbSchema,
  faqPageSchema,
  serviceSchema,
  webPageSchema,
  type JsonLd as JsonLdType,
} from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'

export type MoneyCrumb = { label: string; href?: string }

export type MoneyPageProps = {
  path: string
  title: string
  description: string
  h1: string
  accent?: string
  lede: string
  breadcrumbs: MoneyCrumb[]
  image: SiteImage
  answer: string
  facts: Array<{ label: string; value: string }>
  serviceName: string
  serviceType: string
  faqs: Array<{ question: string; answer: string }>
  extraSchema?: JsonLdType[]
  children: ReactNode
  inLanguage?: string
  primaryCta?: { href: string; label: string }
  secondaryCta?: { href: string; label: string } | null
  faqHeading?: string
  ctaHeading?: string
  ctaSubline?: string
  ctaLabel?: string
  summaryLabel?: string
  comfortableSummary?: boolean
  largeFacts?: boolean
  showIntentNotes?: boolean
  languageSwitch?: { href: string; label: string }
  /** Replaces the default proof-board hero. Other money pages keep PageHero. */
  hero?: ReactNode
  /** Page-local tap-target class for FAQ and CTA controls. */
  controlClassName?: string
}

export function MoneyPage({
  path,
  title,
  description,
  h1,
  accent,
  lede,
  breadcrumbs,
  image,
  answer,
  facts,
  serviceName,
  serviceType,
  faqs,
  extraSchema = [],
  children,
  inLanguage,
  primaryCta = { href: '/get-started', label: 'Get started' },
  secondaryCta = { href: '/book-a-call', label: 'Schedule a call' },
  faqHeading = 'Questions owners ask',
  ctaHeading = 'Ready to put this on a calendar?',
  ctaSubline = 'Get started on The Local Lead Plan, or schedule a call and we will write the next 90 days.',
  ctaLabel,
  summaryLabel,
  comfortableSummary = false,
  largeFacts = false,
  showIntentNotes = true,
  languageSwitch,
  hero,
  controlClassName,
}: MoneyPageProps) {
  const url = absoluteUrl(path)
  const crumbSchema = breadcrumbs.map((crumb, index) => ({
    name: crumb.label,
    path: crumb.href ?? (index === breadcrumbs.length - 1 ? path : '/'),
  }))

  return (
    <>
      <PageScrollProgress />
      <JsonLd
        data={[
          webPageSchema({
            path,
            name: title,
            description,
            inLanguage,
          }),
          breadcrumbSchema(crumbSchema),
          serviceSchema({
            name: serviceName,
            serviceType,
            description,
            url,
            inLanguage,
          }),
          faqPageSchema(faqs, inLanguage),
          ...extraSchema,
        ]}
      />
      <div className={cityPageStyles.cityPage}>
      {hero ?? (
        <PageHero
          variant="photo"
          title={h1}
          accent={accent}
          subhead={lede}
          breadcrumbs={breadcrumbs}
          image={image}
          proof
          primaryCta={primaryCta}
          secondaryCta={secondaryCta}
        />
      )}
      {languageSwitch ? (
        <div className="border-b border-rule bg-white">
          <div className="mx-auto flex max-w-[1440px] px-6 py-4 lg:px-14">
            <Link
              href={languageSwitch.href}
              hrefLang="en-US"
              className="tap-link text-base text-ocean underline underline-offset-4"
            >
              {languageSwitch.label}
            </Link>
          </div>
        </div>
      ) : null}
      <Reveal>
        <AnswerFirst
          answer={answer}
          facts={facts}
          label={summaryLabel}
          comfortable={comfortableSummary}
          largeFacts={largeFacts}
        />
      </Reveal>
      {showIntentNotes ? <IntentNotes path={path} /> : null}
      {children}
      <Section bg="sand">
        <Reveal>
          <Heading as="h2">{faqHeading}</Heading>
          <FAQAccordion
            className="mt-10"
            items={faqs}
            revealItems
            buttonClassName={controlClassName}
          />
          <div className="mt-10">
            <DualCta
              primaryLabel={primaryCta.label}
              primaryHref={primaryCta.href}
              secondaryLabel={secondaryCta?.label}
              secondaryHref={secondaryCta?.href}
              showSecondary={secondaryCta !== null}
              buttonClassName={controlClassName}
            />
          </div>
        </Reveal>
      </Section>
      <CtaBand
        heading={ctaHeading}
        subline={ctaSubline}
        ctaLabel={ctaLabel ?? primaryCta.label}
        ctaHref={primaryCta.href}
      />
      </div>
    </>
  )
}

export function RelatedLinks({
  links,
}: {
  links: Array<{ href: string; label: string }>
}) {
  return (
    <ul className="mt-8 flex flex-wrap gap-3">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-navy/15 px-4 py-2 text-base text-navy hover:bg-navy hover:text-white"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function ScopeCards({
  items,
  className,
}: {
  items: Array<{ title: string; body: string }>
  className?: string
}) {
  return (
    <StaggerReveal
      as="ul"
      className={className ?? 'mt-10 grid gap-5 md:grid-cols-2'}
    >
      {items.map((item) => (
        <li key={item.title}>
          <Card className="h-full p-6">
            <h3 className="font-display text-2xl text-navy">{item.title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-stone">{item.body}</p>
          </Card>
        </li>
      ))}
    </StaggerReveal>
  )
}
