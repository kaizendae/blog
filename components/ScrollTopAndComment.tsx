import { commentsEnabled } from '@/lib/utils/commentsEnabled';
import { useEffect, useState } from 'react';

const ScrollTopAndComment = ({ arabic = false }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleWindowScroll = () => {
      const next = window.scrollY > 50;
      setShow(prev => (prev === next ? prev : next));
    };

    handleWindowScroll();
    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleWindowScroll);
  }, []);

  return (
    <div className='floating-actions' data-visible={show || undefined}>
      {commentsEnabled && (
        <a
          aria-label={arabic ? 'انتقل إلى التعليقات' : 'Go to comments'}
          href='#comment'
        >
          <svg aria-hidden='true' viewBox='0 0 20 20' fill='currentColor'>
            <path
              fillRule='evenodd'
              d='M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z'
              clipRule='evenodd'
            />
          </svg>
        </a>
      )}
      <a aria-label={arabic ? 'العودة إلى الأعلى' : 'Back to top'} href='#top'>
        <svg aria-hidden='true' viewBox='0 0 20 20' fill='currentColor'>
          <path
            fillRule='evenodd'
            d='M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z'
            clipRule='evenodd'
          />
        </svg>
      </a>
    </div>
  );
};

export default ScrollTopAndComment;
