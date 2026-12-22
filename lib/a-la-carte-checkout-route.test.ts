import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { POST } from '@/app/api/checkout/a-la-carte/route';

describe('a la carte checkout route validation', () => {
  it('returns 400 for an unknown slug', async () => {
    const response = await POST(
      new Request('http://localhost/api/checkout/a-la-carte', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serviceSlugs: ['not-a-service'] }),
      }),
    );
    assert.equal(response.status, 400);
    const payload = (await response.json()) as { ok?: boolean };
    assert.equal(payload.ok, false);
  });

  it('returns 400 for an empty slug list', async () => {
    const response = await POST(
      new Request('http://localhost/api/checkout/a-la-carte', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serviceSlugs: [] }),
      }),
    );
    assert.equal(response.status, 400);
  });

  it('keeps a citation-only request on the live payment link', async () => {
    const previous = process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL;
    delete process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL;
    const response = await POST(
      new Request('http://localhost/api/checkout/a-la-carte', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serviceSlugs: ['local-citation-campaign'] }),
      }),
    );
    if (previous === undefined) {
      delete process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL;
    } else {
      process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL = previous;
    }
    assert.equal(response.status, 200);
    const payload = (await response.json()) as {
      ok?: boolean;
      url?: string;
      mode?: string;
    };
    assert.equal(payload.ok, true);
    assert.equal(payload.mode, 'citation');
    assert.equal(
      payload.url,
      'https://link.sbmc.io/payment-link/6b28d5f7a17ab0498e057eee',
    );
  });
});
