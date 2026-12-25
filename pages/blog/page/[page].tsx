import { PageSEO } from '@/components/SEO';
import siteMetadata from '@/data/siteMetadata';
import ListLayout from '@/layouts/ListLayout';
import { getAllFilesFrontMatter } from '@/lib/mdx';
import { postsIn } from '@/lib/utils/postLanguage';
import { POSTS_PER_PAGE } from 'config';
import { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from 'next';
import { PostFrontMatter } from 'types/PostFrontMatter';

export const getStaticPaths: GetStaticPaths<{ page: string }> = async () => {
  const totalPosts = postsIn(await getAllFilesFrontMatter('blog'), false);
  const totalPages = Math.ceil(totalPosts.length / POSTS_PER_PAGE);
  const paths = Array.from({ length: totalPages }, (_, i) => ({
    params: { page: (i + 1).toString() },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<{
  posts: PostFrontMatter[];
  initialDisplayPosts: PostFrontMatter[];
  pagination: { currentPage: number; totalPages: number };
}> = async context => {
  const {
    params: { page },
  } = context;
  const posts = await getAllFilesFrontMatter('blog');
  const englishPosts = postsIn(posts, false);
  const pageNumber = parseInt(page as string);
  const initialDisplayPosts = englishPosts.slice(
    POSTS_PER_PAGE * (pageNumber - 1),
    POSTS_PER_PAGE * pageNumber,
  );
  const pagination = {
    currentPage: pageNumber,
    totalPages: Math.ceil(englishPosts.length / POSTS_PER_PAGE),
  };

  return {
    props: {
      posts,
      initialDisplayPosts,
      pagination,
    },
  };
};

export default function PostPage({
  posts,
  initialDisplayPosts,
  pagination,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <PageSEO
        title={`Writing · Page ${pagination.currentPage} · ${siteMetadata.author}`}
        description={siteMetadata.description}
        canonicalUrl={pagination.currentPage === 1 ? '/blog' : undefined}
      />
      <ListLayout
        posts={posts}
        initialDisplayPosts={initialDisplayPosts}
        pagination={pagination}
        title='Writing'
      />
    </>
  );
}
