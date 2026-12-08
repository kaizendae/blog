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
        {!filteredBlogPosts.length && (
          <p role='status'>No articles match your search.</p>
        )}
        <ul className='archive-rows'>
          {displayPosts.map(frontMatter => {
            const { slug, date, title, summary, tags } = frontMatter;
            const lang = postLanguage(frontMatter);
            const arabic = isArabic(lang);
            return (
              <li key={slug} className='py-4'>
                <article
                  lang={lang}
                  dir={arabic ? 'rtl' : 'ltr'}
                  className='space-y-2 xl:grid xl:grid-cols-4 xl:items-baseline xl:space-y-0'
                >
                  <dl>
                    <dt className='sr-only'>
                      {arabic ? 'تاريخ النشر' : 'Published on'}
                    </dt>
                    <dd className='text-base font-medium leading-6 text-gray-500 dark:text-gray-400'>
                      <time dateTime={date}>{formatDate(date, lang)}</time>
                    </dd>
                  </dl>
                  <div className='space-y-3 xl:col-span-3'>
                    <div>
                      <h2 className='text-2xl font-bold leading-8 tracking-tight'>
                        <Link
                          href={`/blog/${slug}`}
                          className='text-gray-900 dark:text-gray-100'
                        >
                          {title}
                        </Link>
                      </h2>
                      <div className='flex flex-wrap'>
                        {tags.map(tag => (
                          <Tag key={tag} text={tag} />
                        ))}
                      </div>
                    </div>
                    <div className='prose max-w-none text-gray-500 dark:text-gray-400'>
                      {summary}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
      {pagination && pagination.totalPages > 1 && !query && (
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
        />
      )}
    </>
  );
}
