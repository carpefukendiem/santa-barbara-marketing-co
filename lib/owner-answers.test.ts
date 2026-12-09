import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import {
  buildOwnerAnswersPayload,
  formatOwnerAnswersText,
  handleOwnerAnswersPost,
  OWNER_ANSWERS_SOURCE,
} from '@/lib/owner-answers';

const submittedAt = new Date('2026-12-09T06:47:00.000Z');

const sample = {
  name: 'Jane Owner',
  email: 'jane@gizzmovest.com',
  partial: false,
  answers: [
    {
      section: 'The shop and the people',
      question: 'Which names should I publish?',
      answer: 'Use both of our names.',
    },
    {
      section: 'The shop and the people',
      question: 'Can you send shop photos?',
      answer: '',
    },
    {
      section: 'New pages I would like to build for you',
      question: 'Garmin Alpha 300 case',
      answer: 'Yes\n\nNotes: Only if we make that case.',
    },
  ],
};

function postBody(extra: Record<string, unknown> = {}) {
  return JSON.stringify({
    name: sample.name,
    email: sample.email,
    partial: false,
    answers: sample.answers,
    company_website: '',
    ...extra,
  });
}

describe('owner answer text', () => {
  it('writes a readable Q and A block and marks blanks', () => {
    const text = formatOwnerAnswersText(sample, submittedAt);
    assert.match(text, /Name: Jane Owner/);
    assert.match(text, /Email: jane@gizzmovest.com/);
    assert.match(text, /Submitted: 2026-12-09T06:47:00.000Z/);
    assert.match(text, /Partial: no/);
    assert.match(text, /Q: Can you send shop photos\?\nA: \(no answer\)/);
    assert.match(text, /Q: Garmin Alpha 300 case\nA: Yes\n\nNotes: Only if we make that case\./);
    assert.equal(text.includes('\u2014'), false);
    assert.equal(text.includes('\u2013'), false);
  });

  it('builds the webhook payload with structured answers and the same note', () => {
    const payload = buildOwnerAnswersPayload({ ...sample, email: '', partial: true }, submittedAt);
    assert.equal(payload.source, OWNER_ANSWERS_SOURCE);
    assert.equal(payload.email, '');
    assert.equal(payload.partial, true);
    assert.equal(payload.submitted_at, '2026-12-09T06:47:00.000Z');
    assert.equal(payload.answers.length, 3);
    assert.equal(payload.answers[1]?.answer, '');
    assert.match(payload.text, /Email: \(none\)/);
    assert.match(payload.text, /Partial: yes/);
    assert.equal(payload.note, payload.text);
    assert.equal('company_website' in payload, false);
  });
});

describe('owner answer webhook handler', () => {
  it('posts JSON to the demo lead webhook and does not include the honeypot', async () => {
    let called = 0;
    let sentUrl = '';
    let sentBody = '';
    const result = await handleOwnerAnswersPost({
      raw: postBody(),
      webhookUrl: 'https://example.test/demo-lead',
      now: submittedAt,
      fetchImpl: async (url, init) => {
        called += 1;
        sentUrl = String(url);
        sentBody = String(init?.body ?? '');
        return new Response('ok', { status: 200 });
      },
    });

    assert.equal(result.status, 200);
    assert.deepEqual(result.body, { ok: true });
    assert.equal(called, 1);
    assert.equal(sentUrl, 'https://example.test/demo-lead');
    const payload = JSON.parse(sentBody) as { source: string; note: string; text: string };
    assert.equal(payload.source, OWNER_ANSWERS_SOURCE);
    assert.equal(payload.note, payload.text);
    assert.equal(sentBody.includes('company_website'), false);
    assert.equal(sentBody.includes('example.test'), false);
  });

  it('accepts a honeypot fill without calling the webhook', async () => {
    let called = 0;
    const result = await handleOwnerAnswersPost({
      raw: postBody({ company_website: 'https://spam.example' }),
      webhookUrl: 'https://example.test/demo-lead',
      fetchImpl: async () => {
        called += 1;
        return new Response('ok', { status: 200 });
      },
    });
    assert.equal(result.status, 200);
    assert.deepEqual(result.body, { ok: true });
    assert.equal(called, 0);
  });

  it('returns a clear error when the webhook is unset or fails, without calling out', async () => {
    const missing = await handleOwnerAnswersPost({
      raw: postBody(),
      webhookUrl: '  ',
      fetchImpl: async () => {
        throw new Error('should not fetch');
      },
    });
    assert.equal(missing.status, 502);
    assert.equal(missing.body.ok, false);

    const rejected = await handleOwnerAnswersPost({
      raw: postBody(),
      webhookUrl: 'https://example.test/demo-lead',
      fetchImpl: async () => new Response('no', { status: 500 }),
    });
    assert.equal(rejected.status, 502);

    const thrown = await handleOwnerAnswersPost({
      raw: postBody(),
      webhookUrl: 'https://example.test/demo-lead',
      fetchImpl: async () => {
        throw new Error('down');
      },
    });
    assert.equal(thrown.status, 502);
    if (!thrown.body.ok) {
      assert.equal(thrown.body.error.includes('example.test'), false);
    }
  });

  it('rejects a missing name, a bad email, a non-boolean partial, and an oversized answer', async () => {
    const cases = [
      postBody({ name: '  ' }),
      postBody({ email: 'not-an-email' }),
      postBody({ partial: 'yes' }),
      postBody({
        answers: [{ section: 'Shop', question: 'Q', answer: 'x'.repeat(4_001) }],
      }),
    ];
    for (const raw of cases) {
      const result = await handleOwnerAnswersPost({
        raw,
        webhookUrl: 'https://example.test/demo-lead',
        fetchImpl: async () => {
          throw new Error('should not fetch');
        },
      });
      assert.equal(result.status, 400);
      assert.equal(result.body.ok, false);
    }
  });
});

describe('owner questions page', () => {
  const html = readFileSync(
    new URL('../public/demos-static/gizzmovest/owner-questions.html', import.meta.url),
    'utf8',
  );

  it('is a noindex form with a textarea per question and yes no maybe on proposed pages', () => {
    assert.match(html, /noindex, nofollow/);
    assert.equal(html.includes('oq-line'), false);
    assert.equal(html.includes('owner to confirm'), false);
    assert.equal(html.includes('\u2014'), false);
    assert.equal(html.includes('\u2013'), false);
    assert.equal(/go ?high ?level|highlevel/i.test(html), false);
    assert.match(html, /\/api\/demo-owner-answers/);
    assert.equal(html.match(/<textarea /g)?.length, 78);
    assert.equal(html.match(/<input type="radio"/g)?.length, 42);
    assert.match(html, /name="company_website"/);
    assert.match(html, /gizzmovest-owner-answers/);
  });
});
