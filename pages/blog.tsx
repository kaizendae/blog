import fs from 'fs';
import { getAllFilesFrontMatter } from '@/lib/mdx';
import generateRss from '@/lib/generate-rss';
import siteMetadata from '@/data/siteMetadata';
import ListLayout from '@/layouts/ListLayout';
import { PageSEO } from '@/components/SEO';
import { GetStaticProps, InferGetStaticPropsType } from 'next';
import { ComponentProps } from 'react';
import { postsIn } from '@/lib/utils/postLanguage';
import { POSTS_PER_PAGE } from 'config';
import NewsletterForm from '@/components/NewsletterForm';

export const getStaticProps: GetStaticProps<{
  posts: ComponentProps<typeof ListLayout>['posts'];
  initialDisplayPosts: ComponentProps<typeof ListLayout>['initialDisplayPosts'];
  pagination: ComponentProps<typeof ListLayout>['pagination'];
}> = async () => {
  const posts = await getAllFilesFrontMatter('blog');

  if (posts.length > 0) {
    const rss = generateRss(posts);
    fs.writeFileSync('./public/feed.xml', rss);
  }

  // Pages count English posts only. The Arabic list is short and has no pages.
  const englishPosts = postsIn(posts, false);
  const initialDisplayPosts = englishPosts.slice(0, POSTS_PER_PAGE);
  const pagination = {
    currentPage: 1,
    totalPages: Math.ceil(englishPosts.length / POSTS_PER_PAGE),
  };

  return { props: { initialDisplayPosts, posts, pagination } };
};

export default function Blog({
  posts,
  initialDisplayPosts,
  pagination,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <PageSEO
        title={`Writing - ${siteMetadata.author}`}
        description={siteMetadata.description}
      />
      <ListLayout
        posts={posts}
        initialDisplayPosts={initialDisplayPosts}
        pagination={pagination}
        title='Writing'
      >
        {siteMetadata.newsletter?.provider && <NewsletterForm />}
      </ListLayout>
    </>
  );
}
