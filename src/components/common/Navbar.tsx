import React, { useState } from 'react';
import { Sparkles, ArrowRight, Menu, X } from 'lucide-react';
import { useAppNavigate as useNavigate } from '../../lib/navigation';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAbout = typeof window !== 'undefined' && window.location.pathname === '/about';

  return (
    <header className="sticky top-0 z-50 h-16 bg-white/85 backdrop-blur-md border-b border-[#E5E7EB] transition-all">
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        {/* Brand Left: ORBITO INTELLIGENCE logo and tagline */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-8 h-8 rounded-xl bg-[#4F46E5] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="font-heading font-extrabold text-lg tracking-tight text-[#15172B] block leading-none">
              ORBITO
            </span>
            <span className="text-[9px] font-bold text-[#4F46E5] tracking-wider uppercase block mt-0.5">
              Campus OS
            </span>
          </div>
        </div>

        {/* Center Links (Desktop): Platform, Academics, Campus, Workflows, About */}
        <nav className="hidden md:flex items-center gap-8 text-[13.5px] font-semibold text-[#626B80]">
          <a href="/#platform" className="hover:text-[#4F46E5] transition-colors">Platform</a>
          <a href="/#academics" className="hover:text-[#4F46E5] transition-colors">Academics</a>
          <a href="/#campus" className="hover:text-[#4F46E5] transition-colors">Campus</a>
          <a href="/#workflows" className="hover:text-[#4F46E5] transition-colors">Workflows</a>
          <a href="/#contact" className="hidden text-[#626B80] transition-colors hover:text-[#4F46E5] lg:inline">Contact</a>
          <a href="/#faq" className="hover:text-[#4F46E5] transition-colors">FAQ</a>
          <a href="/about" className={`hover:text-[#4F46E5] transition-colors ${isAbout ? 'text-[#4F46E5]' : ''}`}>About</a>
        </nav>

        {/* Right Action Buttons: Sign In, Get Started */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => navigate('/login')}
            className="orbito-button orbito-button--secondary px-4 text-[13px]"
          >
            Sign In
          </button>
          <button
            onClick={() => navigate('/login/student')}
            className="orbito-button orbito-button--primary px-4 text-[13px]"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="orbito-button orbito-button--secondary orbito-button--icon md:hidden"
          aria-label="Toggle mobile navigation"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Responsive Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E5E7EB] px-6 py-4 space-y-3 shadow-lg animate-fade-in">
          <div className="flex flex-col space-y-2.5 text-sm font-semibold text-[#626B80]">
            <a href="/#platform" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#4F46E5]">Platform</a>
            <a href="/#academics" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#4F46E5]">Academics</a>
            <a href="/#campus" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#4F46E5]">Campus</a>
            <a href="/#workflows" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#4F46E5]">Workflows</a>
            <a href="/#contact" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#4F46E5]">Contact</a>
            <a href="/about" onClick={() => setMobileMenuOpen(false)} className={`py-1 hover:text-[#4F46E5] ${isAbout ? 'text-[#4F46E5]' : ''}`}>About</a>
          </div>
          <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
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
      )}
    </header>
  );
};
