/** An explicit MDX lang wins for titles that mix scripts. */
export function postLanguage({
  lang,
  title = '',
}: {
  lang?: string;
  title?: string;
}) {
  if (lang) return lang;
  const arabic = title.match(/[\u0620-\u063f\u0641-\u064a\u066e-\u06d3]/g);
  const latin = title.match(/[a-z]/gi);
  return arabic && arabic.length > (latin?.length || 0) ? 'ar' : 'en';
}

export const isArabic = (lang: string) => /^ar(?:-|$)/i.test(lang);

/** Posts written in Arabic, or all the others. */
export const postsIn = <Post extends { lang?: string; title?: string }>(
  posts: Post[],
  arabic: boolean,
) => posts.filter(post => isArabic(postLanguage(post)) === arabic);

export function normalizeSearch(text: string) {
  return (
    text
      .normalize('NFKC')
      .toLowerCase()
      // These Unicode ranges intentionally match individual Arabic marks.
      // eslint-disable-next-line no-misleading-character-class
      .replace(/[\u0610-\u061a\u0640\u064b-\u065f\u0670\u06d6-\u06ed]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .trim()
  );
}
