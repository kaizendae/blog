import Head from 'next/head';
import Link from '@/components/Link';
import siteMetadata from '@/data/siteMetadata';

export default function FourZeroFour() {
  return (
    <>
      <Head>
        <title>{`Page not found — ${siteMetadata.author}`}</title>
        <meta name='robots' content='noindex' />
      </Head>
      <section className='notebook error-page'>
        <p className='error-code'>404</p>
        <h1>Page not found</h1>
        <p>
          Sorry, we couldn’t find that page. It may have moved, or the address
          may have a typo.
        </p>
        <p className='error-actions'>
          <Link className='archive-link' href='/'>
            Back to homepage
          </Link>
          <Link className='archive-link' href='/blog'>
            Browse writing
          </Link>
        </p>
      </section>
    </>
  );
}
