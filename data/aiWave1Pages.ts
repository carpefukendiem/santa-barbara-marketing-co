import type { FaqItem } from '@/data/faqs'
import { businessId } from '@/lib/schema'
import { absoluteUrl } from '@/lib/utils'

export const AI_WAVE1_PATHS = {
  automation: '/services/ai-automation',
  receptionist: '/services/ai-receptionist',
  workflow: '/services/ai-workflow-automation',
  agents: '/services/ai-agents',
  consulting: '/services/ai-consulting',
  santaBarbara: '/santa-barbara-ai-automation',
} as const

export type AiWave1Photo = {
  src: string
  alt: string
  width: number
  height: number
}

export const aiWave1Photos = {
  plumb: {
    src: '/images/ai-wave1/plumb-job.webp',
    alt: 'A plumber working under a kitchen sink while a phone sits unanswered on the counter.',
    width: 1280,
    height: 720,
  },
  hvac: {
    src: '/images/ai-wave1/hvac-van.webp',
    alt: 'An HVAC technician in a work van at dusk, looking at a phone beside a coastal road.',
    width: 1280,
    height: 720,
  },
  hotel: {
    src: '/images/ai-wave1/hotel-desk.webp',
    alt: 'A boutique hotel front desk at night with a telephone, lamps, and plaster arches.',
    width: 1280,
    height: 720,
  },
  dental: {
    src: '/images/ai-wave1/dental-reception.webp',
    alt: 'A quiet dental reception with wood cabinetry, empty chairs, and hills beyond the window.',
    width: 1280,
    height: 720,
  },
  restaurant: {
    src: '/images/ai-wave1/restaurant-host.webp',
    alt: 'A restaurant host stand with an open reservation book and bougainvillea by the door.',
    width: 1280,
    height: 720,
  },
  contractor: {
    src: '/images/ai-wave1/contractor-bench.webp',
    alt: 'A contractor reviewing job photos on a tablet at a wooden workbench.',
    width: 1280,
    height: 720,
  },
  law: {
    src: '/images/ai-wave1/law-reception.webp',
    alt: 'A law office reception with a wooden desk, leather chairs, and a stone wall.',
    width: 1280,
    height: 720,
  },
  realEstate: {
    src: '/images/ai-wave1/real-estate-showing.webp',
    alt: 'A real estate agent unlocking a Spanish-style home for a private showing.',
    width: 1280,
    height: 720,
  },
  winery: {
    src: '/images/ai-wave1/winery-tasting.webp',
    alt: 'A Santa Ynez Valley tasting room with oak barrels and vineyard hills beyond the glass.',
    width: 1280,
    height: 720,
  },
  owner: {
    src: '/images/ai-wave1/owner-desk.webp',
    alt: 'A small business owner at a wooden desk, looking toward a wall calendar.',
    width: 1280,
    height: 720,
  },
  clinic: {
    src: '/images/ai-wave1/clinic-waiting.webp',
    alt: 'A medical clinic waiting room with empty chairs and a reception window.',
    width: 1280,
    height: 720,
  },
  team: {
    src: '/images/ai-wave1/team-workshop.webp',
    alt: 'A small team reviewing printed process notes around a conference table.',
    width: 1280,
    height: 720,
  },
  afterHours: {
    src: '/images/ai-wave1/after-hours-shop.webp',
    alt: 'A quiet after-hours shop with lights on and a phone resting on the counter.',
    width: 1280,
    height: 720,
  },
  scheduler: {
    src: '/images/ai-wave1/scheduler-desk.webp',
    alt: 'An office coordinator on a desk phone with a paper appointment book open.',
    width: 1280,
    height: 720,
  },
  courthouse: {
    src: '/images/photos/community-santa-barbara.webp',
    alt: 'The Santa Barbara County Courthouse and lawn on a clear day.',
    width: 1086,
    height: 1448,
  },
  street: {
    src: '/images/photos/local-street-santa-barbara.webp',
    alt: 'A Santa Barbara residential street with palms, bougainvillea, and the mountains behind.',
    width: 1122,
    height: 1402,
  },
  goleta: {
    src: '/images/photos/community-goleta.webp',
    alt: 'The Goleta coastline at sunset above the Pacific.',
    width: 1086,
    height: 1448,
  },
  montecito: {
    src: '/images/photos/community-montecito.webp',
    alt: 'A shaded Montecito lane with stone walls and the mountains beyond.',
    width: 1086,
    height: 1448,
  },
  harbor: {
    src: '/images/photos/hero-santa-barbara.webp',
    alt: 'Santa Barbara rooftops, the harbor, and the Channel Islands at golden hour.',
    width: 1536,
    height: 1024,
  },
} as const satisfies Record<string, AiWave1Photo>

