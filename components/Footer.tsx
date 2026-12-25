import Link from '@/components/Link';
import { contact } from 'config/contact';

export default function Footer() {
  return (
    <footer lang='en' className='journal-footer'>
      <small>
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{' '}
        Abdelati El Asri
      </small>
      <nav aria-label='Contact and social links'>
        <a href={contact.links.email}>Email</a>
        <Link href={contact.links.github}>GitHub</Link>
        <Link href={contact.links.linkedin}>LinkedIn</Link>
        <Link href={contact.links.youtube}>YouTube</Link>
        <Link href={contact.links.twitter}>Twitter</Link>
        <a href='/feed.xml'>RSS</a>
      </nav>
    </footer>
  );
}
