'use client'

import { useId, useMemo, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { ADDONS } from '@/lib/addons'
import { pricingPlan } from '@/data/pricing'
import { ppcManagement } from '@/data/ppc-management'
import {
  CLOSE_RATE_MAX,
  CLOSE_RATE_MIN,
  INBOUND_MAX,
  INBOUND_MIN,
  JOB_VALUE_MAX,
  JOB_VALUE_MIN,
  MISSED_WEEK_MAX,
  MISSED_WEEK_MIN,
  ROI_ASSUMPTIONS,
  ROI_PRESETS,
  calculateRoi,
  defaultRoiInputs,
  formatBreakEvenJobs,
  formatRoiMoney,
  inputsFromPreset,
  type BillingInterval,
  type MapsVisibility,
  type RoiInputs,
  type RoiPresetId,
} from '@/lib/roi-calculator'
import styles from './roi-calculator.module.css'

function parseNumber(raw: string, fallback: number): number {
  const value = Number(raw.replace(/,/g, ''))
  return Number.isFinite(value) ? value : fallback
}

function percent(value: number): string {
  return `${Math.round(value * 100)}%`
}

export function LocalLeadRoiCalculator() {
  const baseId = useId()
  const [presetId, setPresetId] = useState<RoiPresetId | 'custom'>('home-services')
  const [inputs, setInputs] = useState<RoiInputs>(defaultRoiInputs)
  const result = useMemo(() => calculateRoi(inputs), [inputs])

  const maxBar = Math.max(
    result.monthlyLeftOnTable,
    result.monthlyPlanAndAddons,
    result.recoveredMonthly,
    1,
  )

  function update<K extends keyof RoiInputs>(key: K, value: RoiInputs[K]) {
    setPresetId('custom')
    setInputs((current) => ({ ...current, [key]: value }))
  }

  function applyPreset(id: RoiPresetId) {
    const preset = ROI_PRESETS.find((item) => item.id === id)
    if (!preset) return
    setPresetId(id)
    setInputs((current) => inputsFromPreset(preset, current))
  }

  return (
    <div className={styles.shell}>
      <div className={styles.mobileLive} aria-live="polite">
        <strong>{formatRoiMoney(result.monthlyLeftOnTable)}</strong>
        <span>
          Estimated monthly revenue left on the table. Break-even:{' '}
          {formatBreakEvenJobs(result.breakEvenJobs)} jobs. Annual net upside:{' '}
          {formatRoiMoney(result.annualNetUpside)}.
        </span>
      </div>
      <form
        className={styles.panel}
        onSubmit={(event) => event.preventDefault()}
        noValidate
      >
        <p className={styles.kicker}>Your numbers</p>
        <p className={styles.hint}>
          Start with a Santa Barbara industry preset, then move the sliders.
          Every figure on the right is an interactive estimate from the numbers
          you enter.
        </p>

        <div className={styles.presets} role="group" aria-label="Industry presets">
          {ROI_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`${styles.preset} ${presetId === preset.id ? styles.presetActive : ''}`}
              aria-pressed={presetId === preset.id}
              onClick={() => applyPreset(preset.id)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <label className={styles.label} htmlFor={`${baseId}-job`}>
              Average job or customer value
            </label>
            <input
              id={`${baseId}-job`}
              className={styles.number}
              type="number"
              inputMode="decimal"
              min={JOB_VALUE_MIN}
              max={JOB_VALUE_MAX}
              step={10}
              value={inputs.jobValue}
              onChange={(event) =>
                update('jobValue', parseNumber(event.target.value, inputs.jobValue))
              }
            />
          </div>
          <input
            className={styles.slider}
            type="range"
            min={JOB_VALUE_MIN}
            max={JOB_VALUE_MAX}
            step={10}
            value={Math.min(JOB_VALUE_MAX, Math.max(JOB_VALUE_MIN, inputs.jobValue))}
            aria-label="Average job or customer value slider"
            onChange={(event) => update('jobValue', Number(event.target.value))}
          />
          <p className={styles.hint}>From $150 to $10,000 and up. Type a higher number if a job is larger.</p>
        </div>

        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <label className={styles.label} htmlFor={`${baseId}-inbound`}>
              Monthly inbound calls and quote requests
            </label>
            <input
              id={`${baseId}-inbound`}
              className={styles.number}
              type="number"
              inputMode="numeric"
              min={INBOUND_MIN}
              max={INBOUND_MAX}
              step={1}
              value={inputs.monthlyInbound}
              onChange={(event) =>
                update(
                  'monthlyInbound',
                  parseNumber(event.target.value, inputs.monthlyInbound),
                )
              }
            />
          </div>
          <input
            className={styles.slider}
            type="range"
            min={INBOUND_MIN}
            max={INBOUND_MAX}
            step={1}
            value={Math.min(INBOUND_MAX, Math.max(INBOUND_MIN, inputs.monthlyInbound))}
            aria-label="Monthly inbound calls and quote requests slider"
            onChange={(event) => update('monthlyInbound', Number(event.target.value))}
          />
        </div>

        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <label className={styles.label} htmlFor={`${baseId}-missed`}>
              Estimated missed calls per week
            </label>
            <input
              id={`${baseId}-missed`}
              className={styles.number}
              type="number"
              inputMode="numeric"
              min={MISSED_WEEK_MIN}
              max={MISSED_WEEK_MAX}
              step={1}
              value={inputs.missedCallsPerWeek}
              onChange={(event) =>
                update(
                  'missedCallsPerWeek',
                  parseNumber(event.target.value, inputs.missedCallsPerWeek),
                )
              }
            />
          </div>
          <input
            className={styles.slider}
            type="range"
            min={MISSED_WEEK_MIN}
            max={MISSED_WEEK_MAX}
            step={1}
            value={Math.min(
              MISSED_WEEK_MAX,
              Math.max(MISSED_WEEK_MIN, inputs.missedCallsPerWeek),
            )}
            aria-label="Estimated missed calls per week slider"
            onChange={(event) =>
              update('missedCallsPerWeek', Number(event.target.value))
            }
          />
        </div>

        <div className={styles.field}>
          <div className={styles.fieldHead}>
            <label className={styles.label} htmlFor={`${baseId}-close`}>
              Close rate on answered leads
            </label>
            <input
              id={`${baseId}-close`}
              className={styles.number}
              type="number"
              inputMode="decimal"
              min={Math.round(CLOSE_RATE_MIN * 100)}
              max={Math.round(CLOSE_RATE_MAX * 100)}
              step={1}
              value={Math.round(inputs.closeRate * 100)}
              onChange={(event) =>
                update(
                  'closeRate',
                  parseNumber(event.target.value, inputs.closeRate * 100) / 100,
                )
              }
            />
          </div>
          <input
            className={styles.slider}
            type="range"
            min={Math.round(CLOSE_RATE_MIN * 100)}
            max={Math.round(CLOSE_RATE_MAX * 100)}
            step={1}
            value={Math.round(inputs.closeRate * 100)}
            aria-label="Close rate on answered leads slider"
            onChange={(event) => update('closeRate', Number(event.target.value) / 100)}
          />
          <p className={styles.hint}>
            Share of answered calls or quote requests that become a job. Currently{' '}
            {percent(inputs.closeRate)}.
          </p>
        </div>

        <div className={styles.field}>
          <p className={styles.label} id={`${baseId}-maps`}>
            Maps visibility today
          </p>
          <div
            className={styles.segment}
            role="group"
            aria-labelledby={`${baseId}-maps`}
          >
            {(
              [
                ['low', 'Hard to find'],
                ['partial', 'Sometimes showing'],
                ['strong', 'Usually in the pack'],
              ] as Array<[MapsVisibility, string]>
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={`${styles.segmentBtn} ${inputs.mapsVisibility === value ? styles.segmentBtnActive : ''}`}
                aria-pressed={inputs.mapsVisibility === value}
                onClick={() => update('mapsVisibility', value)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className={styles.hint}>
            Used only to estimate demand left on the table when the listing is
            hard to find. This is a working assumption, not a ranking report.
          </p>
        </div>

        <div className={styles.field}>
          <p className={styles.label} id={`${baseId}-plan`}>
            Plan
          </p>
          <div className={styles.planRow} role="group" aria-labelledby={`${baseId}-plan`}>
            {(
              [
                ['month', `The Local Lead Plan, $${pricingPlan.monthlyAmount}/mo`],
                [
                  'year',
                  `Annual, $${pricingPlan.annualAmount.toLocaleString('en-US')}/yr, saves 2 months`,
                ],
              ] as Array<[BillingInterval, string]>
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={`${styles.planBtn} ${inputs.billing === value ? styles.planBtnActive : ''}`}
                aria-pressed={inputs.billing === value}
                onClick={() => update('billing', value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.field}>
          <p className={styles.label}>Optional add-ons</p>
          <div className={styles.toggleRow}>
            <button
              type="button"
              className={`${styles.toggle} ${inputs.voiceAi ? styles.toggleOn : ''}`}
              aria-pressed={inputs.voiceAi}
              onClick={() => update('voiceAi', !inputs.voiceAi)}
            >
              <span>Voice AI</span>
              <span>${ADDONS.voice_ai.monthlyAmount}/mo</span>
            </button>
            <button
              type="button"
              className={`${styles.toggle} ${inputs.googleAds ? styles.toggleOn : ''}`}
              aria-pressed={inputs.googleAds}
              onClick={() => update('googleAds', !inputs.googleAds)}
            >
              <span>Google Ads management</span>
              <span>${ppcManagement.monthlyAmount}/mo</span>
            </button>
          </div>
          {inputs.googleAds ? (
            <div className={styles.field}>
              <div className={styles.fieldHead}>
                <label className={styles.label} htmlFor={`${baseId}-spend`}>
                  Monthly Google ad spend
                </label>
                <input
                  id={`${baseId}-spend`}
                  className={styles.number}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step={10}
                  value={inputs.googleAdsSpend}
                  onChange={(event) =>
                    update(
                      'googleAdsSpend',
                      parseNumber(event.target.value, inputs.googleAdsSpend),
                    )
                  }
                />
              </div>
              <div className={styles.fieldHead} style={{ marginTop: '0.9rem' }}>
                <label className={styles.label} htmlFor={`${baseId}-ads-jobs`}>
                  Extra jobs you expect ads to add
                </label>
                <input
                  id={`${baseId}-ads-jobs`}
                  className={styles.number}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step={1}
                  value={inputs.extraJobsFromAds}
                  onChange={(event) =>
                    update(
                      'extraJobsFromAds',
                      parseNumber(event.target.value, inputs.extraJobsFromAds),
                    )
                  }
                />
              </div>
              <p className={styles.hint}>
                Ad spend is paid to Google, with a $
                {ppcManagement.minAdBudgetMonthly}/mo minimum. Extra jobs stay at
                zero unless you enter your own expectation. We do not invent an
                ads result.
              </p>
            </div>
          ) : null}
        </div>

        <p className={styles.assumptions}>
          Recovery assumptions, shown so the math is inspectable: missed-call
          text-back on the plan is modeled at{' '}
          {percent(ROI_ASSUMPTIONS.missedCallRecovery.plan)} of missed-call
          revenue, Voice AI at {percent(ROI_ASSUMPTIONS.missedCallRecovery.voiceAi)},
          and Maps work at {percent(ROI_ASSUMPTIONS.mapsRecovery)} of the
          visibility gap. These are calculator assumptions, not a promise.
        </p>
      </form>

      <aside className={styles.result} aria-live="polite">
        <p className={styles.kicker}>Live estimate</p>
        <div className={styles.metricGrid}>
          <div className={styles.metric}>
            <p className={styles.metricValue}>
              {formatRoiMoney(result.monthlyLeftOnTable)}
            </p>
            <p className={styles.metricLabel}>
              Estimated monthly revenue left on the table from missed calls and
              unranked Maps visibility.
            </p>
          </div>
          <div className={styles.metric}>
            <p className={styles.metricValue}>
              {formatBreakEvenJobs(result.breakEvenJobs)}
            </p>
            <p className={styles.metricLabel}>
              Break-even jobs per month to pay for The Local Lead Plan
              {inputs.voiceAi || inputs.googleAds ? ' and the add-ons you selected' : ''}
              . Often less than 1 job when the average ticket is above the monthly
              fee.
            </p>
          </div>
          <div className={styles.metric}>
            <p className={styles.metricValue}>
              {formatRoiMoney(result.annualNetUpside)}
            </p>
            <p className={styles.metricLabel}>
              Estimated annual net upside after plan cost, selected add-ons, and
              any ad spend you entered. This is an estimate from your own
              numbers.
            </p>
          </div>
        </div>

        <div className={styles.bars} aria-hidden="true">
          <div className={styles.barRow}>
            <div className={styles.barMeta}>
              <span>Left on the table</span>
              <span>{formatRoiMoney(result.monthlyLeftOnTable)}</span>
            </div>
            <div className={styles.track}>
              <div
                className={`${styles.fill} ${styles.fillLeak}`}
                style={{ width: `${(result.monthlyLeftOnTable / maxBar) * 100}%` }}
              />
            </div>
          </div>
          <div className={styles.barRow}>
            <div className={styles.barMeta}>
              <span>Modeled monthly recovery</span>
              <span>{formatRoiMoney(result.recoveredMonthly)}</span>
            </div>
            <div className={styles.track}>
              <div
                className={styles.fill}
                style={{ width: `${(result.recoveredMonthly / maxBar) * 100}%` }}
              />
            </div>
          </div>
          <div className={styles.barRow}>
            <div className={styles.barMeta}>
              <span>Plan and selected add-ons</span>
              <span>{formatRoiMoney(result.monthlyPlanAndAddons)}</span>
            </div>
            <div className={styles.track}>
              <div
                className={`${styles.fill} ${styles.fillCost}`}
                style={{
                  width: `${(result.monthlyPlanAndAddons / maxBar) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        <p className={styles.note}>
          Missed-call leak {formatRoiMoney(result.missedCallLeak)} plus Maps gap{' '}
          {formatRoiMoney(result.mapsLeak)}. About{' '}
          {result.missedCallsPerMonth.toFixed(1)} missed calls a month at your
          close rate. Cancel anytime with 30-day written notice.
        </p>

        <div className={styles.ctaRow}>
          <Button href="/get-started">Get started</Button>
          <Button href="/book-a-call" variant="ghost" tone="dark">
            Schedule a call
          </Button>
        </div>
      </aside>
    </div>
  )
}
