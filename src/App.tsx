import { AboutPage } from './pages/public/AboutPage';
import { LandingPage } from './pages/public/LandingPage';

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';

  return pathname === '/about' ? <AboutPage /> : <LandingPage />;
}
