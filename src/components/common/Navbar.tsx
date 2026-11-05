import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useAppNavigate as useNavigate } from '../../lib/navigation';

const NAV_LINKS = [
  { label: 'Platform', href: '/#platform' },
  { label: 'Academics', href: '/#academics' },
  { label: 'Campus', href: '/#campus' },
  { label: 'Workflows', href: '/#workflows' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact', hideBelowLg: true },
];

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isAbout = typeof window !== 'undefined' && window.location.pathname === '/about';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const linkClass = (active = false) =>
    `group relative px-1 py-2 text-[13px] font-semibold tracking-[-0.01em] transition-colors duration-200 outline-none focus-visible:text-[#4F46E5] ${
      active ? 'text-[#4F46E5]' : 'text-[#626B80] hover:text-[#15172B]'
    }`;

  const linkUnderline = (
    <span
      aria-hidden="true"
      className="absolute inset-x-1 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-[#4F46E5] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
    />
  );

  return (
    <header
      className={`sticky top-0 z-50 h-16 bg-white/80 backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E5E7EB] shadow-[0_1px_3px_rgba(21,23,43,0.06),0_8px_24px_-12px_rgba(21,23,43,0.12)]'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-6">
        {/* Brand */}
        <a
          href="/"
          onClick={(e) => {
            if (window.location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]/40"
          aria-label="ORBITO INTELLIGENCE - home"
        >
          <img
            src="/orbito-logo.png"
            alt="ORBITO INTELLIGENCE"
            className="h-8 w-auto object-contain"
          />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`${linkClass()} ${link.hideBelowLg ? 'hidden xl:inline' : ''}`}
            >
              {link.label}
              {linkUnderline}
            </a>
          ))}
          <a
            href="/about"
            aria-current={isAbout ? 'page' : undefined}
            className={`${linkClass(isAbout)} ${isAbout ? 'font-bold' : ''}`}
          >
            About
            {linkUnderline}
          </a>
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2.5 sm:flex">
          <button
            onClick={() => navigate('/login')}
            className="orbito-button orbito-button--secondary orbito-button--sm"
          >
            Sign In
          </button>
          <button
            onClick={() => navigate('/login/student')}
            className="orbito-button orbito-button--primary orbito-button--sm group/cta"
          >
            <span>Get Started</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="orbito-button orbito-button--secondary orbito-button--icon orbito-button--sm md:hidden"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-40 md:hidden" id="mobile-nav">
          <div
            className="absolute inset-0 bg-[#15172B]/30 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 top-0 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[#E5E7EB] bg-white/95 px-5 pb-6 pt-4 shadow-[0_24px_48px_-16px_rgba(21,23,43,0.25)] backdrop-blur-xl animate-fade-in">
            <nav aria-label="Mobile" className="flex flex-col">
              {[...NAV_LINKS, { label: 'About', href: '/about' }].map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={link.label === 'About' && isAbout ? 'page' : undefined}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-semibold text-[#3F465D] transition-colors hover:bg-[#F1F5F9] hover:text-[#4F46E5]"
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4 text-slate-300" aria-hidden="true" />
                </a>
              ))}
            </nav>
            <div className="mt-4 flex items-center gap-3 border-t border-[#E5E7EB] pt-4">
              <button
                onClick={() => { setMobileMenuOpen(false); navigate('/login'); }}
                className="orbito-button orbito-button--secondary min-h-11 flex-1 text-xs"
              >
                Sign In
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); navigate('/login/student'); }}
                className="orbito-button orbito-button--primary min-h-11 flex-1 text-xs"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
