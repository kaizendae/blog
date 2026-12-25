import Link from '@/components/Link';

export default function Draft() {
  return (
    <section className='notebook error-page'>
      <h1>Under construction</h1>
      <p>This draft isn’t published yet. Check back soon.</p>
      <p className='error-actions'>
        <Link className='archive-link' href='/blog'>
          All writing
        </Link>
      </p>
    </section>
  );
}
