import type { ReactNode } from 'react';
import { Preloader } from './Preloader';
import { Cursor } from './Cursor';
import { Header } from './Header';
import { MenuOverlay } from './MenuOverlay';
import { Footer } from './Footer';
import { FilmDialog } from './FilmDialog';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="label sr-only z-[200] bg-red px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Skip to content
      </a>
      <Preloader />
      <Header />
      <MenuOverlay />
      <div id="content">
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </div>
      <FilmDialog />
      <Cursor />
      <div className="grain pointer-events-none" aria-hidden />
    </>
  );
}
