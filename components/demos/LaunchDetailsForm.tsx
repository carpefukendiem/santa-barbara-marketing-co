'use client'

import { useState } from 'react'
import { telHref } from '@/lib/utils'

const FALLBACK_PHONE = '(805) 307-7600'
const FALLBACK_TEL = telHref(FALLBACK_PHONE)

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export function LaunchDetailsForm() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const honeypot = String(data.get('company_website') ?? '').trim()

    if (honeypot) {
      setFormState('success')
      return
    }

    const businessName = String(data.get('business_name') ?? '').trim()
    const domain = String(data.get('domain') ?? '').trim()
    const tweaks = String(data.get('tweaks') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()

    if (!businessName || !email || !phone) {
      setFormState('error')
      setErrorMessage('Business name, email, and phone are required.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormState('error')
      setErrorMessage('Please enter a valid email address.')
      return
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setFormState('error')
      setErrorMessage('Please enter a valid phone number.')
      return
    }

    setFormState('submitting')
    setErrorMessage('')

    const slug =
      businessName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 100) || 'launch-details'

    const note = [
      `Domain: ${domain || 'Not provided'}`,
      `Tweaks before launch: ${tweaks || 'None listed'}`,
      `Contact email: ${email}`,
    ]
      .join('\n')
      .slice(0, 2000)

    try {
      const res = await fetch('/api/demo-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: businessName,
          phone,
          email,
          best_time: '',
          note,
          business_slug: `launch-details-${slug}`.slice(0, 120),
          business_name: businessName,
          demo_url: typeof window !== 'undefined' ? window.location.href : '/demos/claim/welcome',
          page_url: typeof window !== 'undefined' ? window.location.href : '/demos/claim/welcome',
          form_type: 'launch-details',
          domain,
          tweaks,
          company_website: honeypot,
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
      <div role="status" className="border-l-4 border-ochre bg-cream px-5 py-5">
        <p className="font-display text-2xl tracking-tight text-navy">Got it. Thank you.</p>
        <p className="mt-2 text-base leading-relaxed text-ink-2">
          Your launch details are with our Santa Barbara team. We will follow up by email or phone to
          confirm your domain and any edits before we launch.
        </p>
      </div>
    )
  }

  const submitting = formState === 'submitting'

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
      <div className="cp-grid-2 cp-grid-end">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink">Business name</span>
          <input name="business_name" type="text" autoComplete="organization" required disabled={submitting} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink">
            Domain name and where it is registered (if known)
          </span>
          <input
            name="domain"
            type="text"
            placeholder="e.g. yourbusiness.com, registered at GoDaddy"
            disabled={submitting}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-ink">
          Any text or photo tweaks you want before going live
        </span>
        <textarea name="tweaks" rows={4} disabled={submitting} />
      </label>
      <div className="cp-grid-2 cp-grid-end">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink">Contact email</span>
          <input name="email" type="email" autoComplete="email" required disabled={submitting} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink">Contact phone</span>
          <input name="phone" type="tel" autoComplete="tel" required disabled={submitting} />
        </label>
      </div>
      <label className="absolute left-[-9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <span>Company website</span>
        <input name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      {formState === 'error' ? (
        <p className="text-sm text-tile" role="alert">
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
        className="inline-flex min-h-12 items-center justify-center bg-navy px-6 text-sm font-semibold text-cream"
      >
        {submitting ? 'Sending' : 'Send Launch Details'}
      </button>
    </form>
  )
}
