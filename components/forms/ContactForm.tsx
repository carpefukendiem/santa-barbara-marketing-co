'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/Button';
import { FormField, Honeypot, inputClass } from '@/components/forms/FormField';
import { FormStatus } from '@/components/forms/FormStatus';
import { contactSchema, type ContactInput } from '@/lib/schemas';
import { track, trackGa4 } from '@/lib/analytics';
import { recordMarketingEvent } from '@/lib/analytics/beacon';
import { readClientAttribution } from '@/lib/attribution';
import { LEAD_UNDELIVERED_MESSAGE } from '@/lib/leadDelivery';
import { shouldTrackLeadConversion } from '@/lib/leadResponse';

const INTEREST_OPTIONS: Array<{ value: ContactInput['interest']; label: string }> = [
  { value: 'digital', label: 'Digital marketing' },
  { value: 'print', label: 'Print & apparel' },
  { value: 'both', label: 'Both' },
  { value: 'unsure', label: 'Not sure' },
];

export function ContactForm() {
  const pathname = usePathname();
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      businessName: '',
      phone: '',
      message: '',
      interest: 'unsure',
      pagePath: pathname,
      company_website: '',
      startedAt: 0,
    },
  });

  async function onSubmit(values: ContactInput) {
    setStatus('idle');
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          pagePath: pathname,
          attribution: readClientAttribution(),
        }),
      });
      const json = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; discarded?: boolean }
        | null;
      if (!response.ok || !json?.ok) {
        setError(json?.error || LEAD_UNDELIVERED_MESSAGE);
        setStatus('error');
        return;
      }
      setStatus('success');
      if (!shouldTrackLeadConversion(json)) {
        return;
      }
      track('lead_submit', { page: pathname, interest: values.interest });
      recordMarketingEvent('form_submit', { form_name: 'contact' });
      trackGa4('generate_lead', {
        form_name: pathname === '/book-a-call' ? 'book_a_call' : 'contact',
      });
    } catch {
      setError(LEAD_UNDELIVERED_MESSAGE);
      setStatus('error');
    }
  }

  if (status === 'success') {
    return <FormStatus state="success" />;
  }

  const submitting = form.formState.isSubmitting;

  return (
    <form
      data-form="contact"
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="relative space-y-5"
      onFocusCapture={() => {
        if (!form.getValues('startedAt')) {
          form.setValue('startedAt', Date.now());
        }
      }}
    >
      {status === 'error' ? <FormStatus state="error" error={error} /> : null}
      <Honeypot inputProps={form.register('company_website')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="name" label="Name" required error={form.formState.errors.name?.message}>
          <input id="name" data-form-step="details" data-form-step-index="1" className={inputClass} autoComplete="name" {...form.register('name')} aria-invalid={Boolean(form.formState.errors.name)} />
        </FormField>
        <FormField id="email" label="Email" required error={form.formState.errors.email?.message}>
          <input id="email" data-form-step="details" data-form-step-index="1" type="email" className={inputClass} autoComplete="email" {...form.register('email')} aria-invalid={Boolean(form.formState.errors.email)} />
        </FormField>
        <FormField id="businessName" label="Business name" required error={form.formState.errors.businessName?.message}>
          <input id="businessName" data-form-step="details" data-form-step-index="1" className={inputClass} {...form.register('businessName')} />
        </FormField>
        <FormField id="phone" label="Phone" error={form.formState.errors.phone?.message}>
          <input id="phone" data-form-step="details" data-form-step-index="1" type="tel" className={inputClass} autoComplete="tel" {...form.register('phone')} />
        </FormField>
      </div>
      <FormField id="interest" label="What do you need?" error={form.formState.errors.interest?.message}>
        <select id="interest" data-form-step="need" data-form-step-index="2" className={inputClass} {...form.register('interest')}>
          {INTEREST_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </FormField>
      <FormField id="message" label="Message" required error={form.formState.errors.message?.message}>
        <textarea id="message" data-form-step="message" data-form-step-index="3" rows={5} className={inputClass} {...form.register('message')} />
      </FormField>
      <Button type="submit" disabled={submitting} aria-busy={submitting}>
        {submitting ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  );
}
