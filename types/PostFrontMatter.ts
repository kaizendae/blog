export type PostFrontMatter = {
  title: string;
  lang?: string;
  alternateEdition?: { lang: string; slug: string; label: string };
  date: string;
  tags: string[];
  category?: 'technical' | 'personal';
  lastmod?: string;
  draft?: boolean;
  summary?: string;
  excerpt?: string;
  images?: string[];
  socialImage?: string;
  authors?: string[];
  layout?: string;
  readingTime: {
    text: string;
    minutes: number;
    time: number;
    words: number;
  };
  canonicalUrl?: string;
  slug: string;
  fileName: string;
};
