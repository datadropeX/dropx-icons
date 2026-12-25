import type { Metadata } from 'next';
import { CookieSettings } from '@/components/CookieNotice';
import { Logo } from '@/components/Logo';
import { GA_ID } from '@/lib/analytics';

export const metadata: Metadata = {
  title: 'Privacy and cookies · DropX Icons',
  description: 'What this site stores in your browser, what it counts, and how to turn counting off.',
};

export default function PrivacyPage() {
  return (
    <main className="wrap legal">
      <a className="brand" href="/" aria-label="DropX Icons home">
        <Logo />
        <span>DropX Icons</span>
      </a>
      <h1>Privacy and cookies</h1>
      <p>You can copy and download every icon without an account. This page lists all that is stored.</p>

      <h2>Kept in your browser</h2>
      <p>These remember your choices. They stay on your device and are never sent to us.</p>
      <ul>
        <li><code>dx-theme</code> Light or dark mode</li>
        <li><code>dx-sound</code> Hover sound on or off</li>
        <li><code>dx-consent</code> Your answer about counting visits</li>
      </ul>

      <h2>Visitor counts</h2>
      {GA_ID ? (
        <>
          <p>
            If you say yes, Google Analytics counts your visit. It sets two cookies, <code>_ga</code> and <code>_ga_*</code>, that last
            up to two years and tell a returning visitor from a new one.
          </p>
          <p>
            It tells us which pages are opened, which site you came from, which icon or install command is copied or downloaded, the
            country, and the kind of device. Ad features are off.
          </p>
          <p>
            When an icon search finds nothing, the search words are sent too, so we know which icons to draw next. Long searches and
            anything that looks like an email, a link or a phone number are left out. Searches that find icons are not sent.
          </p>
          <p>If you say no, or have not answered, nothing from Google loads.</p>
        </>
      ) : (
        <p>Off. This site loads no analytics and sets no cookies.</p>
      )}
      <CookieSettings className="btn btn-soft btn-sm" />

      <h2>In your own project</h2>
      <p>The dropx-icons package sends nothing anywhere.</p>

      <h2>Questions</h2>
      <p>
        Open an issue on <a href="https://github.com/datadropeX/dropx-icons/issues">GitHub</a>.
      </p>
    </main>
  );
}
