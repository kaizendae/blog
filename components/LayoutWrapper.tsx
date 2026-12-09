import { ReactNode } from 'react';
import { useRouter } from 'next/router';
import headerNavLinks from '@/data/headerNavLinks';
import Footer from './Footer';
import Link from './Link';
import ThemeSwitch from './ThemeSwitch';

export default function LayoutWrapper({ children }: { children: ReactNode }) {
  const { pathname } = useRouter();
  return (
    <div className='journal-shell' id='top' tabIndex={-1}>
      <a lang='en' className='skip-link' href='#main'>
        Skip to content
      </a>
      <header lang='en' className='masthead'>
        <Link href='/' className='wordmark' aria-label='Kaizendae, home'>
          <span className='edition-dot' aria-hidden='true' />
          <span>Kaizendae</span>
          <span className='edition-colophon' aria-hidden='true'>
            / notes
          </span>
        </Link>
        <nav aria-label='Main navigation'>
          {headerNavLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname.startsWith(link.href) ? 'page' : undefined}
            >
              {link.title}
            </Link>
          ))}
          <a href='/static/resume.pdf' aria-label='View résumé (PDF)'>
            Résumé
          </a>
          <ThemeSwitch />
        </nav>
      </header>
      <main id='main' tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
