import { escape } from '@/lib/utils/htmlEscaper';

import movedPosts from '@/data/movedPosts';
import siteMetadata from '@/data/siteMetadata';
import { PostFrontMatter } from 'types/PostFrontMatter';

// The id of an article must never change, even if its address does.
const feedId = (slug: string) =>
  Object.entries(movedPosts).find(([, to]) => to === slug)?.[0] || slug;

const generateRssItem = (post: PostFrontMatter) => `
  <item>
    <guid>${siteMetadata.siteUrl}/blog/${feedId(post.slug)}</guid>
    <title>${escape(post.title)}</title>
    <link>${siteMetadata.siteUrl}/blog/${post.slug}</link>
    ${post.summary ? `<description>${escape(post.summary)}</description>` : ''}
    <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    <author>${siteMetadata.email} (${siteMetadata.author})</author>
    ${
      post.tags?.length
        ? post.tags.map(t => `<category>${escape(t)}</category>`).join('')
        : ''
    }
  </item>
`;

const generateRss = (posts: PostFrontMatter[], page = 'feed.xml') =>
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(siteMetadata.title)}</title>
    <link>${siteMetadata.siteUrl}/blog</link>
    <description>${escape(siteMetadata.description)}</description>
    <language>${siteMetadata.language}</language>
    <managingEditor>${siteMetadata.email} (${
      siteMetadata.author
    })</managingEditor>
    <webMaster>${siteMetadata.email} (${siteMetadata.author})</webMaster>
    ${
      posts[0]?.date
        ? `<lastBuildDate>${new Date(posts[0].date).toUTCString()}</lastBuildDate>`
        : ''
    }
    <atom:link href="${
      siteMetadata.siteUrl
    }/${page}" rel="self" type="application/rss+xml"/>
    ${posts.map(generateRssItem).join('')}
  </channel>
</rss>
`;

export default generateRss;
