import { z } from 'zod';

/** Same server-side destination as /api/demo-lead. Never send this URL to the browser. */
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
  };
}

export type OwnerAnswersResult = {
  status: number;
  body: { ok: true } | { ok: false; error: string };
};

const SEND_ERROR = 'Could not send right now.';

export async function handleOwnerAnswersPost(options: {
  raw: string;
  webhookUrl: string | undefined;
  fetchImpl?: typeof fetch;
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

  const webhookUrl = options.webhookUrl?.trim();
  if (!webhookUrl) {
    return { status: 502, body: { ok: false, error: SEND_ERROR } };
  }

  const payload = buildOwnerAnswersPayload(
    {
      name: parsed.data.name,
      email: parsed.data.email,
      partial: parsed.data.partial,
      answers: parsed.data.answers,
    },
    options.now ?? new Date(),
  );

  const fetchImpl = options.fetchImpl ?? fetch;
  try {
    const res = await fetchImpl(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return { status: 502, body: { ok: false, error: SEND_ERROR } };
    }
  } catch {
    return { status: 502, body: { ok: false, error: SEND_ERROR } };
  }

  return { status: 200, body: { ok: true } };
}
