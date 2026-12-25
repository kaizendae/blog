import React, { useRef, useState } from 'react';

import siteMetadata from '@/data/siteMetadata';

type SubscriptionState = 'idle' | 'pending' | 'success' | 'error';

const messages: Record<SubscriptionState, string> = {
  idle: '',
  pending: 'Submitting…',
  success: 'You’re subscribed.',
  error: 'We couldn’t complete your subscription. Please try again.',
};

const NewsletterForm = ({ title = 'Get new posts by email' }) => {
  const [state, setState] = useState<SubscriptionState>('idle');
  const pending = useRef(false);
  const subscribed = state === 'success';

  const subscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending.current || subscribed) return;

    const form = e.currentTarget;
    const email = new FormData(form).get('email');
    pending.current = true;
    setState('pending');

    try {
      const res = await fetch(`/api/${siteMetadata.newsletter.provider}`, {
        body: JSON.stringify({ email }),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      });
      if (!res.ok || (await res.json())?.error !== '') {
        setState('error');
        return;
      }
      form.reset();
      setState('success');
    } catch {
      setState('error');
    } finally {
      pending.current = false;
    }
  };

  return (
    <div className='newsletter'>
      <p className='newsletter-title'>{title}</p>
      <form onSubmit={subscribe}>
        <label>
          <span className='sr-only'>Email address</span>
          <input
            autoComplete='email'
            name='email'
            placeholder={subscribed ? 'Subscribed' : 'you@example.com'}
            required
            type='email'
            aria-invalid={state === 'error' || undefined}
            readOnly={state === 'pending'}
            disabled={subscribed}
          />
        </label>
        <button type='submit' disabled={state === 'pending' || subscribed}>
          {subscribed ? 'Subscribed' : 'Subscribe'}
        </button>
      </form>
      <p role='status' className='newsletter-status' data-state={state}>
        {messages[state]}
      </p>
    </div>
  );
};

export default NewsletterForm;

export const BlogNewsletterForm = ({ title }) => (
  <NewsletterForm title={title} />
);