export const relatedAiLinks = [
  { href: AI_WAVE1_PATHS.automation, label: 'AI automation' },
  { href: AI_WAVE1_PATHS.receptionist, label: 'AI receptionist' },
  { href: AI_WAVE1_PATHS.workflow, label: 'AI workflow automation' },
  { href: AI_WAVE1_PATHS.agents, label: 'Custom AI agents' },
  { href: AI_WAVE1_PATHS.consulting, label: 'AI consulting' },
  { href: AI_WAVE1_PATHS.santaBarbara, label: 'Santa Barbara AI automation' },
  { href: '/services/ai-implementation', label: 'AI implementation' },
  { href: '/services/ai-chat', label: 'AI chat' },
  { href: '/services/ai-search-optimization', label: 'AI search optimization' },
] as const

function serviceSchema(input: {
  name: string
  serviceType: string
  description: string
  path: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service' as const,
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { '@id': businessId() },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Santa Barbara County, CA',
    },
  }
}

export const aiAutomationMeta = {
  title: 'Done-for-You AI Automation Agency for Local Business',
  description:
    'Done-for-you AI automation from Santa Barbara Marketing Co: missed-call recovery, faster replies, and CRM follow-up. Schedule a call for a scoped discovery.',
  h1: 'AI automation agency: done-for-you business systems.',
} as const

export const aiReceptionistMeta = {
  title: 'AI Receptionist for Small Business: 24/7 Voice Agent',
  description:
    'AI receptionist from Santa Barbara Marketing Co. A 24/7 AI voice agent answers, qualifies, and books calls, then hands exceptions to a person. Call us.',
  h1: 'AI receptionist for small business, with a 24/7 voice agent.',
} as const

export const aiWorkflowMeta = {
  title: 'AI Workflow Automation for CRM Follow-Up and Booking',
  description:
    'AI workflow automation from Santa Barbara Marketing Co logs leads in our CRM, follows up by SMS or email, books the calendar, and asks for a review. Call us.',
  h1: 'AI workflow automation for CRM follow-up that actually runs.',
} as const

export const aiAgentsMeta = {
  title: 'Custom AI Agents for Business Sales, Support, Booking',
  description:
    'Custom AI agents for business from Santa Barbara Marketing Co: sales qualifier, support desk, appointment coordinator, and ops assistant. Schedule a call.',
  h1: 'Custom AI agents for business sales, support, and booking.',
} as const

export const aiConsultingMeta = {
  title: 'AI Consulting for Small Business: AI Readiness Audit',
  description:
    'AI consulting for small business from Santa Barbara Marketing Co: a readiness audit, a 30-60-90 day plan, and strategy that ships. Schedule a call to scope.',
  h1: 'AI consulting for small business: audit, then a 90-day plan.',
} as const

export const santaBarbaraAiMeta = {
  title: 'Santa Barbara AI Automation Agency for Local Business',
  description:
    'Santa Barbara AI automation agency for local shops. Santa Barbara Marketing Co builds done-for-you AI for phones, bookings, and follow-up. Schedule a call.',
  h1: 'AI automation agency Santa Barbara: consulting that ships.',
} as const

