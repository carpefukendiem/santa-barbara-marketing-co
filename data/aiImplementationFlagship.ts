import type { FaqItem } from '@/data/faqs'
import { businessId } from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'

export const AI_IMPLEMENTATION_PATH = '/services/ai-implementation' as const

export const aiImplementationMeta = {
  title: 'AI Implementation for Santa Barbara Businesses',
  description:
    'Done-for-you AI implementation for Santa Barbara businesses. Missed-call booking, instant lead follow-up, and ops agents. Schedule a free AI Roadmap Call.',
  h1: 'AI implementation for Santa Barbara businesses that pays for itself in booked work.',
} as const

export function aiImplementationServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service' as const,
    name: 'AI Implementation',
    serviceType: 'AI implementation',
    description: aiImplementationMeta.description,
    url: absoluteUrl(AI_IMPLEMENTATION_PATH),
    provider: { '@id': businessId() },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Santa Barbara County, CA',
    },
  }
}

export type BottleneckId =
  | 'after-hours'
  | 'quote-follow-up'
  | 'admin-scheduling'
  | 'same-answers'

export type WorkflowStep = {
  label: string
  detail: string
}

export type BottleneckWorkflow = {
  id: BottleneckId
  label: string
  scene: string
  steps: readonly WorkflowStep[]
  crmNote: string
  handoff: string
}

export const bottleneckWorkflows: readonly BottleneckWorkflow[] = [
  {
    id: 'after-hours',
    label: 'After-Hours Missed Calls',
    scene:
      'It is 9:14 p.m. A homeowner in Goleta needs a plumber. Two shops go to voicemail. The job goes to whoever answers.',
    steps: [
      {
        label: 'Call arrives after hours',
        detail: 'The AI voice receptionist picks up, greets in your shop name, and asks what happened.',
      },
      {
        label: 'Qualify the job',
        detail: 'It captures address, urgency, and whether this is an emergency or a morning booking.',
      },
      {
        label: 'Book or hold a slot',
        detail: 'A real calendar opening is offered. The caller hears a time, not a promise to call back tomorrow.',
      },
      {
        label: 'Log it in Our CRM',
        detail: 'The transcript, contact, and booked time land in Our CRM before the owner is asleep.',
      },
    ],
    crmNote: 'Our CRM stores the call, the booking, and the source so morning staff start from a record, not a voicemail.',
    handoff:
      'If the caller says flood, gas, injury, or anything outside the approved script, the call escalates to your on-call phone immediately.',
  },
  {
    id: 'quote-follow-up',
    label: 'Slow Quote Follow-Up',
    scene:
      'You sent an estimate Tuesday. By Friday the homeowner hired the shop that checked in on Wednesday.',
    steps: [
      {
        label: 'Quote goes out',
        detail: 'The estimate is logged in Our CRM with the job type, amount range you approved, and send date.',
      },
      {
        label: 'Same-day draft',
        detail: 'A follow-up text or email is drafted in your voice. Nothing leaves until a person taps approve.',
      },
      {
        label: 'Polite second touch',
        detail: 'If the quote is still open, a second check-in goes out on the cadence you set. No nagging sequence.',
      },
      {
        label: 'Owner alert',
        detail: 'A reply, a question about price, or a request to start work pings you. The thread stays in Our CRM.',
      },
    ],
    crmNote: 'Open quotes stay visible in Our CRM so a dropped estimate is a task, not a sticky note on the truck dash.',
    handoff:
      'Price changes, scope fights, and “can you do it cheaper” replies go to a human. The assistant does not invent a discount.',
  },
  {
    id: 'admin-scheduling',
    label: 'Manual Admin & Scheduling',
    scene:
      'The inbox is a mix of new jobs, reschedules, vendor mail, and “are you open Saturday?” Someone has to sort it before lunch.',
    steps: [
      {
        label: 'Inbox triage',
        detail: 'Incoming mail and forms are sorted by intent: new job, existing customer, vendor, or noise.',
      },
      {
        label: 'Draft the reply',
        detail: 'A suggested reply is written from your hours, service area, and booking rules. Staff still send it.',
      },
      {
        label: 'Hold the calendar',
        detail: 'Appointment requests are matched to open slots. Reminders go out so no-shows drop.',
      },
      {
        label: 'Monday briefing',
        detail: 'Our CRM produces a short list of new leads, booked jobs, and items waiting on a person.',
      },
    ],
    crmNote: 'Tasks, reminders, and the Monday briefing live in Our CRM next to the rest of the pipeline.',
    handoff:
      'Anything legal, medical, financial, or angry is flagged for a person. The agent does not close those threads alone.',
  },
  {
    id: 'same-answers',
    label: 'Repeating the Same Answers',
    scene:
      'Staff answer the same five questions all day: hours, service area, what you charge to show up, and whether you work in Montecito.',
    steps: [
      {
        label: 'Question arrives',
        detail: 'A customer or a new hire asks something already written in your SOPs, price sheet, or FAQ.',
      },
      {
        label: 'Answer from your documents',
        detail: 'The company assistant replies from those files and shows the source line it used.',
      },
      {
        label: 'Unknown stays unknown',
        detail: 'If the document does not cover it, the assistant says so. It does not guess a price or a policy.',
      },
      {
        label: 'Human approval to send',
        detail: 'Customer-facing answers that leave the building wait for a person when you set that rule.',
      },
    ],
    crmNote: 'The question, the source, and the approved reply can be logged in Our CRM for the next person on shift.',
    handoff:
      'Edge cases, complaints, and anything the documents do not cover escalate to your team with the original question attached.',
  },
]

