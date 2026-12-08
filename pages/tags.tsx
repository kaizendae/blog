import Link from '@/components/Link';
import { PageSEO } from '@/components/SEO';
import Tag from '@/components/Tag';
import siteMetadata from '@/data/siteMetadata';
import { getAllTags } from '@/lib/tags';
import { GetStaticProps, InferGetStaticPropsType } from 'next';

export const getStaticProps: GetStaticProps<{
  tags: Record<string, number>;
}> = async () => {
  const tags = await getAllTags('blog');

  return { props: { tags } };
};

export default function Tags({
  tags,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const sortedTags = Object.keys(tags).sort((a, b) => tags[b] - tags[a]);
  return (
    <>
      <PageSEO
        title={`Tags - ${siteMetadata.author}`}
        description='Things I blog about'
      />
      <section className='archive'>
        <header className='archive-heading'>
          <h1>Tags</h1>
          <div className='archive-tools'>
            <Link href='/blog'>All writing</Link>
          </div>
        </header>
        {sortedTags.length ? (
          <ul className='topic-index'>
            {sortedTags.map(tag => (
              <li key={tag}>
                <Tag text={tag} count={tags[tag]} />
              </li>
            ))}
          </ul>
        ) : (
          <p>No tags found.</p>
        )}
      </section>
    </>
  );
}