export function aiAutomationServiceSchema() {
  return serviceSchema({
    name: 'AI Automation',
    serviceType: 'AI business automation',
    description: aiAutomationMeta.description,
    path: AI_WAVE1_PATHS.automation,
  })
}

export function aiReceptionistServiceSchema() {
  return serviceSchema({
    name: 'AI Receptionist',
    serviceType: 'AI receptionist and voice agent',
    description: aiReceptionistMeta.description,
    path: AI_WAVE1_PATHS.receptionist,
  })
}

export function aiWorkflowServiceSchema() {
  return serviceSchema({
    name: 'AI Workflow Automation',
    serviceType: 'CRM workflow automation',
    description: aiWorkflowMeta.description,
    path: AI_WAVE1_PATHS.workflow,
  })
}

export function aiAgentsServiceSchema() {
  return serviceSchema({
    name: 'Custom AI Agents',
    serviceType: 'Custom AI agents for business',
    description: aiAgentsMeta.description,
    path: AI_WAVE1_PATHS.agents,
  })
}

export function aiConsultingServiceSchema() {
  return serviceSchema({
    name: 'AI Consulting',
    serviceType: 'AI consulting and readiness audit',
    description: aiConsultingMeta.description,
    path: AI_WAVE1_PATHS.consulting,
  })
}

export function santaBarbaraAiServiceSchema() {
  return serviceSchema({
    name: 'Santa Barbara AI Automation',
    serviceType: 'AI automation and consulting',
    description: santaBarbaraAiMeta.description,
    path: AI_WAVE1_PATHS.santaBarbara,
  })
}

export const aiAutomationFaqs: FaqItem[] = [
  {
    category: 'working-together',
    question: 'What does an AI automation agency actually build?',
    answer:
      'We build the jobs that currently fall on the floor: missed-call recovery, faster first replies, CRM logging, review asks, and intake. The work is done for you. You approve the scripts and the handoff rules.',
  },
  {
    category: 'working-together',
    question: 'Is AI business automation the same as a chatbot on the homepage?',
    answer:
      'No. A homepage widget is one surface. AI business automation is the path from the first ring or form fill to a logged contact, a booked time, and a person taking over when judgment is required.',
  },
  {
    category: 'working-together',
    question: 'Are the hours-saved numbers on this page guaranteed?',
    answer:
      'No. The estimator is a planning sketch. You can change the inputs. Real results depend on call volume, staff habits, and which workflows we turn on after the discovery call.',
  },
  {
    category: 'working-together',
    question: 'Do we have to replace our current tools?',
    answer:
      'Usually no. Santa Barbara Marketing Co works inside the phones, calendar, inbox, and CRM you already run, plus our CRM when that is the system of record.',
  },
  {
    category: 'working-together',
    question: 'How do we start?',
    answer:
      'Schedule a call. Santa Barbara Marketing Co looks at where hours and leads leak, then sends a written scope built around your shop.',
  },
]

export const aiReceptionistFaqs: FaqItem[] = [
  {
    category: 'working-together',
    question: 'What is an AI receptionist for a small business?',
    answer:
      'It is a 24/7 AI answering service that picks up when staff cannot, gathers the basics, and books or escalates. Santa Barbara Marketing Co sets it up as a voice agent with rules, not a personality that pretends to run the shop.',
  },
  {
    category: 'working-together',
    question: 'What happens on an after-hours call?',
    answer:
      'The AI voice agent greets in your business name, asks what happened, captures address and urgency, and offers a real next step. Emergencies go to the on-call phone.',
  },
  {
    category: 'working-together',
    question: 'Can it recover a missed call when the line is busy?',
    answer:
      'Yes. The simulator on this page shows a busy-line path: the caller is answered or texted back, the thread lands in our CRM, and a person follows up.',
  },
  {
    category: 'working-together',
    question: 'Will it give medical, legal, or price advice?',
    answer:
      'No. Scripts stay inside what you approve. Anything outside that script hands off to a person.',
  },
  {
    category: 'working-together',
    question: 'How is this different from a human answering service?',
    answer:
      'A human service can be the right fit for some shops. An AI receptionist is useful when the job is structured intake, booking, and a clean CRM record at any hour. We will say so on the call if a human desk is the better first step.',
  },
]

