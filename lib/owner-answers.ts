import { z } from 'zod';
import { crmConfigured, createCrmNote, upsertCrmContact } from '@/lib/ghl';
import { GIZZMOVEST_QUESTIONS_TAG } from '@/lib/demo-leads';
import { LEAD_DELIVERY_ERROR } from '@/lib/lead-delivery';
import { SITE_URL } from '@/lib/siteUrl';

/** CRM tag for GizzMoVest demo owner questions. */
export const OWNER_ANSWERS_SOURCE = 'gizzmovest-owner-questions' as const;

export const OWNER_ANSWERS_MAX_BODY = 300_000;
export const OWNER_ANSWERS_MAX_ANSWERS = 120;
export const OWNER_ANSWERS_MAX_ANSWER = 4_000;
export const OWNER_ANSWERS_MAX_TOTAL = 160_000;

const answerSchema = z.object({
  section: z.string().trim().min(1, 'Each answer needs a section.').max(200),
  question: z.string().trim().min(1, 'Each answer needs a question.').max(1_200),
  answer: z.string().max(OWNER_ANSWERS_MAX_ANSWER).transform((value) => value.trim()),
});

export const ownerAnswersSchema = z
  .object({
    name: z.string().trim().min(1, 'Name is required.').max(120),
    email: z
      .string()
      .trim()
      .max(200)
      .optional()
      .default('')
      .refine(
        (value) => value === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        'Enter a valid email.',
      ),
    partial: z.boolean(),
    answers: z
      .array(answerSchema)
      .min(1, 'Add at least one answer.')
      .max(OWNER_ANSWERS_MAX_ANSWERS, 'Too many answers.'),
    company_website: z.string().max(500).optional().default(''),
    page_url: z.string().trim().max(500).optional().default(''),
  })
  .superRefine((value, ctx) => {
    const total = value.answers.reduce((sum, item) => sum + item.answer.length, 0);
    if (total > OWNER_ANSWERS_MAX_TOTAL) {
      ctx.addIssue({
        code: 'custom',
        message: 'That is too long to send. Shorten a few answers and try again.',
        path: ['answers'],
      });
    }
  });

export type OwnerAnswer = {
  section: string;
  question: string;
  answer: string;
};

export type OwnerAnswersInput = {
  name: string;
  email: string;
  partial: boolean;
  answers: OwnerAnswer[];
  pageUrl?: string;
};

export type OwnerAnswersPayload = {
  source: typeof OWNER_ANSWERS_SOURCE;
  name: string;
  email: string;
  submitted_at: string;
  partial: boolean;
  answers: OwnerAnswer[];
  text: string;
  /** Same readable block as `text`, in the field demo leads already send. */
  note: string;
  page_url: string;
};

export function formatOwnerAnswersText(input: OwnerAnswersInput, submittedAt: Date): string {
  const header = [
    `Name: ${input.name}`,
    `Email: ${input.email || '(none)'}`,
    `Submitted: ${submittedAt.toISOString()}`,
    `Partial: ${input.partial ? 'yes' : 'no'}`,
  ].join('\n');

  const blocks = [header];
  let section = '';
  for (const item of input.answers) {
    if (item.section !== section) {
      section = item.section;
      blocks.push(section);
    }
    const answer = item.answer.trim() ? item.answer.trim() : '(no answer)';
    blocks.push(`Q: ${item.question.trim()}\nA: ${answer}`);
  }
  return blocks.join('\n\n');
}

export function buildOwnerAnswersPayload(
  input: OwnerAnswersInput,
  submittedAt: Date,
): OwnerAnswersPayload {
  const text = formatOwnerAnswersText(input, submittedAt);
  return {
    source: OWNER_ANSWERS_SOURCE,
    name: input.name,
    email: input.email,
    submitted_at: submittedAt.toISOString(),
    partial: input.partial,
    answers: input.answers.map((item) => ({
      section: item.section,
      question: item.question,
      answer: item.answer,
    })),
    text,
    note: text,
    page_url: input.pageUrl?.trim() || `${SITE_URL}/demos/gizzmovest/owner-questions`,
  };
}

export type OwnerAnswersResult = {
  status: number;
  body: { ok: true } | { ok: false; error: string };
};

export type OwnerAnswersDeliver = (payload: OwnerAnswersPayload) => Promise<boolean>;

async function deliverOwnerAnswersToCrm(payload: OwnerAnswersPayload): Promise<boolean> {
  if (!crmConfigured()) {
    console.error('[crm] owner answers skipped because CRM credentials are missing');
    return false;
  }
  try {
    const contactId = await upsertCrmContact({
      name: payload.name,
      email: payload.email || undefined,
      companyName: 'GizzMoVest',
      source: 'Website GizzMoVest demo questions',
      tags: [GIZZMOVEST_QUESTIONS_TAG],
      customFields: [
        { key: 'lead_page_url', field_value: payload.page_url },
        { key: 'lead_form_type', field_value: 'gizzmovest-demo-questions' },
      ],
    });
    const note = [
      'Form type: gizzmovest-demo-questions',
      `Page URL: ${payload.page_url}`,
      '',
      payload.note,
    ].join('\n');
    await createCrmNote(contactId, note);
    return true;
  } catch (error) {
    console.error('[crm] owner answers delivery failed', error);
    return false;
  }
}

export async function handleOwnerAnswersPost(options: {
  raw: string;
  deliver?: OwnerAnswersDeliver;
  now?: Date;
}): Promise<OwnerAnswersResult> {
  if (options.raw.length > OWNER_ANSWERS_MAX_BODY) {
    return {
      status: 413,
      body: {
        ok: false,
        error: 'That is too long to send. Shorten a few answers and try again.',
      },
    };
  }

  let json: unknown;
  try {
    json = JSON.parse(options.raw);
  } catch {
    return { status: 400, body: { ok: false, error: 'Invalid request.' } };
  }

  const parsed = ownerAnswersSchema.safeParse(json);
  if (!parsed.success) {
    return {
      status: 400,
      body: {
        ok: false,
        error: parsed.error.issues[0]?.message ?? 'Check the form and try again.',
      },
    };
  }

  if (parsed.data.company_website.trim()) {
    return { status: 200, body: { ok: true } };
  }

  const payload = buildOwnerAnswersPayload(
    {
      name: parsed.data.name,
      email: parsed.data.email,
      partial: parsed.data.partial,
      answers: parsed.data.answers,
      pageUrl: parsed.data.page_url,
    },
    options.now ?? new Date(),
  );

  const deliver = options.deliver ?? deliverOwnerAnswersToCrm;
  try {
    const delivered = await deliver(payload);
    if (!delivered) {
      return { status: 502, body: { ok: false, error: LEAD_DELIVERY_ERROR } };
    }
  } catch {
    return { status: 502, body: { ok: false, error: LEAD_DELIVERY_ERROR } };
  }

  return { status: 200, body: { ok: true } };
}
