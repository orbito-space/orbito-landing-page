import { useState, useEffect } from 'react';
import { LandingPage } from './pages/public/LandingPage';
import { AboutPage } from './pages/public/AboutPage';

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const updatePath = () => setPathname(window.location.pathname);
    const setMeta = () => {
      const title = pathname === '/about' ? 'ORBITO INTELLIGENCE | About' : 'ORBITO INTELLIGENCE';
      document.title = title;

      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute(
          'content',
          pathname === '/about'
            ? 'ORBITO INTELLIGENCE helps organisations connect fragmented systems, workflows, and information into a connected operational ecosystem.'
            : 'ORBITO INTELLIGENCE — Organisations to Operations. Connected software for modern organisations.'
        );
      }
    };

    updatePath();
    setMeta();
    window.addEventListener('popstate', updatePath);
    return () => window.removeEventListener('popstate', updatePath);
  }, [pathname]);

  if (pathname === '/about') {
    return <AboutPage />;
  }

  return <LandingPage />;
}