export const aiWorkflowFaqs: FaqItem[] = [
  {
    category: 'working-together',
    question: 'What is AI workflow automation?',
    answer:
      'It is a trigger-to-action path: a web lead arrives, our CRM logs it, SMS or email follows up, the calendar books, and a review request goes out after the job. AI helps classify and draft. Rules stay visible.',
  },
  {
    category: 'working-together',
    question: 'Does CRM workflow automation require a new CRM?',
    answer:
      'Not always. If you already have a CRM that can store the thread, we connect to it. If contacts still live in a shared inbox, we fix that pipe first.',
  },
  {
    category: 'working-together',
    question: 'Can we automate business workflows with AI without losing control?',
    answer:
      'Yes. Sensitive outbound messages can wait for a tap. Unusual replies escalate. Every step is logged so a bad branch is fixable on a Tuesday.',
  },
  {
    category: 'working-together',
    question: 'Which workflow usually goes live first?',
    answer:
      'Speed-to-lead is the usual first path because the leak is obvious. After that we add booking and review asks if the first path is reliable.',
  },
  {
    category: 'working-together',
    question: 'How do we scope the build?',
    answer:
      'Schedule a call. Santa Barbara Marketing Co maps the current trigger, the owner of each step, and the handoff. Then we send a written plan.',
  },
]

export const aiAgentsFaqs: FaqItem[] = [
  {
    category: 'working-together',
    question: 'What are custom AI agents for business?',
    answer:
      'They are role-scoped assistants that Santa Barbara Marketing Co builds for one job each: an AI sales agent that qualifies inbound interest, an AI customer support agent that answers approved questions, an appointment coordinator, and an internal ops assistant trained on your SOPs.',
  },
  {
    category: 'working-together',
    question: 'Will an AI sales agent close deals alone?',
    answer:
      'No. It qualifies, books, and hands a clean brief to a person. Closing still belongs to your team.',
  },
  {
    category: 'working-together',
    question: 'What can an AI customer support agent answer?',
    answer:
      'Hours, service area, prep steps, and other facts you approve. Complaints, refunds, and anything uncertain go to staff.',
  },
  {
    category: 'working-together',
    question: 'Do agents share one brain across every job?',
    answer:
      'No. Each role has its own playbook, tools, and stop rules. Mixing sales and support into one unbounded bot is how customers get the wrong answer.',
  },
  {
    category: 'working-together',
    question: 'How do we choose the first agent?',
    answer:
      'Schedule a call. We pick the role that currently drops the most work, write the playbook with you, and launch that one first.',
  },
]

export const aiConsultingFaqs: FaqItem[] = [
  {
    category: 'working-together',
    question: 'What is AI consulting for a small business?',
    answer:
      'It is a readiness audit and a strategy from Santa Barbara Marketing Co: where hours leak, which data and tools you already have, and which workflow is safe to automate first. The output is a plan, not a software demo.',
  },
  {
    category: 'working-together',
    question: 'What happens in an AI readiness audit?',
    answer:
      'We review phones, forms, calendars, inbox habits, and CRM hygiene. We name the bottleneck, the risk, and the first workflow worth building.',
  },
  {
    category: 'working-together',
    question: 'What does AI strategy consulting produce?',
    answer:
      'A 30-60-90 day roadmap sized to your team. Day 30 is one live workflow. Day 60 is measurement and staff drills. Day 90 is the next role or channel, if the first one held.',
  },
  {
    category: 'working-together',
    question: 'Do we have to implement with you after the audit?',
    answer:
      'No. The discovery call and written plan are yours to keep. Implementation is a separate decision.',
  },
  {
    category: 'working-together',
    question: 'How do team size and bottleneck change the roadmap?',
    answer:
      'A two-person shop and a twelve-person clinic do not share the same first step. The previewer on this page shows how the 30-60-90 plan shifts. The real plan is written after we hear your operation.',
  },
]

