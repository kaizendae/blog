import EmailMenu from '@/components/EmailMenu';
import Link from '@/components/Link';
import { PageSEO } from '@/components/SEO';
import { experience, selectedWork, skills, talk } from '@/data/profile';
import formatDate from '@/lib/utils/formatDate';
import { isArabic } from '@/lib/utils/postLanguage';
import { AuthorFrontMatter } from 'types/AuthorFrontMatter';

interface Props {
  frontMatter: AuthorFrontMatter;
  recentPosts: { slug: string; title: string; date: string; lang: string }[];
  yearsOfExperience: number;
}

export default function AuthorLayout({
  frontMatter,
  recentPosts,
  yearsOfExperience,
}: Props) {
  const { name, resume, email, linkedin } = frontMatter;

  return (
    <>
      <PageSEO
        title={name + ', Senior DevOps Engineer'}
        description={`${name} is a senior DevOps engineer in Rabat, Morocco, working with Kubernetes, AWS, Terraform and GitOps.`}
      />
      <div className='notebook'>
        <section className='author-note'>
          <h1>{name}</h1>
          <p>
            I’m a senior DevOps engineer at Thmanyah, based in Rabat. I work on
            Kubernetes and AWS: systems that stay up under load, recover
            quickly, and don’t waste money.
          </p>
          <div className='contact-links'>
            <EmailMenu email={email} />
            <a href={resume}>Résumé (PDF)</a>
            <Link href={linkedin}>LinkedIn</Link>
          </div>
        </section>
        <section className='home-section' aria-labelledby='work-title'>
          <h2 id='work-title'>Selected work</h2>
          <ul className='work-list'>
            {selectedWork.map(({ title, company, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
                <span>{company}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className='home-section' aria-labelledby='experience-title'>
          <h2 id='experience-title'>
            Experience <span>{yearsOfExperience}+ years</span>
          </h2>
          <ul className='role-list'>
            {experience.map(({ company, role, period }) => (
              <li key={company + role}>
                <strong>{company}</strong>
                <span>{role}</span>
                <span className='role-period'>{period}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className='home-section' aria-labelledby='skills-title'>
          <h2 id='skills-title'>Certifications and tools</h2>
          <dl className='skill-list'>
            {skills.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div>
              <dt>Talk</dt>
              <dd>
                <Link href={talk.url}>{talk.title}</Link> at {talk.event}
              </dd>
            </div>
          </dl>
        </section>
        <section className='home-section' aria-labelledby='writing-title'>
          <h2 id='writing-title'>Recent writing</h2>
          <ul className='entry-list'>
            {recentPosts.map(({ slug, title, date, lang }) => (
              <li key={slug} lang={lang} dir={isArabic(lang) ? 'rtl' : 'ltr'}>
                <Link href={'/blog/' + slug}>
                  <span>{title}</span>
                  <time dateTime={date} lang='en' dir='ltr'>
                    {formatDate(date)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
          <Link className='archive-link' href='/blog'>
            All writing
          </Link>
        </section>
      </div>
    </>
  );
}