export const aiSystems = [
  {
    id: 'voice',
    title: '24/7 AI Voice Receptionist & Missed-Call Booking',
    body: 'Every call gets answered, qualified, and booked or escalated. After-hours jobs stop dying in voicemail while you are on a roof in Goleta or with a patient on the Mesa.',
  },
  {
    id: 'speed',
    title: 'Instant Speed-to-Lead SMS & Web Chat Qualification',
    body: 'Web forms, ads, and site chats get a reply in seconds, a few qualifying questions, and a booked time or a clean handoff to your team.',
  },
  {
    id: 'crm',
    title: 'CRM & Pipeline Automation',
    body: 'Leads route by intent and urgency. Our CRM updates the pipeline, creates the owner task, and keeps the thread where the morning person can find it.',
  },
  {
    id: 'quotes',
    title: 'Automated Quote Follow-Up, Old-Lead Reactivation & Review Requests',
    body: 'Open estimates get a same-day follow-up draft. Old opted-in leads you already paid for can be woken up. Completed jobs get one honest Google review ask.',
  },
  {
    id: 'ops',
    title: 'Back-Office Inbox, Scheduling & Ops Agents',
    body: 'Inbox triage, drafted replies, appointment reminders, intake collection, and a Monday briefing so admin hours come back to the work that pays.',
  },
  {
    id: 'assistant',
    title: 'Custom Company Assistant Trained on Your SOPs, Price Sheets & FAQs',
    body: 'Staff and customers get answers from your own documents, with the source attached. A person still approves anything that goes out.',
  },
] as const

export const aiImplementationAnswer =
  'Custom AI implementation for a local Santa Barbara business means we find where calls, quotes, and admin hours leak, then build done-for-you workflows that answer, qualify, book, and follow up inside the tools you already use. Your software stays put. Our CRM holds the thread. You approve sensitive outbound actions. The free AI Roadmap Call maps where leads and hours are leaking today, pinpoints the top two or three automations worth building, and leaves you with a written roadmap that is yours to keep. If you decide to move forward, a working pilot can be live in about 14 days.'

