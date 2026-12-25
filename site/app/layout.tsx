import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import 'dropx-icons/styles.css';
import './globals.css';
import { CookieNotice } from '@/components/CookieNotice';

export const metadata: Metadata = {
  title: 'DropX Icons: free icons that move, for React and SVG',
  description:
    'Free MIT icon pack by DataDropX. Icons in outline, solid and duotone, with soft hover motion, a React package and plain SVG files.',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0d0e11' },
  ],
};

// Sets the colour mode before the page paints, so it never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem('dx-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <CookieNotice />
      </body>
    </html>
  );
}
