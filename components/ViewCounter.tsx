import { useEffect, useState } from 'react';

interface ViewCounterProps {
  slug: string;
  track?: boolean;
}

export default function ViewCounter({ slug, track = false }: ViewCounterProps) {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    fetch(`/api/views/${encodeURIComponent(slug)}`, {
      method: track ? 'POST' : 'GET',
    })
      .then(res => (res.ok ? res.json() : null))
      .then((data: { views?: number | null } | null) => {
        if (active && typeof data?.views === 'number') {
          setViews(data.views);
        }
      })
      .catch(() => {
        // Ignore transient network errors for non-critical view counts.
      });

    return () => {
      active = false;
    };
  }, [slug, track]);

  if (views === null) {
    return null;
  }

  const formatted = new Intl.NumberFormat('en-US').format(views);

  return (
    <span lang='en' dir='ltr'>
      {formatted} {views === 1 ? 'view' : 'views'}
    </span>
  );
}
