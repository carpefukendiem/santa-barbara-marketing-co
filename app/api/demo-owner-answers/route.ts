import { NextResponse } from 'next/server';
import { clientIp, rateLimit } from '@/lib/rateLimit';
import { handleOwnerAnswersPost, OWNER_ANSWERS_MAX_BODY } from '@/lib/owner-answers';

export const runtime = 'nodejs';

/**
 * Owner questionnaire for the GizzMoVest demo.
 * Upserts the contact in the active SBMC CRM sub-account and writes a full-detail note.
 */
export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  if (!rateLimit(`demo-owner-answers:${ip}`)) {
    return NextResponse.json(
      { ok: false, error: 'Too many submissions. Try again shortly.' },
      { status: 429 },
    );
  }

  const declared = request.headers.get('content-length');
  if (declared && Number(declared) > OWNER_ANSWERS_MAX_BODY) {
    return NextResponse.json(
      { ok: false, error: 'That is too long to send. Shorten a few answers and try again.' },
      { status: 413 },
    );
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  const result = await handleOwnerAnswersPost({ raw });
  return NextResponse.json(result.body, { status: result.status });
}
