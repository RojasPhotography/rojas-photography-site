'use client';

import { useState } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

// Name + work email form for our free worksheets. Posts to the given API route,
// shows a "check your inbox" state, and counts the signup as a GA conversion.
export default function AuditSignupForm({
  endpoint,
  idPrefix,
  buttonLabel,
  gaEvent,
  gaLabel,
  successText,
}: {
  endpoint: string;
  idPrefix: string;
  buttonLabel: string;
  gaEvent: string;
  /** Which worksheet / placement, for GA */
  gaLabel: string;
  successText: string;
}) {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus('sending');
    setMessage('');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          company_website: form.get('company_website'),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      setStatus('sent');
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      w.gtag?.('event', gaEvent, { event_category: 'conversion', event_label: gaLabel, value: 3 });
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  if (status === 'sent') {
    return (
      <div className="rounded-2xl bg-white border border-gray-100 p-8" role="status">
        <p className="text-2xl text-[var(--color-text-dark)] mb-2">Check your inbox.</p>
        <p className="text-[var(--color-text-body)] leading-relaxed">{successText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative rounded-2xl bg-white border border-gray-100 p-8 space-y-5">
      <div>
        <label htmlFor={`${idPrefix}-name`} className="block text-sm font-semibold text-[var(--color-text-dark)] mb-2">First name</label>
        <input id={`${idPrefix}-name`} name="name" type="text" autoComplete="given-name" required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-[var(--color-text-dark)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-email`} className="block text-sm font-semibold text-[var(--color-text-dark)] mb-2">Work email</label>
        <input id={`${idPrefix}-email`} name="email" type="email" autoComplete="email" required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-[var(--color-text-dark)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
      </div>
      {/* Honeypot: hidden from people, tempting to bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Company website</label>
        <input id={`${idPrefix}-website`} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={status === 'sending'}
        className="btn-primary w-full px-8 py-4 text-lg font-semibold rounded-full disabled:opacity-60">
        {status === 'sending' ? 'Sending…' : buttonLabel}
      </button>
      {status === 'error' && <p className="text-sm text-red-700" role="alert">{message}</p>}
      <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
        You&apos;ll also get our monthly newsletter. Unsubscribe anytime.
      </p>
    </form>
  );
}
