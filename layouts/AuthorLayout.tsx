import EmailMenu from '@/components/EmailMenu';
import Link from '@/components/Link';
import NewsletterForm from '@/components/NewsletterForm';
import { PageSEO } from '@/components/SEO';
import { experience, selectedWork, skills, talk } from '@/data/profile';
import siteMetadata from '@/data/siteMetadata';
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
        title={name + ', Senior Platform & Reliability Engineer'}
        description={`${name} is a Senior Platform & Reliability Engineer in Rabat, Morocco, working with Kubernetes, AWS, Terraform and GitOps.`}
      />
      <div className='notebook'>
        <section className='author-note'>
          <h1>{name}</h1>
          <p>
            I’m a Senior Platform &amp; Reliability Engineer based in Rabat,
            working at Thmanyah, one of the Arab world’s largest media
            platforms. I build Kubernetes and AWS platforms that hold up under
            traffic spikes, recover fast, and don’t waste money.
          </p>
          <p className='credentials'>
            CNCF Kubestronaut · AWS Certified Solutions Architect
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
            {selectedWork.map(({ title, companies, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className='work-companies'>
                  {companies.map(({ name, url, icon }) => (
                    <Link key={name} href={url}>
                      <img src={icon} alt='' width={18} height={18} />
                      {name}
                      <svg viewBox='0 0 10 10' aria-hidden='true'>
                        <path d='M2 8 8 2M3.2 2H8v4.8' />
                      </svg>
                    </Link>
                  ))}
                </div>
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
          <p className='section-note'>
            Notes on Kubernetes, platform engineering and reliability, and
            personal essays on books and simple living. Some are also in Darija.
          </p>
          <ul className='entry-list'>
            {recentPosts.map(({ slug, title, date, lang }) => (
              <li key={slug} lang={lang} dir={isArabic(lang) ? 'rtl' : 'ltr'}>
                <Link href={'/blog/' + slug}>
                  <span>{title}</span>
                  <time dateTime={date} lang='en' dir='ltr'>
                    {formatDate(date)}
                  </time>
                  <svg viewBox='0 0 12 10' aria-hidden='true'>
                    <path d='M1 5h10M7.2 1.2 11 5 7.2 8.8' />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
          <Link className='archive-link' href='/blog'>
            All writing
          </Link>
          {siteMetadata.newsletter?.provider && <NewsletterForm />}
        </section>
      </div>
    </>
  );
}
