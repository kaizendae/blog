import React, { useRef, useState } from 'react';

import siteMetadata from '@/data/siteMetadata';

type SubscriptionState = 'idle' | 'pending' | 'success' | 'error';

const messages: Record<SubscriptionState, string> = {
  idle: '',
  pending: 'Submitting…',
  success: 'You’re subscribed.',
  error: 'We couldn’t complete your subscription. Please try again.',
};

const NewsletterForm = ({ title = 'To not miss future lessons 👇' }) => {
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
    <div className='min-w-0 max-w-full'>
      <div className='pb-1 text-lg font-semibold text-gray-800 dark:text-gray-100'>
        {title}
      </div>
      <form className='flex flex-col sm:flex-row' onSubmit={subscribe}>
        <label className='min-w-0'>
          <span className='sr-only'>Email address</span>
          <input
            autoComplete='email'
            className='w-72 max-w-full rounded-md px-4 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-neutral-700 dark:bg-black dark:focus:ring-neutral-300'
            name='email'
            placeholder={subscribed ? 'Subscribed' : 'hey@gmail.com'}
            required
            type='email'
            readOnly={state === 'pending'}
            disabled={subscribed}
          />
        </label>
        <div className='mt-2 flex rounded-md shadow-sm sm:mt-0 sm:ml-3'>
          <button
            className='w-full rounded-md bg-neutral-800 py-2 px-4 font-medium text-white hover:bg-black focus:outline-none focus:ring-2 focus:ring-neutral-700 focus:ring-offset-2 disabled:cursor-default dark:bg-neutral-200 dark:text-neutral-900 dark:ring-offset-black dark:hover:bg-white dark:focus:ring-neutral-300 sm:py-0'
            type='submit'
            disabled={state === 'pending' || subscribed}
          >
            {subscribed ? 'Thank you!' : 'Get updates'}
          </button>
        </div>
      </form>
      <div
        role='status'
        className='max-w-sm text-sm font-semibold text-neutral-800 dark:text-neutral-200'
      >
        {messages[state]}
      </div>
    </div>
  );
};

export default NewsletterForm;

export const BlogNewsletterForm = ({ title }) => (
  <div className='flex items-center justify-center'>
    <div className='min-w-0 max-w-full bg-gray-100 p-6 dark:bg-gray-800 sm:px-14 sm:py-8'>
      <NewsletterForm title={title} />
    </div>
  </div>
);
