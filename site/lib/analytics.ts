/**
 * Visitor counts with Google Analytics. Nothing loads without a yes in the cookie notice.
 * The ID is public. It only counts on our own address, so previews and copies of this repo
 * stay out of the numbers. Running a copy? Set your own ID in NEXT_PUBLIC_GA_ID.
 */
const OWN_ID = process.env.NEXT_PUBLIC_GA_ID;
export const GA_ID = OWN_ID || 'G-LXP5JBR19Y';

/** Is this address counted at all? Browser only. */
export const countsHere = () => !!OWN_ID || location.hostname === 'icon.datadropx.net';

const KEY = 'dx-consent';
/** Fired by "Cookie settings". */
export const SETTINGS_EVENT = 'dx-cookie-settings';

export type Answer = 'yes' | 'no';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean;
  }
}

let memory: Answer | null = null; // used when the browser blocks storage

/** What the visitor said. A browser that sends "do not share" counts as a no. */
export function readConsent(): Answer | null {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'yes' || saved === 'no') return saved;
  } catch {}
  if (memory) return memory;
  return (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl ? 'no' : null;
}

export function saveConsent(answer: Answer) {
  memory = answer;
  try {
    localStorage.setItem(KEY, answer);
  } catch {}
  if (answer === 'yes') startAnalytics();
  else stopAnalytics();
}

export function startAnalytics() {
  if (!countsHere()) return;
  window[`ga-disable-${GA_ID}`] = false;
  if (window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  // Google reads the arguments object itself, so this can't be an arrow with an array.
  window.gtag = function gtag() {
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

function stopAnalytics() {
  if (!countsHere()) return;
  window[`ga-disable-${GA_ID}`] = true;
  const host = location.hostname.split('.');
  const names = document.cookie.split(';').map((c) => c.split('=')[0].trim());
  for (const name of names.filter((n) => n.startsWith('_ga'))) {
    // Google sets them on the widest domain it can, so clear each level.
    document.cookie = `${name}=; max-age=0; path=/`;
    for (let i = 0; i < host.length; i++) document.cookie = `${name}=; max-age=0; path=/; domain=.${host.slice(i).join('.')}`;
  }
}

/** Counts something people do, like copying an install command. Does nothing without a yes. */
export function track(event: string, details: Record<string, string> = {}) {
  if (countsHere() && readConsent() === 'yes') window.gtag?.('event', event, details);
}

/**
 * Turns a search into something safe to send: short, plain words only.
 * Anything that could be an email, a link or a phone number gives ''.
 */
export function safeTerm(query: string) {
  const term = query.trim().toLowerCase().replace(/\s+/g, ' ');
  if (term.length < 2 || term.length > 30 || /[@/\\:]|\d{4,}/.test(term) || term.split(' ').length > 3) return '';
  return term;
}
