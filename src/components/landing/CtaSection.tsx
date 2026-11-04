import React from 'react';
import { ArrowRight, Lock, Layers } from 'lucide-react';
import { useAppNavigate as useNavigate } from '../../lib/navigation';

export const CtaSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full bg-white py-16 sm:py-20 md:py-24 text-black border-t border-[#E5E7EB] overflow-hidden">
      {/* Full-width animated grid background */}
      <style>{`
        @keyframes grid-draw-cta { 0% { stroke-dashoffset: 1000; opacity: 0; } 50% { opacity: 0.3; } 100% { stroke-dashoffset: 0; opacity: 0.15; } }
        .grid-line-cta { stroke: #cbd5e1; stroke-width: 0.5; opacity: 0; stroke-dasharray: 5 5; stroke-dashoffset: 1000; animation: grid-draw-cta 2s ease-out forwards; }
        .detail-dot-cta { fill: #94a3b8; opacity: 0; animation: grid-draw-cta 2.4s ease-out forwards; }
        @keyframes word-appear { 0% { opacity: 0; transform: translateY(30px) scale(0.8); filter: blur(10px); } 50% { opacity: 0.8; transform: translateY(10px) scale(0.95); filter: blur(2px); } 100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
        .corner-element-animate { position: absolute; width: 40px; height: 40px; border: 1px solid rgba(100, 116, 139, 0.2); opacity: 0; animation: word-appear 1s ease-out forwards; }
      `}</style>
      <svg className="pointer-events-none absolute inset-0 h-full w-full z-0" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id="gridReactCta" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(100, 116, 139, 0.15)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gridReactCta)" />
        <line x1="0" y1="20%" x2="100%" y2="20%" className="grid-line-cta" style={{ animationDelay: '0.5s' }} />
        <line x1="0" y1="80%" x2="100%" y2="80%" className="grid-line-cta" style={{ animationDelay: '1s' }} />
        <line x1="20%" y1="0" x2="20%" y2="100%" className="grid-line-cta" style={{ animationDelay: '1.5s' }} />
        <line x1="80%" y1="0" x2="80%" y2="100%" className="grid-line-cta" style={{ animationDelay: '2s' }} />
        <line x1="50%" y1="0" x2="50%" y2="100%" className="grid-line-cta" style={{ animationDelay: '2.5s', opacity: '0.05' }} />
        <line x1="0" y1="50%" x2="100%" y2="50%" className="grid-line-cta" style={{ animationDelay: '3s', opacity: '0.05' }} />
        <circle cx="20%" cy="20%" r="1.5" className="detail-dot-cta" style={{ animationDelay: '3s' }} />
        <circle cx="80%" cy="20%" r="1.5" className="detail-dot-cta" style={{ animationDelay: '3.2s' }} />
        <circle cx="20%" cy="80%" r="1.5" className="detail-dot-cta" style={{ animationDelay: '3.4s' }} />
        <circle cx="80%" cy="80%" r="1.5" className="detail-dot-cta" style={{ animationDelay: '3.6s' }} />
        <circle cx="50%" cy="50%" r="1.2" className="detail-dot-cta" style={{ animationDelay: '4s' }} />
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

        <div className="rounded-2xl bg-white/90 backdrop-blur-sm p-8 sm:p-12 border border-[#E5E7EB] shadow-sm text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700">
              <Layers className="w-3.5 h-3.5 text-[#4F46E5]" aria-hidden="true" />
              <span>ORBITO ENTERPRISE PLATFORM</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#15172B] tracking-tight">
              Bring your university experience together.
            </h2>

            <p className="text-xs sm:text-sm text-[#626B80] leading-relaxed max-w-lg mx-auto">
              Explore a connected platform for academics, campus life, and university operations.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => navigate('/login/student')}
                className="orbito-button orbito-button--primary px-6 text-xs sm:text-sm"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/login')}
                className="orbito-button orbito-button--secondary px-6 text-xs sm:text-sm"
              >
                <Lock className="w-4 h-4 text-slate-400" />
                <span>Sign In</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
