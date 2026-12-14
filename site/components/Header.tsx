'use client';

import { toSvg } from 'dropx-icons';
import { setSound, setTheme, usePrefs } from '@/lib/prefs';
import { Logo } from './Logo';

const ic = (name: string, id: string) => ({ __html: toSvg(name, { size: 18, id }) });

export default function Header({ version }: { version: string }) {
  const { theme, sound } = usePrefs();
  return (
    <header className="top">
      <div className="wrap top-in">
        <div className="brand-row">
          <a className="brand" href="#" aria-label="DropX Icons home">
            <Logo />
            <span>DropX Icons</span>
          </a>
          <span className="ver">v{version}</span>
        </div>
        <nav className="top-nav" aria-label="Main">
          <a href="#icons">Icons</a>
          <a href="#start">Get started</a>
          <a href="#props">React props</a>
        </nav>
        <div className="top-actions">
          <button
            className={`tbtn${sound ? ' on' : ''}`}
            onClick={() => setSound(!sound)}
            aria-pressed={sound}
            title={sound ? 'Hover sound on' : 'Hover sound off'}
          >
            <span className="tbtn-ic" aria-hidden="true" dangerouslySetInnerHTML={ic('volume', 'h-vol')} />
            {!sound && <span className="slash" aria-hidden="true" />}
            <span className="sr-only">Hover sound</span>
          </button>
          <button
            className="tbtn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <span aria-hidden="true" dangerouslySetInnerHTML={ic(theme === 'dark' ? 'light-mode' : 'dark-mode', 'h-theme')} />
            <span className="sr-only">Toggle colour mode</span>
          </button>
          <a className="btn btn-sm" href="#start">
            Install
          </a>
        </div>
      </div>
    </header>
  );
}
