import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { isDiscardedLeadResponse, shouldTrackLeadConversion } from '@/lib/leadResponse';

describe('lead conversion analytics guard', () => {
  it('skips analytics when the lead response is discarded', () => {
    assert.equal(isDiscardedLeadResponse({ ok: true, discarded: true }), true);
    assert.equal(shouldTrackLeadConversion({ ok: true, discarded: true }), false);
  });

  it('keeps analytics for a normal successful submit', () => {
    assert.equal(isDiscardedLeadResponse({ ok: true }), false);
    assert.equal(shouldTrackLeadConversion({ ok: true }), true);
    assert.equal(shouldTrackLeadConversion({ ok: true, discarded: false }), true);
    assert.equal(shouldTrackLeadConversion(null), true);
  });
});
