export type PostFrontMatter = {
  title: string;
  lang?: string;
  alternateEdition?: { lang: string; slug: string; label: string };
  date: string;
  tags: string[];
  lastmod?: string;
  draft?: boolean;
  summary?: string;
  excerpt?: string;
  images?: string[];
  socialImage?: string;
  authors?: string[];
  layout?: string;
  readingTime: any;
  canonicalUrl?: string;
  slug: string;
  fileName: string;
};
