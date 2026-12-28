import type { FaqItem } from '@/data/faqs'

export type AiWave2PhotoSlotId =
  | 'hero'
  | 'body-1'
  | 'body-2'
  | 'body-3'
  | 'body-4'
  | 'body-5'

export type AiWave2PhotoSlot = {
  id: AiWave2PhotoSlotId
  /** Code-only marker. Not rendered as visible stamp text. */
  note: string
}

export type AiWave2Subsection = {
  heading: string
  paragraphs: readonly string[]
}

export type AiWave2Step = {
  lead: string
  text: string
}

export type AiWave2Table = {
  headers: readonly string[]
  rows: readonly (readonly string[])[]
}

export type AiWave2Section = {
  id: string
  heading: string
  paragraphs: readonly string[]
  subsections: readonly AiWave2Subsection[]
  steps: readonly AiWave2Step[]
  ctaAfter: boolean
  table?: AiWave2Table
}

export type AiWave2CallScenario = {
  id: string
  label: string
  clock: string
  caller: string
  lines: readonly string[]
  outcome: string
}

export type AiWave2IntakeStep = {
  id: string
  label: string
  prompt: string
  capture: string
  next: string
}

export type AiWave2CompareSide = {
  id: 'ai-receptionist' | 'answering-service'
  label: string
  points: readonly { label: string; value: string }[]
}

export type AiWave2Interactive =
  | {
      kind: 'home-services-call-flow'
      title: string
      note: string
      scenarios: readonly AiWave2CallScenario[]
    }
  | {
      kind: 'dental-intake-demo'
      title: string
      note: string
      steps: readonly AiWave2IntakeStep[]
    }
  | {
      kind: 'law-intake-demo'
      title: string
      note: string
      steps: readonly AiWave2IntakeStep[]
    }
  | {
      kind: 'auto-shop-call-flow'
      title: string
      note: string
      scenarios: readonly AiWave2CallScenario[]
    }
  | {
      kind: 'ventura-workflow-picker'
      title: string
      note: string
      options: readonly {
        id: string
        label: string
        summary: string
        firstPath: string
      }[]
    }
  | {
      kind: 'receptionist-compare-toggle'
      title: string
      note: string
      sides: readonly AiWave2CompareSide[]
    }

export type AiWave2PageContent = {
  id: string
  slug: string
  path: string
  title: string
  h1: string
  description: string
  breadcrumb: string
  parentBreadcrumb?: { label: string; href: string }
  kicker: string
  lede: string
  quickAnswerLabel: string
  quickAnswer: string
  ctaLabel: string
  ctaHref: '/book-a-call'
  photoSlots: readonly AiWave2PhotoSlot[]
  sections: readonly AiWave2Section[]
  interactive: AiWave2Interactive
  faqs: readonly FaqItem[]
  faqHeading: string
  closeHeading: string
  closeCopy: string
  contactLine: string
  relatedLabel: string
  internalLinks: readonly { label: string; href: string }[]
  serviceName: string
  serviceType: string
  llmsBlurb: string
  schemaKind: 'service' | 'article'
  noIndex: boolean
}
