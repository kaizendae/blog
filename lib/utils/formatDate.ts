import siteMetadata from '@/data/siteMetadata';

const formatDate = (date: string, locale = siteMetadata.locale) => {
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  const now = new Date(date).toLocaleDateString(locale, options);

  return now;
};

export default formatDate;
