'use client';

import { useEffect, useState } from 'react';
import { GA_ID, readConsent, saveConsent, SETTINGS_EVENT, startAnalytics, type Answer } from '@/lib/analytics';

// Without an analytics ID there are no cookies to ask about. It still shows while you develop, so you can see it.
const active = !!GA_ID || process.env.NODE_ENV === 'development';

/** Asks once before any counting starts. The site works the same with either answer. */
export function CookieNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!active) return;
    const saved = readConsent();
    if (saved === 'yes') startAnalytics();
    const timer = saved ? 0 : window.setTimeout(() => setOpen(true), 1800);
    const show = () => setOpen(true);
    window.addEventListener(SETTINGS_EVENT, show);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(SETTINGS_EVENT, show);
    };
  }, []);

  if (!open) return null;
  const answer = (value: Answer) => {
    saveConsent(value);
    setOpen(false);
  };
  return (
    <section className="cookie" aria-labelledby="cookie-title">
      <h2 id="cookie-title">Can we count your visit?</h2>
      <p>
        Google Analytics cookies show us how many people come and which icons they use. No ads. <a href="/privacy">What we store</a>
      </p>
      <div className="cookie-actions">
        <button className="btn btn-soft" onClick={() => answer('no')}>
          No thanks
        </button>
        <button className="btn btn-soft" onClick={() => answer('yes')}>
          Yes, count me
        </button>
      </div>
      {!GA_ID && <p className="cookie-dev">Only on your computer: no analytics ID is set yet, so nothing is counted.</p>}
    </section>
  );
}

export function CookieSettings({ className }: { className?: string }) {
  if (!active) return null;
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(SETTINGS_EVENT))}>
      Cookie settings
    </button>
  );
}
