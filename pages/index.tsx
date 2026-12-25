import { MDXLayoutRenderer } from '@/components/MDXComponents';
import { getAllFilesFrontMatter, getFileBySlug } from '@/lib/mdx';
import { careerStart } from '@/data/profile';
import { isArabic, postLanguage } from '@/lib/utils/postLanguage';
import { InferGetStaticPropsType } from 'next';
import { AuthorFrontMatter } from 'types/AuthorFrontMatter';

const RECENT_POSTS = 4;
const PERSONAL_TAGS = new Set([
  'personal',
  'lifestyle',
  'minimalism',
  'wellness',
  'reading',
  'books',
]);

const isPersonalPost = (post: { category?: string; tags?: string[] }) =>
  post.category === 'personal' ||
  (post.tags || []).some(tag => PERSONAL_TAGS.has(tag.toLowerCase()));

export async function getStaticProps() {
  const { mdxSource, frontMatter } = await getFileBySlug<AuthorFrontMatter>(
    'authors',
    ['default'],
  );
  const posts = await getAllFilesFrontMatter('blog');
  const recentPosts = posts
    // Show only technical articles on the landing page; personal essays live in /blog.
    .filter(
      post =>
        !isPersonalPost(post) &&
        !(post.alternateEdition && isArabic(postLanguage(post))),
    )
    .slice(0, RECENT_POSTS)
    .map(post => ({
      title: post.title,
      slug: post.slug,
      date: post.date,
      lang: postLanguage(post),
    }));

  // Computed at build time so the server and browser always agree.
  const yearsOfExperience = Math.floor(
    (Date.now() - Date.parse(careerStart)) / (365.25 * 24 * 60 * 60 * 1000),
  );

  return {
    props: { mdxSource, frontMatter, recentPosts, yearsOfExperience },
  };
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
