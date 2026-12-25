import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { pricingPlan } from '@/data/pricing'
import {
  ROI_PRESETS,
  calculateRoi,
  defaultRoiInputs,
  formatBreakEvenJobs,
  inputsFromPreset,
} from '@/lib/roi-calculator'

describe('local lead ROI calculator', () => {
  it('ships Santa Barbara industry presets', () => {
    const labels = ROI_PRESETS.map((preset) => preset.label)
    assert.equal(labels.includes('Home Services / Plumbing & HVAC'), true)
    assert.equal(labels.includes('Med Spa / Dental'), true)
    assert.equal(labels.includes('Auto Repair / Collision'), true)
    assert.equal(labels.includes('Restaurant / Catering'), true)
    assert.equal(labels.includes('Winery / Hospitality'), true)
  })

  it('estimates missed-call leak from the visitor numbers', () => {
    const result = calculateRoi({
      ...defaultRoiInputs(),
      jobValue: 650,
      monthlyInbound: 80,
      missedCallsPerWeek: 6,
      closeRate: 0.35,
      mapsVisibility: 'strong',
      voiceAi: false,
      googleAds: false,
    })
    assert.ok(result.missedCallLeak > 0)
    assert.ok(result.monthlyLeftOnTable >= result.missedCallLeak)
    assert.ok(result.breakEvenJobs < 1)
    assert.equal(
      formatBreakEvenJobs(pricingPlan.monthlyAmount / 650).startsWith('0.'),
      true,
    )
  })

  it('lowers monthly plan cost on annual billing and raises recovery with Voice AI', () => {
    const monthly = calculateRoi({
      ...defaultRoiInputs(),
      billing: 'month',
      voiceAi: false,
    })
    const annual = calculateRoi({
      ...defaultRoiInputs(),
      billing: 'year',
      voiceAi: false,
    })
    const withVoice = calculateRoi({
      ...defaultRoiInputs(),
      billing: 'month',
      voiceAi: true,
    })
    assert.ok(annual.planMonthlyCost < monthly.planMonthlyCost)
    assert.ok(withVoice.recoveredMonthly > monthly.recoveredMonthly)
    assert.ok(withVoice.monthlyPlanAndAddons > monthly.monthlyPlanAndAddons)
  })

  it('does not invent Google Ads jobs unless the visitor enters them', () => {
    const adsOff = calculateRoi({
      ...defaultRoiInputs(),
      googleAds: false,
      extraJobsFromAds: 4,
    })
    const adsOnNoJobs = calculateRoi({
      ...defaultRoiInputs(),
      googleAds: true,
      extraJobsFromAds: 0,
      googleAdsSpend: 300,
    })
    const adsOnWithJobs = calculateRoi({
      ...defaultRoiInputs(),
      googleAds: true,
      extraJobsFromAds: 2,
      googleAdsSpend: 300,
    })
    assert.equal(adsOff.recoveredMonthly, adsOnNoJobs.recoveredMonthly)
    assert.ok(adsOnWithJobs.recoveredMonthly > adsOnNoJobs.recoveredMonthly)
    assert.ok(adsOnNoJobs.monthlyCostWithAdSpend > adsOnNoJobs.monthlyPlanAndAddons)
  })

  it('applies a preset without dropping plan toggles', () => {
    const next = inputsFromPreset(ROI_PRESETS[3], {
      ...defaultRoiInputs(),
      billing: 'year',
      voiceAi: true,
    })
    assert.equal(next.jobValue, ROI_PRESETS[3].jobValue)
    assert.equal(next.billing, 'year')
    assert.equal(next.voiceAi, true)
  })
})
