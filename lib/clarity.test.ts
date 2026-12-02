import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  CLARITY_PROJECT_ID,
  clarityBootstrapScript,
  clarityVariantLabel,
} from '@/lib/clarity';

describe('clarity', () => {
  it('maps rendered homepage variants to Clarity labels', () => {
    assert.equal(clarityVariantLabel('a'), 'A');
    assert.equal(clarityVariantLabel('b'), 'B');
  });

  it('bootstraps the public project tag and queues early calls', () => {
    const script = clarityBootstrapScript();
    assert.match(script, /www\.clarity\.ms\/tag\//);
    assert.match(script, new RegExp(CLARITY_PROJECT_ID));
    assert.match(script, /c\[a\]\.q=c\[a\]\.q\|\|\[\]/);
    assert.equal(CLARITY_PROJECT_ID, 'zmyfjnl4aa');
  });
});