export const aiImplementationFaqs: FaqItem[] = [
  {
    category: 'working-together',
    question: 'What does custom AI implementation cover for a local business?',
    answer:
      'It covers the jobs that currently fall on the floor: after-hours calls, slow quote follow-up, inbox triage, scheduling, review requests, and answers that already live in your SOPs. We build those workflows inside your existing tools and Our CRM. We do not sell a science-fiction platform tour.',
  },
  {
    category: 'working-together',
    question: 'Will it sound like a robot?',
    answer:
      'The voice and SMS scripts are written in your shop name and your rules. Callers hear a clear greeting, a few useful questions, and a next step. If the request is unusual, the conversation hands off to a person instead of improvising.',
  },
  {
    category: 'working-together',
    question: 'What if it makes a mistake?',
    answer:
      'Sensitive outbound actions wait for human approval. Edge cases escalate immediately. Every interaction is logged. If a workflow starts annoying customers, we cut it. You will not find out from a review that a bot promised Saturday service you do not offer.',
  },
  {
    category: 'working-together',
    question: 'Will this replace my staff?',
    answer:
      'No. It covers the hours nobody is at the desk and the follow-up that currently slips. Someone still quotes, books exceptions, and does the work. Automation that pretends to replace judgment is how customers feel handled.',
  },
  {
    category: 'working-together',
    question: 'Do I need new software?',
    answer:
      'Usually no. We work inside the phones, calendar, inbox, and CRM you already run, plus Our CRM when that is the system of record. Nothing asks your team to switch software just to get a missed call answered.',
  },
  {
    category: 'working-together',
    question: 'How long until a pilot is live?',
    answer:
      'After the AI Roadmap Call, a narrow working pilot is typically ready in about 14 days if you decide to move forward. Broader rollout waits until that first workflow is proven with your team watching.',
  },
  {
    category: 'working-together',
    question: 'Is my customer data safe?',
    answer:
      'Workflows use the accounts you own. Access is limited to what the job needs. Transcripts and logs stay available to you. We do not train a public model on your customer list.',
  },
  {
    category: 'working-together',
    question: 'What does it cost?',
    answer:
      'Every business is different, so we scope the work on a free AI Roadmap Call and send a written plan. There is no obligation to hire us after that call. The roadmap is yours to keep.',
  },
  {
    category: 'working-together',
    question: 'How is this different from AI search optimization?',
    answer:
      'AI search optimization helps assistants and Google cite your business when someone asks who to hire. AI implementation makes sure the lead that already found you gets answered, booked, and followed up. Many shops need both. They are still different jobs.',
  },
]

export const roadmapSteps = [
  {
    num: '01',
    title: 'Map where leads and hours are leaking today',
    body: 'No prep needed. We start from how calls, forms, quotes, and the inbox actually move through your shop this week.',
  },
  {
    num: '02',
    title: 'Pinpoint the top 2 to 3 highest-ROI automations',
    body: 'We rank the workflows by booked work and hours returned, not by novelty. Sometimes the honest answer is that you do not need AI yet.',
  },
  {
    num: '03',
    title: 'Leave with a written AI implementation roadmap',
    body: 'The roadmap is yours to keep, whether or not you hire us. If you decide to move forward, a working pilot can be live in about 14 days.',
  },
] as const

export const pilotRail = [
  {
    id: 'call',
    num: 'Day 0',
    title: 'AI Roadmap Call',
    body: 'We map the leak, pick the first workflow, and write the handoff rules with you.',
  },
  {
    id: 'build',
    num: 'Days 1 to 10',
    title: 'Build and test with your team watching',
    body: 'Scripts, calendar rules, Our CRM stages, and escalation paths are tested on real scenarios before anything talks to a customer.',
  },
  {
    id: 'pilot',
    num: 'About day 14',
    title: 'Working pilot goes live',
    body: 'One narrow workflow launches. Your team sees the logs, the approvals, and the bookings.',
  },
  {
    id: 'tune',
    num: 'After launch',
    title: 'Monitor, then expand',
    body: 'We tune the first workflow, then add the next one only after the handoff is boring and reliable.',
  },
] as const
