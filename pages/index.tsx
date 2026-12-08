import { MDXLayoutRenderer } from '@/components/MDXComponents';
import { getAllFilesFrontMatter, getFileBySlug } from '@/lib/mdx';
import { InferGetStaticPropsType } from 'next';
import { AuthorFrontMatter } from 'types/AuthorFrontMatter';

const selectedSlugs = [
  'a-good-Site-Reliability-Engineer-takes-notes',
  'kubestronaut',
  'CKS',
  'quick-guide-to-gitops',
];

export async function getStaticProps() {
  const { mdxSource, frontMatter } = await getFileBySlug<AuthorFrontMatter>(
    'authors',
    ['default'],
  );
  const posts = await getAllFilesFrontMatter('blog');
  const selectedPosts = selectedSlugs.flatMap(slug => {
    const post = posts.find(item => item.slug === slug);
    if (!post) return [];
    return [
      {
        title: post.title,
        slug,
        date: post.date,
        lang: post.lang || 'en',
        excerpt: post.excerpt || post.summary || '',
      },
    ];
  });
  return { props: { mdxSource, frontMatter, selectedPosts } };
}

export default function Home(
  props: InferGetStaticPropsType<typeof getStaticProps>,
) {
  return (
    <MDXLayoutRenderer
      layout={props.frontMatter.layout || 'AuthorLayout'}
      {...props}
    />
  );
}
