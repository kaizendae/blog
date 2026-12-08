import React, { useRef, useState } from 'react';

import siteMetadata from '@/data/siteMetadata';

const NewsletterForm = ({ title = 'To not miss future lessons 👇' }) => {
  const inputEl = useRef<HTMLInputElement>(null);
  const [error, setError] = useState(false);
  const [message, setMessage] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await fetch(`/api/${siteMetadata.newsletter.provider}`, {
      body: JSON.stringify({
        email: inputEl.current.value,
      }),
      headers: {
        'Content-Type': 'application/json',
      },
      method: 'POST',
    });

    console.log(res);
    const { error } = await res.json();
    if (error) {
      setError(true);
      setMessage(
        'Your e-mail address is invalid or you are already subscribed!',
      );
      return;
    }

    inputEl.current.value = '';
    setError(false);
    setSubscribed(true);
    setMessage('Successfully! 🎉 You are now subscribed.');
  };

  return (
    <div>
      <div className='pb-1 text-lg font-semibold text-gray-800 dark:text-gray-100'>
        {title}
      </div>
      <form className='flex flex-col sm:flex-row' onSubmit={subscribe}>
        <div>
          <label className='sr-only' htmlFor='email-input'>
            Email address
          </label>
          <input
            autoComplete='email'
            className='w-72 rounded-md px-4 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-neutral-700 dark:bg-black dark:focus:ring-neutral-300'
            id='email-input'
            name='email'
            placeholder={
              subscribed ? "You're subscribed !  🎉" : 'hey@gmail.com'
            }
            ref={inputEl}
            required
            type='email'
            disabled={subscribed}
          />
        </div>
        <div className='mt-2 flex w-full rounded-md shadow-sm sm:mt-0 sm:ml-3'>
          <button
            className={`w-full rounded-md bg-neutral-800 py-2 px-4 font-medium text-white dark:bg-neutral-200 dark:text-neutral-900 sm:py-0 ${
              subscribed
                ? 'cursor-default'
                : 'hover:bg-black dark:hover:bg-white'
            } focus:outline-none focus:ring-2 focus:ring-neutral-700 focus:ring-offset-2 dark:ring-offset-black dark:focus:ring-neutral-300`}
            type='submit'
            disabled={subscribed}
          >
            {subscribed ? 'Thank you!' : 'Get updates'}
          </button>
        </div>
      </form>
      {error && (
        <div
          role='alert'
          className='w-72 pt-2 text-sm font-semibold text-neutral-800 dark:text-neutral-200 sm:w-96'
        >
          {message}
        </div>
      )}
    </div>
  );
};

export default NewsletterForm;

export const BlogNewsletterForm = ({ title }) => (
  <div className='flex items-center justify-center'>
    <div className='bg-gray-100 p-6 dark:bg-gray-800 sm:px-14 sm:py-8'>
      <NewsletterForm title={title} />
    </div>
  </div>
);
