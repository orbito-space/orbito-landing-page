import React from 'react';
import { ArrowRight, Lock, CheckCircle2 } from 'lucide-react';
import { useAppNavigate as useNavigate } from '../../lib/navigation';
import { OrbitoHero3D } from './OrbitoHero3D';

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section id="platform" className="relative w-full bg-white py-16 sm:py-20 md:py-24 text-black overflow-hidden">
      {/* Full-width animated grid background */}
      <style>{`
        @keyframes grid-draw-hero { 0% { stroke-dashoffset: 1000; opacity: 0; } 50% { opacity: 0.3; } 100% { stroke-dashoffset: 0; opacity: 0.15; } }
        .grid-line-hero { stroke: #cbd5e1; stroke-width: 0.5; opacity: 0; stroke-dasharray: 5 5; stroke-dashoffset: 1000; animation: grid-draw-hero 2s ease-out forwards; }
        .detail-dot-hero { fill: #94a3b8; opacity: 0; animation: grid-draw-hero 2.4s ease-out forwards; }
        @keyframes word-appear { 0% { opacity: 0; transform: translateY(30px) scale(0.8); filter: blur(10px); } 50% { opacity: 0.8; transform: translateY(10px) scale(0.95); filter: blur(2px); } 100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
        .corner-element-animate { position: absolute; width: 40px; height: 40px; border: 1px solid rgba(100, 116, 139, 0.2); opacity: 0; animation: word-appear 1s ease-out forwards; }
      `}</style>
      <svg className="pointer-events-none absolute inset-0 h-full w-full z-0" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id="gridReactHero" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(100, 116, 139, 0.15)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gridReactHero)" />
        <line x1="0" y1="20%" x2="100%" y2="20%" className="grid-line-hero" style={{ animationDelay: '0.5s' }} />
        <line x1="0" y1="80%" x2="100%" y2="80%" className="grid-line-hero" style={{ animationDelay: '1s' }} />
        <line x1="20%" y1="0" x2="20%" y2="100%" className="grid-line-hero" style={{ animationDelay: '1.5s' }} />
        <line x1="80%" y1="0" x2="80%" y2="100%" className="grid-line-hero" style={{ animationDelay: '2s' }} />
        <line x1="50%" y1="0" x2="50%" y2="100%" className="grid-line-hero" style={{ animationDelay: '2.5s', opacity: '0.05' }} />
        <line x1="0" y1="50%" x2="100%" y2="50%" className="grid-line-hero" style={{ animationDelay: '3s', opacity: '0.05' }} />
        <circle cx="20%" cy="20%" r="1.5" className="detail-dot-hero" style={{ animationDelay: '3s' }} />
        <circle cx="80%" cy="20%" r="1.5" className="detail-dot-hero" style={{ animationDelay: '3.2s' }} />
        <circle cx="20%" cy="80%" r="1.5" className="detail-dot-hero" style={{ animationDelay: '3.4s' }} />
        <circle cx="80%" cy="80%" r="1.5" className="detail-dot-hero" style={{ animationDelay: '3.6s' }} />
        <circle cx="50%" cy="50%" r="1.2" className="detail-dot-hero" style={{ animationDelay: '4s' }} />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Corner elements */}
        <div className="corner-element-animate top-4 right-4 sm:top-6 sm:right-6" style={{ animationDelay: '4s' }}>
          <div className="absolute top-0 right-0 w-2 h-2 bg-slate-400 opacity-40 rounded-full"></div>
        </div>
        <div className="corner-element-animate top-4 left-[1%]" style={{ animationDelay: '4.2s' }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-400 opacity-40 rounded-full"></div>
        </div>
        <div className="corner-element-animate bottom-2 right-63" style={{ animationDelay: '4.4s' }}>
          <div className="absolute bottom-0 left-0 w-2 h-2 bg-slate-400 opacity-40 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column: Eyebrow, Headline, Value Prop & Buttons */}
          <div className="lg:col-span-6 space-y-6 text-left z-10">
            {/* Small eyebrow label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5]" />
              <span>UNIVERSITY EXPERIENCE PLATFORM</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#15172B] leading-[1.12]">
              One platform.{' '}
              <br />
              <span className="text-[#4F46E5]">
                Every academic journey.
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base text-[#626B80] max-w-lg leading-relaxed font-normal">
              Bring academics, campus services, events, and university operations together in one connected platform.
            </p>

            {/* Primary Action Buttons: Explore ORBITO & Sign In */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#showcase"
                className="orbito-button orbito-button--primary px-6"
              >
                <span>Explore ORBITO INTELLIGENCE</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => navigate('/login')}
                className="orbito-button orbito-button--secondary px-6"
              >
                <Lock className="w-4 h-4 text-[#626B80]" />
                <span>Sign In</span>
              </button>
            </div>

            {/* Sub-label */}
            <p className="text-xs text-[#626B80] pt-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>One connected experience for Students, Faculty, Coordinators and Administrators.</span>
            </p>
          </div>

          {/* Right Column: Interactive ORBITO ecosystem */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="w-full max-w-2xl">
              <OrbitoHero3D />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
