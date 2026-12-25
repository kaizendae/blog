import Script from 'next/script';

import siteMetadata from '@/data/siteMetadata';

const UmamiScript = () => {
  return (
    <Script
      strategy='afterInteractive'
      data-website-id={siteMetadata.analytics.umamiWebsiteId}
      src='https://cloud.umami.is/script.js'
    />
  );
};

export default UmamiScript;
