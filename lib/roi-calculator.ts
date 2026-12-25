import { ADDONS } from '@/lib/addons'
import { pricingPlan } from '@/data/pricing'
import { ppcManagement } from '@/data/ppc-management'

export const WEEKS_PER_MONTH = 52 / 12

export const JOB_VALUE_MIN = 150
export const JOB_VALUE_MAX = 10000
export const INBOUND_MIN = 10
export const INBOUND_MAX = 400
export const MISSED_WEEK_MIN = 0
export const MISSED_WEEK_MAX = 40
export const CLOSE_RATE_MIN = 0.1
export const CLOSE_RATE_MAX = 0.8

export type MapsVisibility = 'low' | 'partial' | 'strong'
export type BillingInterval = 'month' | 'year'

/**
 * Working assumptions, shown on the page. These are not measured SBMC results.
 * The visitor's own job value, volume, missed calls, and close rate drive the math.
 */
export const ROI_ASSUMPTIONS = {
  mapsGapShare: {
    low: 0.5,
    partial: 0.25,
    strong: 0.08,
  },
  missedCallRecovery: {
    plan: 0.4,
    voiceAi: 0.7,
  },
  mapsRecovery: 0.3,
} as const

export type RoiPresetId =
  | 'home-services'
  | 'med-spa-dental'
  | 'auto-repair'
  | 'restaurant'
  | 'winery-hospitality'

export type RoiPreset = {
  id: RoiPresetId
  label: string
  jobValue: number
  monthlyInbound: number
  missedCallsPerWeek: number
  closeRate: number
  mapsVisibility: MapsVisibility
}

export const ROI_PRESETS: readonly RoiPreset[] = [
  {
    id: 'home-services',
    label: 'Home Services / Plumbing & HVAC',
    jobValue: 650,
    monthlyInbound: 80,
    missedCallsPerWeek: 6,
    closeRate: 0.35,
    mapsVisibility: 'partial',
  },
  {
    id: 'med-spa-dental',
    label: 'Med Spa / Dental',
    jobValue: 450,
    monthlyInbound: 60,
    missedCallsPerWeek: 4,
    closeRate: 0.4,
    mapsVisibility: 'partial',
  },
  {
    id: 'auto-repair',
    label: 'Auto Repair / Collision',
    jobValue: 900,
    monthlyInbound: 70,
    missedCallsPerWeek: 5,
    closeRate: 0.45,
    mapsVisibility: 'partial',
  },
  {
    id: 'restaurant',
    label: 'Restaurant / Catering',
    jobValue: 180,
    monthlyInbound: 120,
    missedCallsPerWeek: 8,
    closeRate: 0.5,
    mapsVisibility: 'low',
  },
  {
    id: 'winery-hospitality',
    label: 'Winery / Hospitality',
    jobValue: 220,
    monthlyInbound: 90,
    missedCallsPerWeek: 5,
    closeRate: 0.3,
    mapsVisibility: 'partial',
  },
]

export type RoiInputs = {
  jobValue: number
  monthlyInbound: number
  missedCallsPerWeek: number
  closeRate: number
  mapsVisibility: MapsVisibility
  billing: BillingInterval
  voiceAi: boolean
  googleAds: boolean
  googleAdsSpend: number
  extraJobsFromAds: number
}

