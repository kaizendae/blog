import Link from '@/components/Link';
import PageTitle from '@/components/PageTitle';
import SectionContainer from '@/components/SectionContainer';
import { BlogSEO } from '@/components/SEO';
import { isArabic, postLanguage } from '@/lib/utils/postLanguage';
import siteMetadata from '@/data/siteMetadata';
import formatDate from '@/lib/utils/formatDate';
import Comments from '@/components/comments';
import ScrollTopAndComment from '@/components/ScrollTopAndComment';
import { ReactNode } from 'react';
import { PostFrontMatter } from 'types/PostFrontMatter';

interface Props {
  frontMatter: PostFrontMatter;
  children: ReactNode;
  next?: { slug: string; title: string };
  prev?: { slug: string; title: string };
}

export default function PostLayout({
  frontMatter,
  next,
  prev,
  children,
}: Props) {
  const { slug, date, title } = frontMatter;
  const lang = postLanguage(frontMatter);
  const arabic = isArabic(lang);

  return (
    <SectionContainer>
      <BlogSEO url={`${siteMetadata.siteUrl}/blog/${slug}`} {...frontMatter} />
      <ScrollTopAndComment arabic={arabic} />
      <article
        lang={lang}
        dir={arabic ? 'rtl' : 'ltr'}
        className='blog-article fade-in'
      >
        <div>
          <header>
            <div className='space-y-1 border-b border-gray-100 pb-10 text-center dark:border-gray-800'>
              <dl>
                <div>
                  <dt className='sr-only'>
                    {arabic ? 'تاريخ النشر' : 'Published on'}
                  </dt>
                  <dd className='text-base font-medium leading-6 text-gray-500 dark:text-gray-400'>
                    <time dateTime={date} lang='en' dir='ltr'>
                      {formatDate(date)}
                    </time>
                  </dd>
                </div>
              </dl>
              <div>
                <PageTitle>{title}</PageTitle>
              </div>
            </div>
          </header>
          <div
            className='divide-y divide-gray-100 pb-8 dark:divide-gray-800 xl:divide-y-0 '
            style={{ gridTemplateRows: 'auto 1fr' }}
          >
            <div className='divide-y-2 divide-gray-100 dark:divide-gray-800 xl:col-span-3 xl:row-span-2 xl:pb-0'>
              <div className='prose max-w-none pt-10 pb-8 dark:prose-dark'>
                {children}
              </div>
            </div>
            <Comments frontMatter={frontMatter} />
            <footer>
              <div className='flex flex-col text-sm font-medium sm:flex-row sm:justify-between sm:text-base'>
                {prev && (
                  <div className='pt-4 xl:pt-8'>
                    <Link
                      href={`/blog/${prev.slug}`}
                      className='text-primary-500 hover:text-primary-600 dark:hover:text-primary-400'
                    >
                      {arabic ? '→' : '←'} <bdi>{prev.title}</bdi>
                    </Link>
                  </div>
                )}
                {next && (
                  <div className='pt-4 xl:pt-8'>
                    <Link
                      href={`/blog/${next.slug}`}
                      className='text-primary-500 hover:text-primary-600 dark:hover:text-primary-400'
                    >
                      <bdi>{next.title}</bdi> {arabic ? '←' : '→'}
                    </Link>
                  </div>
                )}
              </div>
            </footer>
          </div>
        </div>
      </article>
    </SectionContainer>
  );
}
