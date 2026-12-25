import { ReactNode, useEffect, useRef, useState } from 'react';

interface Props {
  children: ReactNode;
}

const Pre = ({ children }: Props) => {
  const preRef = useRef<HTMLPreElement>(null);
  const timerRef = useRef<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const onCopy = async () => {
    const text = preRef.current?.textContent ?? '';
    if (!text) return;

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }

    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      timerRef.current = null;
    }, 2000);
  };

  const copied = status === 'copied';

  return (
    <div className='pre-block'>
      <button
        type='button'
        className='code-copy-button'
        data-copied={copied || undefined}
        aria-label={copied ? 'Code copied' : 'Copy code'}
        onClick={onCopy}
      >
        <svg
          xmlns='http://www.w3.org/2000/svg'
          viewBox='0 0 24 24'
          stroke='currentColor'
          fill='none'
          aria-hidden='true'
        >
          {copied ? (
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'
            />
          ) : (
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'
            />
          )}
        </svg>
      </button>
      <span role='status' className='sr-only'>
        {status === 'copied'
          ? 'Code copied to clipboard.'
          : status === 'failed'
            ? 'Unable to copy code.'
            : ''}
      </span>
      <pre ref={preRef}>{children}</pre>
    </div>
  );
};

export default Pre;
