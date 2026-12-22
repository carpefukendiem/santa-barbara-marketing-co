import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  LOCAL_CITATION_CHECKOUT_URL,
  checkoutUrlFor,
  aLaCarteServices,
  googleAdsManagement,
  localCitationCampaign,
  resolveCheckoutUrl,
  socialPosting,
} from '@/data/a-la-carte-services';

describe('a la carte checkout slot', () => {
  it('defaults to the live Local Citation Campaign payment link', () => {
    assert.equal(
      LOCAL_CITATION_CHECKOUT_URL,
      'https://link.sbmc.io/payment-link/6b28d5f7a17ab0498e057eee',
    );
    assert.equal(
      resolveCheckoutUrl(undefined, LOCAL_CITATION_CHECKOUT_URL),
      LOCAL_CITATION_CHECKOUT_URL,
    );
    assert.equal(
      resolveCheckoutUrl('   ', LOCAL_CITATION_CHECKOUT_URL),
      LOCAL_CITATION_CHECKOUT_URL,
    );
  });

  it('uses a trimmed env override when present', () => {
    assert.equal(
      resolveCheckoutUrl(
        ' https://pay.example.test/citation ',
        LOCAL_CITATION_CHECKOUT_URL,
      ),
      'https://pay.example.test/citation',
    );
  });

  it('reads the citation checkout slot from env or the live default', () => {
    const previous = process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL;
    delete process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL;
    assert.equal(
      checkoutUrlFor(localCitationCampaign),
      LOCAL_CITATION_CHECKOUT_URL,
    );
    process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL =
      'https://pay.example.test/live';
    assert.equal(
      checkoutUrlFor(localCitationCampaign),
      'https://pay.example.test/live',
    );
    if (previous === undefined) {
      delete process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL;
    } else {
      process.env.NEXT_PUBLIC_CITATION_CHECKOUT_URL = previous;
    }
  });

  it('defaults new à la carte services to the get-started slot', () => {
    const previousAds = process.env.NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_URL;
    const previousPosting = process.env.NEXT_PUBLIC_SOCIAL_POSTING_CHECKOUT_URL;
    delete process.env.NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_URL;
    delete process.env.NEXT_PUBLIC_SOCIAL_POSTING_CHECKOUT_URL;
    assert.equal(
      checkoutUrlFor(googleAdsManagement),
      '/get-started?service=google-ads',
    );
    assert.equal(
      checkoutUrlFor(socialPosting),
      '/get-started?service=social-posting',
    );
    process.env.NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_URL =
      'https://pay.example.test/google-ads';
    assert.equal(
      checkoutUrlFor(googleAdsManagement),
      'https://pay.example.test/google-ads',
    );
    if (previousAds === undefined) {
      delete process.env.NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_URL;
    } else {
      process.env.NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_URL = previousAds;
    }
    if (previousPosting === undefined) {
      delete process.env.NEXT_PUBLIC_SOCIAL_POSTING_CHECKOUT_URL;
    } else {
      process.env.NEXT_PUBLIC_SOCIAL_POSTING_CHECKOUT_URL = previousPosting;
    }
  });

  it('gives every a la carte service a visual path and alt text', () => {
    assert.equal(aLaCarteServices.length, 7);
    for (const service of aLaCarteServices) {
      assert.match(service.visualSrc, /^\/images\/a-la-carte\/.+\.webp$/);
      assert.ok(service.visualAlt.trim().length > 12);
      assert.ok(service.visualTitle.trim().length > 8);
      assert.ok(service.visualLead.trim().length > 20);
    }
  });
});
