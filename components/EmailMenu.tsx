import { useEffect, useRef, useState } from 'react';
import {
  IoChevronDown,
  IoCopyOutline,
  IoLogoYahoo,
  IoMailOutline,
} from 'react-icons/io5';
import { PiMicrosoftOutlookLogoFill } from 'react-icons/pi';
import { SiGmail } from 'react-icons/si';

const webmail = [
  {
    label: 'Gmail',
    Icon: SiGmail,
    compose: 'https://mail.google.com/mail/?view=cm&fs=1&to=',
  },
  {
    label: 'Outlook for work',
    Icon: PiMicrosoftOutlookLogoFill,
    compose: 'https://outlook.office.com/mail/deeplink/compose?to=',
  },
  {
    label: 'Outlook.com',
    Icon: PiMicrosoftOutlookLogoFill,
    compose: 'https://outlook.live.com/mail/0/deeplink/compose?to=',
  },
  {
    label: 'Yahoo Mail',
    Icon: IoLogoYahoo,
    compose: 'https://compose.mail.yahoo.com/?to=',
  },
];

export default function EmailMenu({ email }: { email: string }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const [copy, setCopy] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    const close = () => menu.current?.removeAttribute('open');
    const onPointerDown = (event: PointerEvent) => {
      if (!menu.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !menu.current?.open) return;
      close();
      menu.current.querySelector('summary').focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const close = () => menu.current?.removeAttribute('open');
  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopy('copied');
    } catch {
      setCopy('failed');
    }
  };

  return (
    <details
      ref={menu}
      className='email-menu'
      onToggle={() => setCopy('idle')}
      onBlur={event => {
        // Close when keyboard focus moves on; ignore clicks on empty space.
        const next = event.relatedTarget as Node | null;
        if (next && !event.currentTarget.contains(next)) close();
      }}
    >
      <summary>
        Email me <IoChevronDown aria-hidden='true' />
      </summary>
      <ul>
        {webmail.map(({ label, Icon, compose }) => (
          <li key={label}>
            <a
              href={compose + encodeURIComponent(email)}
              target='_blank'
              rel='noopener noreferrer'
              onClick={close}
            >
              <Icon aria-hidden='true' /> {label}
            </a>
          </li>
        ))}
        <li>
          <a href={'mailto:' + email} onClick={close}>
            <IoMailOutline aria-hidden='true' /> Default mail app
          </a>
        </li>
        <li>
          <button type='button' onClick={copyAddress}>
            <IoCopyOutline aria-hidden='true' />
            <span role='status'>
              {copy === 'copied'
                ? 'Address copied'
                : copy === 'failed'
                  ? email
                  : 'Copy address'}
            </span>
          </button>
        </li>
      </ul>
    </details>
  );
}