export const santaBarbaraAiFaqs: FaqItem[] = [
  {
    category: 'working-together',
    question: 'Is there an AI automation agency in Santa Barbara?',
    answer:
      'Yes. Santa Barbara Marketing Co is based at 10 E Yanonali St Ste 150, Santa Barbara, CA 93101. We build done-for-you AI automation for local operators and stay reachable at (805) 307-7600.',
  },
  {
    category: 'working-together',
    question: 'Do you offer AI consulting in Santa Barbara?',
    answer:
      'Yes. Santa Barbara Marketing Co starts with a discovery call about your phones, forms, calendars, and CRM. Then we write a local plan, not a generic software tour.',
  },
  {
    category: 'working-together',
    question: 'Which local industries is Santa Barbara AI business automation for?',
    answer:
      'Home services, hospitality and wineries, medical and dental, legal and professional offices, and real estate. The explorer on this page shows a typical first workflow for each.',
  },
  {
    category: 'working-together',
    question: 'Do you only work downtown?',
    answer:
      'No. We serve Santa Barbara County and the Central Coast, including Goleta, Montecito, Carpinteria, Santa Maria, and the Santa Ynez Valley.',
  },
  {
    category: 'working-together',
    question: 'How do we start locally?',
    answer:
      'Schedule a call. Hours are 24/7. Email is info@sbmc.io. We scope the work to your shop, then send a written plan.',
  },
]

export type CallScenarioId =
  | 'after-hours'
  | 'busy-line'
  | 'booking'
  | 'urgent'

export const callScenarios: ReadonlyArray<{
  id: CallScenarioId
  label: string
  clock: string
  caller: string
  lines: readonly string[]
  outcome: string
}> = [
  {
    id: 'after-hours',
    label: 'After hours',
    clock: '9:14 p.m.',
    caller: 'Goleta homeowner, no heat',
    lines: [
      'Thanks for calling. The office is closed, and I can still take the details.',
      'Is anyone without heat tonight, and what is the service address?',
      'I can hold a morning window or page the on-call tech if this cannot wait.',
    ],
    outcome: 'Intake logged in our CRM. Morning slot held. On-call paged only if the caller says it cannot wait.',
  },
  {
    id: 'busy-line',
    label: 'Busy line',
    clock: '4:42 p.m.',
    caller: 'Carpinteria caller, second ring',
    lines: [
      'The team is with another customer. I can take a message or book a callback.',
      'What is the best number, and is this an estimate or a repair?',
      'You will get a text confirming we have the request.',
    ],
    outcome: 'Missed-call recovery starts in the same minute. The owner sees the thread before the next job.',
  },
  {
    id: 'booking',
    label: 'Booking request',
    clock: '11:06 a.m.',
    caller: 'Dental new-patient request',
    lines: [
      'I can help with a new-patient visit. Are you looking for a cleaning or a specific concern?',
      'We have Tuesday at 9:20 or Wednesday at 2:40.',
      'I will send the intake forms after we hold the time.',
    ],
    outcome: 'A real opening is offered. The appointment and forms land on the coordinator desk.',
  },
  {
    id: 'urgent',
    label: 'Urgent dispatch',
    clock: '6:51 a.m.',
    caller: 'Active leak, Mesa condo',
    lines: [
      'If water is still running, shut the valve if you can do that safely.',
      'I am paging the on-call plumber with your address now.',
      'Stay on the line if you need me to repeat the shutoff steps.',
    ],
    outcome: 'The call escalates immediately. The AI voice agent does not keep chatting through an emergency.',
  },
]

export type WorkflowStageId =
  | 'lead'
  | 'crm'
  | 'follow-up'
  | 'booking'
  | 'review'

