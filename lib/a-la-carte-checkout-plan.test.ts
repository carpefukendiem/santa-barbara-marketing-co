import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  CITATION_BUNDLE_NOTE,
  buildALaCarteCheckoutPlan,
  validateALaCarteServiceSlugs,
} from '@/lib/a-la-carte-checkout';

describe('a la carte checkout plan', () => {
  it('rejects empty or unknown slugs', () => {
    assert.equal(validateALaCarteServiceSlugs([]).ok, false);
    assert.equal(validateALaCarteServiceSlugs(['not-a-service']).ok, false);
    assert.equal(validateALaCarteServiceSlugs('google-ads').ok, false);
  });

  it('deduplicates valid slugs', () => {
    const result = validateALaCarteServiceSlugs([
      'google-ads',
      'google-ads',
      'website-hosting',
    ]);
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.deepEqual(result.slugs, ['google-ads', 'website-hosting']);
    }
  });

  it('uses payment mode for one-time-only bundles', () => {
    const plan = buildALaCarteCheckoutPlan([
      'local-seo-technical-optimization',
      'technical-setup',
    ]);
    assert.equal(plan.kind, 'stripe');
    if (plan.kind !== 'stripe') return;
    assert.equal(plan.mode, 'payment');
    assert.equal(plan.lineItems.length, 2);
    assert.equal(plan.lineItems[0]?.price_data.unit_amount, 50000);
    assert.equal(plan.lineItems[1]?.price_data.unit_amount, 40000);
    assert.equal(plan.lineItems[0]?.price_data.recurring, undefined);
  });

  it('uses subscription mode for recurring or mixed bundles', () => {
    const recurring = buildALaCarteCheckoutPlan(['google-ads', 'social-ads']);
    assert.equal(recurring.kind, 'stripe');
    if (recurring.kind === 'stripe') {
      assert.equal(recurring.mode, 'subscription');
      assert.equal(recurring.lineItems[0]?.price_data.recurring?.interval, 'month');
    }

    const mixed = buildALaCarteCheckoutPlan([
      'website-hosting',
      'technical-setup',
    ]);
    assert.equal(mixed.kind, 'stripe');
    if (mixed.kind === 'stripe') {
      assert.equal(mixed.mode, 'subscription');
      const hosting = mixed.lineItems.find(
        (item) => item.price_data.product_data.name === 'Website Hosting',
      );
      const setup = mixed.lineItems.find(
        (item) => item.price_data.product_data.name === 'Technical Setup (The Works)',
      );
      assert.equal(hosting?.price_data.recurring?.interval, 'month');
      assert.equal(setup?.price_data.recurring, undefined);
      assert.equal(setup?.price_data.unit_amount, 40000);
    }
  });

  it('charges citation as a $300 one-time item when bundled with other services', () => {
    const plan = buildALaCarteCheckoutPlan([
      'local-citation-campaign',
      'google-ads',
    ]);
    assert.equal(plan.kind, 'stripe');
    if (plan.kind !== 'stripe') return;
    assert.equal(plan.mode, 'subscription');
    assert.equal(plan.metadata.citation_maintenance_day91, 'true');
    const citation = plan.lineItems.find(
      (item) => item.price_data.product_data.name === 'Local Citation Campaign',
    );
    assert.equal(citation?.price_data.unit_amount, 30000);
    assert.equal(citation?.price_data.recurring, undefined);
    assert.equal(citation?.price_data.product_data.description, CITATION_BUNDLE_NOTE);
  });

  it('keeps a citation-only checkout on the live payment link', () => {
    const plan = buildALaCarteCheckoutPlan(['local-citation-campaign']);
    assert.equal(plan.kind, 'citation-link');
  });
});
