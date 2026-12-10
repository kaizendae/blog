import Link from '@/components/Link';
import { PageSEO } from '@/components/SEO';
import { isArabic } from '@/lib/utils/postLanguage';
import { ReactNode } from 'react';
import { AuthorFrontMatter } from 'types/AuthorFrontMatter';

interface SelectedPost {
  slug: string;
  title: string;
  date: string;
  lang: string;
  excerpt: string;
}

interface Props {
  children: ReactNode;
  frontMatter: AuthorFrontMatter;
  selectedPosts: SelectedPost[];
}

function PostDate({ post }: { post: SelectedPost }) {
  return (
    <time dateTime={post.date} lang='en' dir='ltr'>
      {new Intl.DateTimeFormat('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(post.date))}
    </time>
  );
}

export default function AuthorLayout({
  children,
  frontMatter,
  selectedPosts,
}: Props) {
  const { name, resume } = frontMatter;
  const [lead, ...more] = selectedPosts;

  return (
    <>
      <PageSEO
        title={name + ' · Kaizendae'}
        description='Notes on Kubernetes, DevOps, and site reliability by Abdelati El Asri.'
      />
      <div className='notebook'>
        <section className='author-note' aria-labelledby='author-name'>
          <p className='author-kicker'>
            Senior DevOps · Kubestronaut · Morocco
          </p>
          <h1 id='author-name'>{name}</h1>
          <p>
            I’m a Senior DevOps Engineer at Thmanyah. I write about the systems
            I run and the things I have to figure out along the way.
          </p>
          <div className='about-links'>
            <a href={resume}>
              My résumé (PDF) <span aria-hidden='true'>↗</span>
            </a>
          </div>
        </section>
        <section className='writing-index' aria-labelledby='writing-title'>
          <h2 id='writing-title'>Selected writing</h2>
          {lead && (
            <article
              className='lead-entry'
              lang={lead.lang}
              dir={isArabic(lead.lang) ? 'rtl' : 'ltr'}
            >
              <div className='lead-meta'>
                <span className='lead-badge'>Featured</span>
                <span aria-hidden='true'>·</span>
                <PostDate post={lead} />
              </div>
              <h3>
                <Link href={'/blog/' + lead.slug}>{lead.title}</Link>
              </h3>
              {lead.excerpt && <p>{lead.excerpt}</p>}
              <Link className='lead-cta' href={'/blog/' + lead.slug}>
                Read essay{' '}
                <span className='arrow' aria-hidden='true'>
                  →
                </span>
              </Link>
            </article>
          )}
          <ul className='entry-list'>
            {more.map(post => (
              <li key={post.slug}>
                <Link href={'/blog/' + post.slug}>
                  <span
                    lang={post.lang}
                    dir={isArabic(post.lang) ? 'rtl' : 'ltr'}
                  >
                    {post.title}
                  </span>
                  <PostDate post={post} />
                </Link>
              </li>
            ))}
          </ul>
          <Link className='archive-link' href='/blog'>
            Browse all articles{' '}
            <span className='arrow' aria-hidden='true'>
              →
            </span>
          </Link>
        </section>
        <div className='community-note'>{children}</div>
      </div>
    </>
  );
}
