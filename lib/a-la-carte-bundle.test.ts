import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { LOCAL_CITATION_CHECKOUT_URL } from '@/data/a-la-carte-services';
import {
  bundleCheckoutUrl,
  parseBundleSlugs,
  summarizeBundle,
} from '@/lib/a-la-carte-bundle';

describe('a la carte bundle totals', () => {
  it('sums due today and monthly recurring without inventing citation maintenance as due now', () => {
    const summary = summarizeBundle([
      'local-citation-campaign',
      'google-ads',
      'technical-setup',
      'website-hosting',
    ]);
    assert.equal(summary.dueToday, 300 + 150 + 400 + 40);
    assert.equal(summary.monthlyNow, 150 + 40);
    assert.equal(summary.citationMaintenanceLater, true);
    assert.equal(summary.includesGoogleAds, true);
    assert.equal(summary.includesSocialAds, false);
  });

  it('ignores unknown or duplicate slugs', () => {
    assert.deepEqual(parseBundleSlugs('["google-ads","google-ads","nope"]'), [
      'google-ads',
    ]);
  });

  it('routes a citation-only bundle to the live citation payment link', () => {
    const previous = process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL;
    delete process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL;
    assert.equal(
      bundleCheckoutUrl(['local-citation-campaign']),
      LOCAL_CITATION_CHECKOUT_URL,
    );
    if (previous === undefined) {
      delete process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL;
    } else {
      process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL = previous;
    }
  });

  it('routes multi-service bundles to the documented slot', () => {
    const previous = process.env.NEXT_PUBLIC_BUNDLE_CHECKOUT_URL;
    delete process.env.NEXT_PUBLIC_BUNDLE_CHECKOUT_URL;
    assert.equal(
      bundleCheckoutUrl(['google-ads', 'social-ads']),
      '/get-started?services=google-ads,social-ads',
    );
    process.env.NEXT_PUBLIC_BUNDLE_CHECKOUT_URL =
      'https://pay.example.test/bundle';
    assert.equal(
      bundleCheckoutUrl(['google-ads']),
      'https://pay.example.test/bundle',
    );
    if (previous === undefined) {
      delete process.env.NEXT_PUBLIC_BUNDLE_CHECKOUT_URL;
    } else {
      process.env.NEXT_PUBLIC_BUNDLE_CHECKOUT_URL = previous;
    }
  });
});
