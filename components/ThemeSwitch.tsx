import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { IoMoonOutline, IoSunnyOutline } from 'react-icons/io5';

export default function ThemeSwitch() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === 'dark';
  return (
    <button
      type='button'
      className='theme-button'
      aria-label='Dark mode'
      aria-pressed={dark}
      onClick={() => setTheme(dark ? 'light' : 'dark')}
    >
      {/* CSS shows one of them, so the icon is right before React starts. */}
      <IoMoonOutline className='theme-moon' aria-hidden='true' />
      <IoSunnyOutline className='theme-sun' aria-hidden='true' />
    </button>
  );
}
