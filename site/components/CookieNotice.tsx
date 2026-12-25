'use client';

import { useEffect, useState } from 'react';
import { countsHere, readConsent, saveConsent, SETTINGS_EVENT, startAnalytics, type Answer } from '@/lib/analytics';

/** Asks once before any counting starts. The site works the same with either answer. */
export function CookieNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = readConsent();
    if (saved === 'yes') startAnalytics();
    // Where nothing is counted there is nothing to ask. It still shows while you develop, so you can see it.
    const ask = !saved && (countsHere() || process.env.NODE_ENV === 'development');
    const timer = !ask ? 0 : window.setTimeout(() => setOpen(true), 1800);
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
      {!countsHere() && <p className="cookie-dev">This copy of the site is not counted, whatever you pick.</p>}
    </section>
  );
}

export function CookieSettings({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(SETTINGS_EVENT))}>
      Cookie settings
    </button>
  );
}
