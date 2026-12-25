import Link from '@/components/Link';
import Pagination from '@/components/Pagination';
import Tag from '@/components/Tag';
import {
  isArabic,
  normalizeSearch,
  postLanguage,
  postsIn,
} from '@/lib/utils/postLanguage';
import formatDate from '@/lib/utils/formatDate';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { ComponentProps, ReactNode, useState } from 'react';
import { PostFrontMatter } from 'types/PostFrontMatter';

interface Props {
  posts: PostFrontMatter[];
  title: string;
  initialDisplayPosts?: PostFrontMatter[];
  pagination?: ComponentProps<typeof Pagination>;
  children?: ReactNode;
}

export default function ListLayout({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
  children,
}: Props) {
  const [searchValue, setSearchValue] = useState('');
  const query = normalizeSearch(searchValue);

  const { asPath, query: params } = useRouter();
  const path = asPath.split(/[?#]/)[0].replace(/\/page\/\d+$/, '');
  const english = postsIn(posts, false);
  const arabicPosts = postsIn(posts, true);
  const hasBoth = english.length > 0 && arabicPosts.length > 0;
  const showArabic = hasBoth ? params.lang === 'ar' : !english.length;
  const editions = [
    { label: 'English', lang: 'en', href: path, posts: english },
    {
      label: 'الدارجة',
      lang: 'ar-MA',
      href: `${path}?lang=ar`,
      posts: arabicPosts,
    },
  ];

  // A search covers both languages.
  const matches = posts.filter(frontMatter => {
    const searchContent = [
      frontMatter.title,
      frontMatter.summary,
      ...frontMatter.tags,
    ].join(' ');
    return normalizeSearch(searchContent).includes(query);
  });

  let displayPosts: PostFrontMatter[];
  if (query) {
    // List a translated post once, in the chosen language if it matches.
    displayPosts = matches.filter(
      post =>
        isArabic(postLanguage(post)) === showArabic ||
        !matches.some(({ slug }) => slug === post.alternateEdition?.slug),
    );
  } else if (showArabic) displayPosts = arabicPosts;
  else
    displayPosts = initialDisplayPosts.length ? initialDisplayPosts : english;

  return (
    <>
      <div className='archive'>
        <header className='archive-heading'>
          <h1 dir='auto'>{title}</h1>
          <div className='archive-tools'>
            <input
              aria-label='Search articles'
              type='search'
              dir='auto'
              value={searchValue}
              onChange={({ target }) => setSearchValue(target.value)}
              placeholder='Search articles…'
            />
            <Link href='/tags'>Browse tags</Link>
          </div>
          {hasBoth && (
            <nav className='edition-switch' aria-label='Article language'>
              {editions.map(({ label, lang, href, posts }, i) => (
                <NextLink
                  key={lang}
                  href={href}
                  shallow
                  scroll={false}
                  aria-current={showArabic === (i === 1) ? 'true' : undefined}
                >
                  <span lang={lang}>{label}</span> <bdi>{posts.length}</bdi>
                </NextLink>
              ))}
            </nav>
          )}
        </header>
        <p
          role='status'
          className={displayPosts.length ? 'sr-only' : undefined}
        >
          {displayPosts.length
            ? `${displayPosts.length} ${
                displayPosts.length === 1 ? 'article' : 'articles'
              } shown.`
            : 'No articles match your search.'}
        </p>
        <ul className='archive-rows'>
          {displayPosts.map(frontMatter => {
            const { slug, date, title, summary, tags, alternateEdition } =
              frontMatter;
            const lang = postLanguage(frontMatter);
            const arabic = isArabic(lang);
            return (
              <li key={slug}>
                <article lang={lang} dir={arabic ? 'rtl' : 'ltr'}>
                  <header className='archive-entry-heading'>
                    <h2>
                      <Link href={`/blog/${slug}`}>{title}</Link>
                    </h2>
                    <time dateTime={date} lang='en' dir='ltr'>
                      {formatDate(date)}
                    </time>
                  </header>
                  {summary && <p className='archive-summary'>{summary}</p>}
                  {(tags.length > 0 || alternateEdition) && (
                    <div className='article-topics'>
                      {tags.map(tag => (
                        <Tag key={tag} text={tag} />
                      ))}
                      {alternateEdition && (
                        <Link
                          className='edition-link'
                          href={'/blog/' + alternateEdition.slug}
                          hrefLang={alternateEdition.lang}
                          lang={alternateEdition.lang}
                          dir='auto'
                        >
                          {alternateEdition.label}
                        </Link>
                      )}
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ul>
        {pagination && pagination.totalPages > 1 && !query && !showArabic && (
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
          />
        )}
        {children}
      </div>
    </>
  );
}
