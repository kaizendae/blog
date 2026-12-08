import { contact } from 'config/contact';

export default function Footer() {
  return (
    <footer lang='en' className='journal-footer'>
      <small>© {new Date().getFullYear()} Abdelati El Asri</small>
      <nav aria-label='Contact and social links'>
        <a href={contact.links.email}>Email</a>
        <a href={contact.links.github}>GitHub</a>
        <a href={contact.links.linkedin}>LinkedIn</a>
        <a href={contact.links.youtube}>YouTube</a>
        <a href={contact.links.twitter}>Twitter</a>
      </nav>
    </footer>
  );
}
