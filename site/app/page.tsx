import { categories, icons } from 'dropx-icons';
import pkg from 'dropx-icons/package.json';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Explorer from '@/components/Explorer';
import Install from '@/components/Install';
import { CookieSettings } from '@/components/CookieNotice';
import { Logo } from '@/components/Logo';

export default function Home() {
  return (
    <>
      <Header version={pkg.version} />
      <main>
        <Hero count={icons.length} categories={categories.length} />
        <Explorer />
        <Install />
      </main>
      <footer className="foot">
        <div className="wrap foot-in">
          <div className="foot-brand">
            <Logo size={22} />
            <p>
              DropX Icons is free and open source under the MIT licence. No paid plan and no email sign-up. Made by DataDropX.
            </p>
          </div>
          <div className="foot-links">
            <a href="/privacy">Privacy</a>
            <CookieSettings />
            <p className="foot-small">© 2026 DataDropX · MIT licence</p>
          </div>
        </div>
      </footer>
    </>
  );
}
