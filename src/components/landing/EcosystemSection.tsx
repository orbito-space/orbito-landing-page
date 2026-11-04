import React from 'react';
import { academicModules, campusModules, operationsModules } from '../../data/landingData';

export const EcosystemSection: React.FC = () => (
  <section id="academics" className="relative w-full bg-white py-16 sm:py-20 md:py-24 text-black border-t border-[#E5E7EB] overflow-hidden">
    {/* Full-width animated grid background */}
    <style>{`
      @keyframes grid-draw-eco { 0% { stroke-dashoffset: 1000; opacity: 0; } 50% { opacity: 0.3; } 100% { stroke-dashoffset: 0; opacity: 0.15; } }
      .grid-line-eco { stroke: #cbd5e1; stroke-width: 0.5; opacity: 0; stroke-dasharray: 5 5; stroke-dashoffset: 1000; animation: grid-draw-eco 2s ease-out forwards; }
      .detail-dot-eco { fill: #94a3b8; opacity: 0; animation: grid-draw-eco 2.4s ease-out forwards; }
      @keyframes word-appear { 0% { opacity: 0; transform: translateY(30px) scale(0.8); filter: blur(10px); } 50% { opacity: 0.8; transform: translateY(10px) scale(0.95); filter: blur(2px); } 100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
      .corner-element-animate { position: absolute; width: 40px; height: 40px; border: 1px solid rgba(100, 116, 139, 0.2); opacity: 0; animation: word-appear 1s ease-out forwards; }
    `}</style>
    <svg className="pointer-events-none absolute inset-0 h-full w-full z-0" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <pattern id="gridReactEco" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(100, 116, 139, 0.15)" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#gridReactEco)" />
      <line x1="0" y1="20%" x2="100%" y2="20%" className="grid-line-eco" style={{ animationDelay: '0.5s' }} />
      <line x1="0" y1="80%" x2="100%" y2="80%" className="grid-line-eco" style={{ animationDelay: '1s' }} />
      <line x1="20%" y1="0" x2="20%" y2="100%" className="grid-line-eco" style={{ animationDelay: '1.5s' }} />
      <line x1="80%" y1="0" x2="80%" y2="100%" className="grid-line-eco" style={{ animationDelay: '2s' }} />
      <line x1="50%" y1="0" x2="50%" y2="100%" className="grid-line-eco" style={{ animationDelay: '2.5s', opacity: '0.05' }} />
      <line x1="0" y1="50%" x2="100%" y2="50%" className="grid-line-eco" style={{ animationDelay: '3s', opacity: '0.05' }} />
      <circle cx="20%" cy="20%" r="1.5" className="detail-dot-eco" style={{ animationDelay: '3s' }} />
      <circle cx="80%" cy="20%" r="1.5" className="detail-dot-eco" style={{ animationDelay: '3.2s' }} />
      <circle cx="20%" cy="80%" r="1.5" className="detail-dot-eco" style={{ animationDelay: '3.4s' }} />
      <circle cx="80%" cy="80%" r="1.5" className="detail-dot-eco" style={{ animationDelay: '3.6s' }} />
      <circle cx="50%" cy="50%" r="1.2" className="detail-dot-eco" style={{ animationDelay: '4s' }} />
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

      <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
        <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider block">
          UNIVERSITY ECOSYSTEM
        </span>
        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#15172B]">
          21+ Features Connecting Every Department
        </h2>
        <p className="text-xs sm:text-sm text-[#626B80]">
          Structured information architecture designed for high-availability university digital operations.
        </p>
      </div>

      <div className="space-y-10">
        {/* Group 1: ACADEMICS */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-1.5 border-b border-[#E5E7EB]">
            <span className="text-xs font-extrabold text-[#4F46E5] uppercase tracking-wider">
              ACADEMICS
            </span>
            <span className="text-[10px] font-mono text-slate-400 font-bold">({academicModules.length} Modules)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {academicModules.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="h-full p-4 rounded-xl bg-white border border-[#E5E7EB] hover:border-indigo-300 hover:shadow-xs transition-all space-y-2 group cursor-default"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-[#4F46E5] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-extrabold text-[#15172B]">{item.title}</h4>
                  <p className="text-[11px] text-[#626B80] leading-snug">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Group 2: CAMPUS LIFE */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-1.5 border-b border-[#E5E7EB]">
            <span className="text-xs font-extrabold text-[#4F46E5] uppercase tracking-wider">
              CAMPUS LIFE
            </span>
            <span className="text-[10px] font-mono text-slate-400 font-bold">({campusModules.length} Modules)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {campusModules.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-[#E5E7EB] hover:border-indigo-200 hover:shadow-xs transition-all space-y-2 group cursor-default"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-[#4F46E5] flex items-center justify-center border border-indigo-100">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-extrabold text-[#15172B]">{item.title}</h4>
                  <p className="text-[11px] text-[#626B80] leading-snug">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Group 3: OPERATIONS */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-1.5 border-b border-[#E5E7EB]">
            <span className="text-xs font-extrabold text-[#4F46E5] uppercase tracking-wider">
              OPERATIONS
            </span>
            <span className="text-[10px] font-mono text-slate-400 font-bold">({operationsModules.length} Modules)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {operationsModules.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-[#E5E7EB] hover:border-indigo-200 hover:shadow-xs transition-all space-y-2 group cursor-default"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-[#4F46E5] flex items-center justify-center border border-indigo-100">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-extrabold text-[#15172B]">{item.title}</h4>
                  <p className="text-[11px] text-[#626B80] leading-snug">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  </section>
);