export const workflowStages: ReadonlyArray<{
  id: WorkflowStageId
  label: string
  trigger: string
  action: string
  owner: string
}> = [
  {
    id: 'lead',
    label: 'Web lead',
    trigger: 'A form, chat, or missed call arrives.',
    action: 'The workflow starts. Source, time, and the original message stay attached.',
    owner: 'Automation',
  },
  {
    id: 'crm',
    label: 'CRM logging',
    trigger: 'The lead is new or matches an existing contact.',
    action: 'Our CRM creates or updates the record, tags the service, and assigns an owner.',
    owner: 'Our CRM',
  },
  {
    id: 'follow-up',
    label: 'SMS or email',
    trigger: 'No human reply inside the agreed window.',
    action: 'An approved follow-up goes out. Unusual replies stop the sequence and ping staff.',
    owner: 'Automation, with human override',
  },
  {
    id: 'booking',
    label: 'Calendar booking',
    trigger: 'The lead asks for a time or qualifies for a visit.',
    action: 'Open slots are offered. The booked time writes back to the calendar and the CRM.',
    owner: 'Coordinator confirms exceptions',
  },
  {
    id: 'review',
    label: 'Review request',
    trigger: 'The job or appointment is marked complete.',
    action: 'One review ask goes out. Staff can suppress it when the job went badly.',
    owner: 'Staff can pause the send',
  },
]

export type AgentRoleId = 'sales' | 'support' | 'appointments' | 'ops'

export const agentRoles: ReadonlyArray<{
  id: AgentRoleId
  label: string
  job: string
  does: readonly string[]
  never: readonly string[]
  handoff: string
}> = [
  {
    id: 'sales',
    label: 'Sales Qualifier',
    job: 'AI sales agent for inbound interest',
    does: [
      'Asks what the caller needs and whether the job is in your service area.',
      'Books a consult or estimate window.',
      'Writes a short brief for the person who will quote.',
    ],
    never: [
      'Invents a price you did not publish.',
      'Promises a start date the calendar cannot support.',
    ],
    handoff: 'A qualified brief lands in our CRM for the owner or estimator.',
  },
  {
    id: 'support',
    label: 'Support Desk',
    job: 'AI customer support agent for approved answers',
    does: [
      'Answers hours, prep, parking, and service-area questions.',
      'Collects photos or account details staff already ask for.',
      'Opens a ticket when the question is new.',
    ],
    never: [
      'Argues a complaint.',
      'Offers a refund or a diagnosis.',
    ],
    handoff: 'Anything emotional, unusual, or account-specific goes to a person with the transcript.',
  },
  {
    id: 'appointments',
    label: 'Appointment Coordinator',
    job: 'Booking and reminder desk',
    does: [
      'Offers real openings.',
      'Sends confirmations and reminders.',
      'Reschedules inside the rules you set.',
    ],
    never: [
      'Double-books a provider.',
      'Moves a same-day emergency without a human.',
    ],
    handoff: 'The calendar and our CRM stay in sync. Exceptions ping the coordinator.',
  },
  {
    id: 'ops',
    label: 'Internal Ops Assistant',
    job: 'Staff-facing helper trained on SOPs',
    does: [
      'Finds the checklist for a job type.',
      'Drafts an internal summary from a call or form.',
      'Flags missing intake before the visit.',
    ],
    never: [
      'Sends customer messages on its own.',
      'Changes a live workflow without approval.',
    ],
    handoff: 'Staff stay the senders. The assistant shortens the lookup.',
  },
]

export type TeamSizeId = 'solo' | 'small' | 'growing'
export type BottleneckId = 'phones' | 'follow-up' | 'admin' | 'handoffs'

export const teamSizes: ReadonlyArray<{ id: TeamSizeId; label: string }> = [
  { id: 'solo', label: 'Owner-operator' },
  { id: 'small', label: '2 to 6 people' },
  { id: 'growing', label: '7 to 20 people' },
]

