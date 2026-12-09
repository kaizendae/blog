import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import siteMetadata from '@/data/siteMetadata';

const config = siteMetadata.comment.utterancesConfig;

export default function Utterances({ issueTerm }: { issueTerm: string }) {
  const [loaded, setLoaded] = useState(false);
  const commentsRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const commentsTheme =
    resolvedTheme === 'dark'
      ? config.darkTheme || 'github-dark'
      : config.theme || 'github-light';

  useEffect(() => {
    if (!loaded) return;
    const container = commentsRef.current;
    const script = document.createElement('script');
    script.src = 'https://utteranc.es/client.js';
    script.setAttribute('repo', config.repo);
    script.setAttribute('issue-term', issueTerm);
    if (config.label) script.setAttribute('label', config.label);
    script.setAttribute('theme', commentsTheme);
    script.crossOrigin = 'anonymous';
    script.async = true;
    container.appendChild(script);
    return () => container.replaceChildren();
  }, [loaded, commentsTheme, issueTerm]);

  return (
    <div className='pt-6 pb-6 text-center text-gray-700 dark:text-gray-300'>
      {!loaded && (
        <button type='button' onClick={() => setLoaded(true)}>
          Load Comments
        </button>
      )}
      <div className='utterances-frame relative' ref={commentsRef} />
    </div>
  );
}
