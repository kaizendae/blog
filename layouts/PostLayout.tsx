import Comments from '@/components/comments';
import Link from '@/components/Link';
import ScrollTopAndComment from '@/components/ScrollTopAndComment';
import { BlogSEO } from '@/components/SEO';
import Share from '@/components/Share';
import Tag from '@/components/Tag';
import TOCInline from '@/components/TOCInline';
import ViewCounter from '@/components/ViewCounter';
import { isArabic, postLanguage } from '@/lib/utils/postLanguage';
import formatDate from '@/lib/utils/formatDate';
import siteMetadata from '@/data/siteMetadata';
import { ReactNode } from 'react';
import { AuthorFrontMatter } from 'types/AuthorFrontMatter';
import { PostFrontMatter } from 'types/PostFrontMatter';
import { Toc } from 'types/Toc';

interface Props {
  frontMatter: PostFrontMatter;
  authorDetails: AuthorFrontMatter[];
  next?: { slug: string; title: string };
  prev?: { slug: string; title: string };
  toc?: Toc;
  children: ReactNode;
}

export default function PostLayout({
  frontMatter,
  authorDetails,
  next,
  prev,
  toc = [],
  children,
}: Props) {
  const {
    slug,
    fileName,
    date,
    title,
    tags,
    readingTime,
    images,
    alternateEdition,
  } = frontMatter;
  const lang = postLanguage(frontMatter);
  const arabic = isArabic(lang);
  const url = new URL(
    '/blog/' + slug,
    siteMetadata.siteUrl || 'https://www.kaizendae.com',
  ).href;
  const repo = siteMetadata.siteRepo || 'https://github.com/kaizendae/blog';
  const minutes = Math.ceil(readingTime?.minutes || 0);
  const adjacent = [
    { post: prev, label: arabic ? 'المقال السابق' : 'Previous article' },
    { post: next, label: arabic ? 'المقال التالي' : 'Next article' },
  ].filter(({ post }) => post && post.slug !== alternateEdition?.slug);

  return (
    <>
      <BlogSEO url={url} authorDetails={authorDetails} {...frontMatter} />
      <ScrollTopAndComment arabic={arabic} />
      <article
        lang={lang}
        dir={arabic ? 'rtl' : 'ltr'}
        className='blog-article reading-page'
      >
        <header className='reading-head'>
          <div className='reading-route'>
            <Link href={arabic ? '/blog?lang=ar' : '/blog'}>
              {arabic ? 'جميع المقالات' : 'All writing'}
            </Link>
            {alternateEdition && (
              <Link
                className='edition-link'
                href={'/blog/' + alternateEdition.slug}
                hrefLang={alternateEdition.lang}
                lang={alternateEdition.lang}
                dir='auto'
                rel='alternate'
              >
                {alternateEdition.label}
              </Link>
            )}
          </div>
          <h1>{title}</h1>
          <div className='reading-byline'>
            {authorDetails.map(author => (
              <span key={author.name}>
                {author.twitter ? (
                  <Link href={author.twitter}>
                    <bdi>{author.name}</bdi>
                  </Link>
                ) : (
                  <bdi>{author.name}</bdi>
                )}
              </span>
            ))}
            <time dateTime={date} lang='en' dir='ltr'>
              {formatDate(date)}
            </time>
            {minutes > 0 && (
              <span>
                {arabic
                  ? new Intl.NumberFormat(lang, {
                      style: 'unit',
                      unit: 'minute',
                      unitDisplay: 'long',
                    }).format(minutes) + ' للقراءة'
                  : readingTime.text}
              </span>
            )}
            <ViewCounter slug={slug} track />
          </div>
        </header>
        {toc.length > 0 && (
          <nav
            className='reading-contents'
            aria-label={arabic ? 'فهرس المقال' : 'Table of contents'}
          >
            <details>
              <summary>{arabic ? 'فهرس المقال' : 'Table of contents'}</summary>
              <TOCInline toc={toc} />
            </details>
          </nav>
        )}
        {images?.[0] && (
          <img src={images[0]} alt='' className='reading-banner' />
        )}
        <div className='reading-copy prose max-w-none dark:prose-dark'>
          {children}
        </div>
        <footer className='reading-foot'>
          {tags?.length > 0 && (
            <div className='article-topics'>
              {tags.map(tag => (
                <Tag key={tag} text={tag} />
              ))}
            </div>
          )}
          <div className='reading-share'>
            <span className='reading-share-label'>
              {arabic ? 'شارك المقال' : 'Share this article'}
            </span>
            <Share title={title} url={url} />
          </div>
          {adjacent.map(({ post, label }) => (
            <div className='reading-neighbor' key={post.slug}>
              <span>{label}</span>
              <Link href={'/blog/' + post.slug}>
                <bdi>{post.title}</bdi>
              </Link>
            </div>
          ))}
          <div className='reading-actions'>
            <Link href={arabic ? '/blog?lang=ar' : '/blog'}>
              {arabic ? 'جميع المقالات' : 'All writing'}
            </Link>
            <Link href={repo + '/blob/master/data/blog/' + fileName}>
              {arabic ? 'المصدر على GitHub' : 'View source'}
            </Link>
            <Link
              href={
                'https://mobile.twitter.com/search?q=' + encodeURIComponent(url)
              }
              rel='nofollow'
            >
              {arabic ? 'النقاش على تويتر' : 'Discuss on Twitter'}
            </Link>
          </div>
        </footer>
        <Comments frontMatter={frontMatter} />
      </article>
    </>
  );
}