export const consultingBottlenecks: ReadonlyArray<{
  id: BottleneckId
  label: string
}> = [
  { id: 'phones', label: 'Missed phones' },
  { id: 'follow-up', label: 'Slow follow-up' },
  { id: 'admin', label: 'Admin load' },
  { id: 'handoffs', label: 'Broken handoffs' },
]

export function roadmapPreview(
  team: TeamSizeId,
  bottleneck: BottleneckId,
): { day30: string; day60: string; day90: string } {
  const first =
    bottleneck === 'phones'
      ? 'Stand up after-hours and missed-call coverage with a written script and an on-call rule.'
      : bottleneck === 'follow-up'
        ? 'Turn on speed-to-lead: CRM logging plus one approved SMS or email follow-up.'
        : bottleneck === 'admin'
          ? 'Automate intake capture so staff stop retyping voicemail and form notes.'
          : 'Map the current handoff, then put one owner and one log on every new lead.'

  const teamNote =
    team === 'solo'
      ? 'Keep the first workflow narrow enough that the owner can watch it between jobs.'
      : team === 'small'
        ? 'Name one staff owner and a fifteen-minute drill for taking a thread back.'
        : 'Assign a department owner and a weekly review of exceptions.'

  return {
    day30: first + ' ' + teamNote,
    day60:
      'Measure reply time, recovered conversations, and staff overrides. Cut anything that annoys customers. Tighten the script.',
    day90:
      team === 'growing'
        ? 'Add the next role or channel only if the first workflow is reliable. Document the kill switch.'
        : 'Decide whether to add booking, review asks, or a second agent role. Keep human approval on sensitive sends.',
  }
}

export type LocalIndustryId =
  | 'home'
  | 'hospitality'
  | 'medical'
  | 'legal'
  | 'real-estate'

export const localIndustries: ReadonlyArray<{
  id: LocalIndustryId
  label: string
  place: string
  photo: AiWave1Photo
  leak: string
  firstWorkflow: string
  humanRule: string
}> = [
  {
    id: 'home',
    label: 'Home services',
    place: 'Goleta, Mesa, Carpinteria',
    photo: aiWave1Photos.plumb,
    leak: 'The tech is on a roof. The phone rings. The next pin gets the job.',
    firstWorkflow:
      'AI receptionist plus missed-call recovery, with emergency keywords paging the on-call phone.',
    humanRule: 'Flood, gas, injury, or anything off-script escalates immediately.',
  },
  {
    id: 'hospitality',
    label: 'Hospitality and wineries',
    place: 'Funk Zone, Santa Ynez Valley',
    photo: aiWave1Photos.winery,
    leak: 'Tasting reservations and hotel questions arrive while the floor is full.',
    firstWorkflow:
      'A booking agent that answers hours, party size, and open times, then writes the reservation into the calendar.',
    humanRule: 'Large parties, complaints, and special events go to a person.',
  },
  {
    id: 'medical',
    label: 'Medical and dental',
    place: 'Bath Street, downtown clinics',
    photo: aiWave1Photos.dental,
    leak: 'New-patient calls hit voicemail while the provider is with someone.',
    firstWorkflow:
      'Structured intake and appointment holds. No clinical advice from the model.',
    humanRule: 'Symptoms, billing disputes, and anything uncertain go to staff.',
  },
  {
    id: 'legal',
    label: 'Legal and professional',
    place: 'Downtown Santa Barbara',
    photo: aiWave1Photos.law,
    leak: 'Consult requests sit in an inbox until someone has a quiet hour.',
    firstWorkflow:
      'A qualifier that captures matter type, conflict basics, and a consult window.',
    humanRule: 'No legal advice. A person reviews every consult request.',
  },
  {
    id: 'real-estate',
    label: 'Real estate',
    place: 'Montecito and the Mesa',
    photo: aiWave1Photos.realEstate,
    leak: 'Showing requests arrive during another showing.',
    firstWorkflow:
      'Speed-to-lead follow-up, showing windows, and a CRM brief for the agent.',
    humanRule: 'Offer strategy and negotiation stay with the agent.',
  },
]
