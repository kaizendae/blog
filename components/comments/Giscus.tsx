import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import siteMetadata from '@/data/siteMetadata';

const config = siteMetadata.comment.giscusConfig;

export default function Giscus() {
  const [loaded, setLoaded] = useState(false);
  const commentsRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const commentsTheme =
    config.themeURL ||
    (resolvedTheme === 'dark' ? config.darkTheme : config.theme);

  useEffect(() => {
    if (!loaded) return;
    const container = commentsRef.current;
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.dataset.repo = config.repo;
    script.dataset.repoId = config.repositoryId;
    script.dataset.category = config.category;
    script.dataset.categoryId = config.categoryId;
    script.dataset.mapping = config.mapping;
    script.dataset.reactionsEnabled = config.reactions;
    script.dataset.emitMetadata = config.metadata;
    script.dataset.theme = commentsTheme;
    script.crossOrigin = 'anonymous';
    script.async = true;
    container.appendChild(script);
    return () => container.replaceChildren();
  }, [loaded, commentsTheme]);

  return (
    <div className='pt-6 pb-6 text-center text-gray-700 dark:text-gray-300'>
      {!loaded && (
        <button type='button' onClick={() => setLoaded(true)}>
          Load Comments
        </button>
      )}
      <div className='giscus' ref={commentsRef} />
    </div>
  );
}
