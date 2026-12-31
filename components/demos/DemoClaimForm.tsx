'use client'

import { useState } from 'react'
import { recordMarketingEvent } from '@/lib/analytics/beacon'
import { readClientAttribution } from '@/lib/attribution'
import { shouldTrackLeadConversion } from '@/lib/leadResponse'
import { telHref } from '@/lib/utils'

const FALLBACK_PHONE = '(805) 307-7600'
const FALLBACK_TEL = telHref(FALLBACK_PHONE)

type FormState = 'idle' | 'submitting' | 'success' | 'error'

type DemoClaimFormProps = {
  businessSlug: string
  businessName: string
  /** False when the page was opened without a demo slug and name. */
  hasDemo?: boolean
}

export function DemoClaimForm({ businessSlug, businessName, hasDemo = true }: DemoClaimFormProps) {
  const [formState, setFormState] = useState<FormState>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    if (String(data.get('company_website') ?? '').trim()) {
      setFormState('success')
      return
    }

    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const bestTime = String(data.get('best_time') ?? '').trim()
    const note = String(data.get('note') ?? '').trim()

    if (!name || !phone) {
      setFormState('error')
      setErrorMessage('Name and phone are required.')
      return
    }

    if (!businessSlug || !businessName) {
      setFormState('error')
      setErrorMessage(`Couldn't send. Call or text ${FALLBACK_PHONE}.`)
      return
    }

    setFormState('submitting')
    setErrorMessage('')

    const demoUrl = !hasDemo
      ? ''
      : typeof window !== 'undefined'
        ? `${window.location.origin}/demos/${businessSlug}`
        : `/demos/${businessSlug}`

    try {
      const res = await fetch('/api/demo-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          best_time: bestTime,
          note,
          business_slug: businessSlug,
          business_name: businessName,
          demo_url: demoUrl,
          company_website: String(data.get('company_website') ?? ''),
          ...readClientAttribution(),
        }),
      })

      if (!res.ok) {
        setFormState('error')
        setErrorMessage(`Couldn't send. Call or text ${FALLBACK_PHONE}.`)
        return
      }

      const json = (await res.json().catch(() => null)) as
        | { ok?: boolean; discarded?: boolean }
        | null
      if (shouldTrackLeadConversion(json)) {
        recordMarketingEvent('form_submit', { form_name: 'demo_claim' })
      }
      setFormState('success')
    } catch {
      setFormState('error')
      setErrorMessage(`Couldn't send. Call or text ${FALLBACK_PHONE}.`)
    }
  }

  if (formState === 'success') {
    return (
      <p className="text-base text-ink" role="status">
        Thanks, we&apos;ll reach out soon.
      </p>
    )
  }

  const submitting = formState === 'submitting'

  return (
    <form data-form="demo_claim" className="space-y-4" onSubmit={onSubmit} noValidate>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-ink">Name</span>
        <input
          data-form-step="details"
          data-form-step-index="1"
          name="name"
          type="text"
          autoComplete="name"
          required
          disabled={submitting}
          className="w-full rounded-md border border-line bg-white px-3 py-3 text-base text-ink"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-ink">Phone</span>
        <input
          data-form-step="phone"
          data-form-step-index="2"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          disabled={submitting}
          className="w-full rounded-md border border-line bg-white px-3 py-3 text-base text-ink"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-ink">Best time to reach you</span>
        <select
          data-form-step="timing"
          data-form-step-index="3"
          name="best_time"
          disabled={submitting}
          defaultValue=""
          className="w-full rounded-md border border-line bg-white px-3 py-3 text-base text-ink"
        >
          <option value="">Select</option>
          <option value="Morning">Morning</option>
          <option value="Afternoon">Afternoon</option>
          <option value="Evening">Evening</option>
          <option value="Anytime">Anytime</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-ink">Note (optional)</span>
        <textarea
          name="note"
          rows={3}
          disabled={submitting}
          className="w-full rounded-md border border-line bg-white px-3 py-3 text-base text-ink"
        />
      </label>
      <label className="absolute left-[-9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <span>Company website</span>
        <input name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      {formState === 'error' ? (
        <p className="text-sm text-ink" role="alert">
          {errorMessage} <a href={FALLBACK_TEL}>{FALLBACK_PHONE}</a>
        </p>
      ) : null}
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-12 items-center justify-center rounded-md bg-navy px-5 text-sm font-semibold text-cream"
      >
        {submitting ? 'Sending' : 'Send'}
      </button>
    </form>
  )
}
