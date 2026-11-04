import React from 'react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { LandingPage } from './pages/LandingPage';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const isAbout = pathname === '/about';

  return (
    <>
      <Navbar />
      {isAbout ? <AboutPage /> : <LandingPage />}
      <Footer />
    </>
  );
}
