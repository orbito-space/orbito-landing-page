import React, { useEffect, useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { LandingPage } from './pages/LandingPage';
import { AboutPage } from './pages/AboutPage';

type Page = 'landing' | 'about';

const pathToPage = (pathname: string): Page =>
  pathname.replace(/\/+$/, '') === '/about' ? 'about' : 'landing';

export default function App() {
  const [page, setPage] = useState<Page>(() => pathToPage(window.location.pathname));
  const [exiting, setExiting] = useState(false);

  // Intercept internal page navigations for a smooth fade transition
  // instead of a full reload.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const anchor = (e.target as HTMLElement).closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
      if (anchor.target === '_blank') return;

      const isHashOnly = href.startsWith('#');
      const url = new URL(href, window.location.origin);
      let path = url.pathname.replace(/\/+$/, '') || '/';
      const hash = url.hash || (isHashOnly ? href : '');

      // Bare "#section" anchors always target landing-page sections
      if (isHashOnly && page !== 'landing') path = '/';
      if (path !== '/' && path !== '/about') return;

      const next: Page = path === '/about' ? 'about' : 'landing';

      // Same-page anchor links: let the browser handle scrolling natively
      if (next === page && hash) return;

      e.preventDefault();

      // Logo click on landing -> smooth scroll to top instead of reload
      if (next === page && !hash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const commit = () => {
        const target = `${next === 'about' ? '/about' : '/'}${hash}`;
        window.history.pushState({}, '', target);
        setPage(next);
        window.scrollTo(0, 0);
        if (hash) {
          setTimeout(() => {
            document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        }
      };

      setExiting(true);
      setTimeout(() => {
        commit();
        setExiting(false);
      }, 180);
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [page]);

  // Support browser back/forward buttons
  useEffect(() => {
    const onPopState = () => setPage(pathToPage(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return (
    <>
      <Navbar />
      <div
        key={page}
        className={exiting ? 'animate-fade-out' : 'animate-fade-in'}
      >
        {page === 'about' ? <AboutPage /> : <LandingPage />}
      </div>
      <Footer />
    </>
  );
}
