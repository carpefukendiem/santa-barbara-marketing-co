'use client'

import { useState } from 'react'
import { telHref } from '@/lib/utils'

const FALLBACK_PHONE = '(805) 307-7600'
const FALLBACK_TEL = telHref(FALLBACK_PHONE)

type FormState = 'idle' | 'submitting' | 'success' | 'error'

type DemoClaimFormProps = {
  businessSlug: string
  businessName: string
}

export function DemoClaimForm({ businessSlug, businessName }: DemoClaimFormProps) {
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
    const email = String(data.get('email') ?? '').trim()
    const bestTime = String(data.get('best_time') ?? '').trim()
    const note = String(data.get('note') ?? '').trim()

    if (!name || !phone) {
      setFormState('error')
      setErrorMessage('Name and phone are required.')
      return
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormState('error')
      setErrorMessage('Please enter a valid email address.')
      return
    }

    if (!businessSlug || !businessName) {
      setFormState('error')
      setErrorMessage("Couldn't send.")
      return
    }

    setFormState('submitting')
    setErrorMessage('')

    const demoUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/demos/${businessSlug}`
        : `/demos/${businessSlug}`

    try {
      const res = await fetch('/api/demo-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          best_time: bestTime,
          note,
          business_slug: businessSlug,
          business_name: businessName,
          demo_url: demoUrl,
          page_url: typeof window !== 'undefined' ? window.location.href : demoUrl,
          form_type: 'demo-claim',
          company_website: String(data.get('company_website') ?? ''),
        }),
      })

      if (!res.ok) {
        setFormState('error')
        setErrorMessage("Couldn't send.")
        return
      }

      setFormState('success')
    } catch {
      setFormState('error')
      setErrorMessage("Couldn't send.")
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
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-ink">Name</span>
        <input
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
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          disabled={submitting}
          className="w-full rounded-md border border-line bg-white px-3 py-3 text-base text-ink"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-ink">Email (optional)</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          disabled={submitting}
          className="w-full rounded-md border border-line bg-white px-3 py-3 text-base text-ink"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-ink">Best time to reach you</span>
        <select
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
          {errorMessage}
          {errorMessage.includes(FALLBACK_PHONE) ? null : (
            <>
              {' '}
              <a href={FALLBACK_TEL}>{FALLBACK_PHONE}</a>
            </>
          )}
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