export type RoiResult = {
  missedCallsPerMonth: number
  answeredCallsPerMonth: number
  missedCallLeak: number
  mapsLeak: number
  monthlyLeftOnTable: number
  planMonthlyCost: number
  addonMonthlyCost: number
  monthlyPlanAndAddons: number
  monthlyCostWithAdSpend: number
  breakEvenJobs: number
  recoveredMonthly: number
  annualRecovered: number
  annualPlanCost: number
  annualNetUpside: number
  mapsGapShare: number
  missedCallRecovery: number
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

export function defaultRoiInputs(): RoiInputs {
  const preset = ROI_PRESETS[0]
  if (!preset) {
    throw new Error('ROI_PRESETS must include at least one industry preset')
  }
  return {
    jobValue: preset.jobValue,
    monthlyInbound: preset.monthlyInbound,
    missedCallsPerWeek: preset.missedCallsPerWeek,
    closeRate: preset.closeRate,
    mapsVisibility: preset.mapsVisibility,
    billing: 'month',
    voiceAi: false,
    googleAds: false,
    googleAdsSpend: ppcManagement.minAdBudgetMonthly,
    extraJobsFromAds: 0,
  }
}

export function inputsFromPreset(preset: RoiPreset, current: RoiInputs): RoiInputs {
  return {
    ...current,
    jobValue: preset.jobValue,
    monthlyInbound: preset.monthlyInbound,
    missedCallsPerWeek: preset.missedCallsPerWeek,
    closeRate: preset.closeRate,
    mapsVisibility: preset.mapsVisibility,
  }
}

export function planMonthlyCost(billing: BillingInterval): number {
  return billing === 'year'
    ? pricingPlan.annualAmount / 12
    : pricingPlan.monthlyAmount
}

export function annualPlanCost(billing: BillingInterval): number {
  return billing === 'year'
    ? pricingPlan.annualAmount
    : pricingPlan.monthlyAmount * 12
}

export function calculateRoi(raw: RoiInputs): RoiResult {
  const jobValue = Math.max(JOB_VALUE_MIN, Number.isFinite(raw.jobValue) ? raw.jobValue : JOB_VALUE_MIN)
  const monthlyInbound = Math.max(
    1,
    Number.isFinite(raw.monthlyInbound) ? raw.monthlyInbound : INBOUND_MIN,
  )
  const missedCallsPerWeek = Math.max(
    MISSED_WEEK_MIN,
    Number.isFinite(raw.missedCallsPerWeek)
      ? raw.missedCallsPerWeek
      : MISSED_WEEK_MIN,
  )
  const closeRate = clamp(raw.closeRate, CLOSE_RATE_MIN, CLOSE_RATE_MAX)
  const mapsGapShare = ROI_ASSUMPTIONS.mapsGapShare[raw.mapsVisibility]
  const missedCallRecovery = raw.voiceAi
    ? ROI_ASSUMPTIONS.missedCallRecovery.voiceAi
    : ROI_ASSUMPTIONS.missedCallRecovery.plan

  const missedCallsPerMonth = Math.min(
    monthlyInbound,
    missedCallsPerWeek * WEEKS_PER_MONTH,
  )
  const answeredCallsPerMonth = Math.max(0, monthlyInbound - missedCallsPerMonth)
  const missedCallLeak = missedCallsPerMonth * closeRate * jobValue
  const mapsLeak = monthlyInbound * mapsGapShare * closeRate * jobValue
  const monthlyLeftOnTable = missedCallLeak + mapsLeak

  const planCost = planMonthlyCost(raw.billing)
  const addonMonthlyCost =
    (raw.voiceAi ? ADDONS.voice_ai.monthlyAmount : 0) +
    (raw.googleAds ? ppcManagement.monthlyAmount : 0)
  const monthlyPlanAndAddons = planCost + addonMonthlyCost
  const adSpend = raw.googleAds
    ? Math.max(0, raw.googleAdsSpend)
    : 0
  const monthlyCostWithAdSpend = monthlyPlanAndAddons + adSpend
  const breakEvenJobs = jobValue > 0 ? monthlyPlanAndAddons / jobValue : 0

  const extraJobs = raw.googleAds ? Math.max(0, raw.extraJobsFromAds) : 0
  const recoveredMonthly =
    missedCallLeak * missedCallRecovery +
    mapsLeak * ROI_ASSUMPTIONS.mapsRecovery +
    extraJobs * jobValue
  const annualRecovered = recoveredMonthly * 12
  const annualCost =
    annualPlanCost(raw.billing) + addonMonthlyCost * 12 + adSpend * 12
  const annualNetUpside = annualRecovered - annualCost

  return {
    missedCallsPerMonth,
    answeredCallsPerMonth,
    missedCallLeak,
    mapsLeak,
    monthlyLeftOnTable,
    planMonthlyCost: planCost,
    addonMonthlyCost,
    monthlyPlanAndAddons,
    monthlyCostWithAdSpend,
    breakEvenJobs,
    recoveredMonthly,
    annualRecovered,
    annualPlanCost: annualCost,
    annualNetUpside,
    mapsGapShare,
    missedCallRecovery,
  }
}

export function formatRoiMoney(amount: number): string {
  const rounded = Math.round(amount)
  const abs = Math.abs(rounded)
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(abs)
  return rounded < 0 ? `-${formatted}` : formatted
}

export function formatBreakEvenJobs(jobs: number): string {
  if (!Number.isFinite(jobs) || jobs <= 0) return '0'
  if (jobs < 1) return jobs.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')
  if (jobs < 10) return jobs.toFixed(1).replace(/\.0$/, '')
  return String(Math.round(jobs))
}
