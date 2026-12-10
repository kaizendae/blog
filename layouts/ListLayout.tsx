import Link from '@/components/Link';
import Pagination from '@/components/Pagination';
import Tag from '@/components/Tag';
import {
  isArabic,
  normalizeSearch,
  postLanguage,
} from '@/lib/utils/postLanguage';
import formatDate from '@/lib/utils/formatDate';
import { ComponentProps, useState } from 'react';
import { PostFrontMatter } from 'types/PostFrontMatter';

interface Props {
  posts: PostFrontMatter[];
  title: string;
  initialDisplayPosts?: PostFrontMatter[];
  pagination?: ComponentProps<typeof Pagination>;
}

export default function ListLayout({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: Props) {
  const [searchValue, setSearchValue] = useState('');
  const query = normalizeSearch(searchValue);
  const filteredBlogPosts = posts.filter(frontMatter => {
    const searchContent = [
      frontMatter.title,
      frontMatter.summary,
      ...frontMatter.tags,
    ].join(' ');
    return normalizeSearch(searchContent).includes(query);
  });

  // If initialDisplayPosts exist, display it if no searchValue is specified
  const displayPosts =
    initialDisplayPosts.length > 0 && !query
      ? initialDisplayPosts
      : filteredBlogPosts;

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
            const { slug, date, title, summary, tags } = frontMatter;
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
                  {tags.length > 0 && (
                    <div className='article-topics'>
                      {tags.map(tag => (
                        <Tag key={tag} text={tag} />
                      ))}
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ul>
        {pagination && pagination.totalPages > 1 && !query && (
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
          />
        )}
      </div>
    </>
  );
}
