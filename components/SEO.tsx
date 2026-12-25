import Head from 'next/head';
import { useRouter } from 'next/router';
import siteMetadata from '@/data/siteMetadata';
import { isArabic } from '@/lib/utils/postLanguage';
import { AuthorFrontMatter } from 'types/AuthorFrontMatter';
import { PostFrontMatter } from 'types/PostFrontMatter';

const absoluteUrl = (path: string) => new URL(path, siteMetadata.siteUrl).href;

const isSocialCard = (url: string) => url.includes('/static/social/');

interface CommonSEOProps {
  title: string;
  description: string;
  ogType: string;
  ogImage:
    | string
    | {
        '@type': string;
        url: string;
      }[];
  twImage: string;
  canonicalUrl?: string;
  locale?: string;
}

const CommonSEO = ({
  title,
  description,
  ogType,
  ogImage,
  twImage,
  canonicalUrl,
  locale = 'en_US',
}: CommonSEOProps) => {
  const { asPath } = useRouter();
  const pageUrl = absoluteUrl(asPath.split(/[?#]/, 1)[0]);
  const primaryImage = Array.isArray(ogImage) ? ogImage[0]?.url : ogImage;
  const hasSocialDimensions = Boolean(
    primaryImage && isSocialCard(primaryImage),
  );

  return (
    <Head>
      <title>{title}</title>
      <meta name='robots' content='follow, index' />
      <meta name='description' content={description} />
      <meta property='og:url' content={pageUrl} />
      <meta property='og:type' content={ogType} />
      <meta property='og:locale' content={locale} />
      <meta property='og:site_name' content={siteMetadata.title} />
      <meta property='og:description' content={description} />
      <meta property='og:title' content={title} />
      {Array.isArray(ogImage) ? (
        ogImage.map(({ url }) => (
          <meta property='og:image' content={url} key={url} />
        ))
      ) : (
        <meta property='og:image' content={ogImage} key={ogImage} />
      )}
      {hasSocialDimensions && <meta property='og:image:width' content='1200' />}
      {hasSocialDimensions && <meta property='og:image:height' content='630' />}
      <meta property='og:image:alt' content={title} />
      <meta name='twitter:card' content='summary_large_image' />
      <meta
        name='twitter:site'
        content={'@' + new URL(siteMetadata.twitter).pathname.split('/')[1]}
      />
      <meta name='twitter:title' content={title} />
      <meta name='twitter:description' content={description} />
      <meta name='twitter:image' content={twImage} />
      <link
        rel='canonical'
        href={canonicalUrl ? absoluteUrl(canonicalUrl) : pageUrl}
      />
    </Head>
  );
};

interface PageSEOProps {
  title: string;
  description: string;
  imageUrl?: string;
  canonicalUrl?: string;
}

export const PageSEO = ({
  title,
  description,
  imageUrl,
  canonicalUrl,
}: PageSEOProps) => {
  const image = absoluteUrl(imageUrl?.trim() || siteMetadata.socialBanner);

  return (
    <CommonSEO
      title={title}
      description={description}
      ogType='website'
      ogImage={image}
      twImage={image}
      canonicalUrl={canonicalUrl}
    />
  );
};

export const TagSEO = ({ title, description }: PageSEOProps) => {
  const image = absoluteUrl(siteMetadata.socialBanner);
  const router = useRouter();
  return (
    <>
      <CommonSEO
        title={title}
        description={description}
        ogType='website'
        ogImage={image}
        twImage={image}
      />
      <Head>
        <link
          rel='alternate'
          type='application/rss+xml'
          title={`${description} - RSS feed`}
          href={absoluteUrl(router.asPath.split(/[?#]/, 1)[0] + '/feed.xml')}
        />
      </Head>
    </>
  );
};

interface BlogSeoProps extends PostFrontMatter {
  authorDetails?: AuthorFrontMatter[];
  url: string;
}

export const BlogSEO = ({
  authorDetails,
  title,
  summary,
  date,
  lastmod,
  url,
  images = [],
  socialImage,
  lang = 'en',
  alternateEdition,
  canonicalUrl,
}: BlogSeoProps) => {
  const publishedAt = date ? new Date(date).toISOString() : undefined;
  const modifiedAt =
    lastmod || date ? new Date(lastmod || date).toISOString() : undefined;
  const paths = (typeof images === 'string' ? [images] : images)
    .map(path => path.trim())
    .filter(Boolean);
  const featuredImages = (
    paths.length ? paths : [socialImage || siteMetadata.socialBanner]
  ).map(path => ({
    '@type': 'ImageObject',
    url: absoluteUrl(path),
  }));

  let authorList;
  if (authorDetails) {
    authorList = authorDetails.map(author => {
      return {
        '@type': 'Person',
        name: author.name,
      };
    });
  } else {
    authorList = {
      '@type': 'Person',
      name: siteMetadata.author,
    };
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    headline: title,
    inLanguage: lang,
    image: featuredImages,
    ...(publishedAt ? { datePublished: publishedAt } : {}),
    ...(modifiedAt ? { dateModified: modifiedAt } : {}),
    author: authorList,
    publisher: {
      '@type': 'Organization',
      name: siteMetadata.author,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl(siteMetadata.siteLogo),
      },
    },
    description: summary,
  };

  const twImageUrl = featuredImages[0].url;
  const locale = isArabic(lang) ? 'ar_MA' : 'en_US';

  return (
    <>
      <CommonSEO
        title={title}
        description={summary}
        ogType='article'
        ogImage={featuredImages}
        twImage={twImageUrl}
        canonicalUrl={canonicalUrl}
        locale={locale}
      />
      <Head>
        {alternateEdition && (
          <link rel='alternate' hrefLang={lang} href={url} />
        )}
        {alternateEdition && (
          <link
            rel='alternate'
            hrefLang={alternateEdition.lang}
            href={absoluteUrl('/blog/' + alternateEdition.slug)}
          />
        )}
        {publishedAt && (
          <meta property='article:published_time' content={publishedAt} />
        )}
        {lastmod && modifiedAt && (
          <meta property='article:modified_time' content={modifiedAt} />
        )}
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
      </Head>
    </>
  );
};
