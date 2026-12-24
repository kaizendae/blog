import { MDXLayoutRenderer } from '@/components/MDXComponents';
import { getAllFilesFrontMatter, getFileBySlug } from '@/lib/mdx';
import { careerStart } from '@/data/profile';
import { isArabic, postLanguage } from '@/lib/utils/postLanguage';
import { InferGetStaticPropsType } from 'next';
import { AuthorFrontMatter } from 'types/AuthorFrontMatter';

const RECENT_POSTS = 4;

export async function getStaticProps() {
  const { mdxSource, frontMatter } = await getFileBySlug<AuthorFrontMatter>(
    'authors',
    ['default'],
  );
  const posts = await getAllFilesFrontMatter('blog');
  const recentPosts = posts
    // List a translated post once, in English. It links to the other edition.
    .filter(post => !(post.alternateEdition && isArabic(postLanguage(post))))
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
