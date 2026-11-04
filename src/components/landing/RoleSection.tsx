import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useAppNavigate as useNavigate } from '../../lib/navigation';
import { ROLES } from '../../data/landingData';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`transition-shadow duration-200 ${className}`}
    >
      {children}
    </div>
  );
};

export const RoleSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section id="workspaces" className="relative w-full bg-white py-16 sm:py-20 md:py-24 text-black border-t border-[#E5E7EB] overflow-hidden">
      {/* Full-width animated grid background */}
      <style>{`
        @keyframes grid-draw-role { 0% { stroke-dashoffset: 1000; opacity: 0; } 50% { opacity: 0.3; } 100% { stroke-dashoffset: 0; opacity: 0.15; } }
        .grid-line-role { stroke: #cbd5e1; stroke-width: 0.5; opacity: 0; stroke-dasharray: 5 5; stroke-dashoffset: 1000; animation: grid-draw-role 2s ease-out forwards; }
        .detail-dot-role { fill: #94a3b8; opacity: 0; animation: grid-draw-role 2.4s ease-out forwards; }
        @keyframes word-appear { 0% { opacity: 0; transform: translateY(30px) scale(0.8); filter: blur(10px); } 50% { opacity: 0.8; transform: translateY(10px) scale(0.95); filter: blur(2px); } 100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
        .corner-element-animate { position: absolute; width: 40px; height: 40px; border: 1px solid rgba(100, 116, 139, 0.2); opacity: 0; animation: word-appear 1s ease-out forwards; }
      `}</style>
      <svg className="pointer-events-none absolute inset-0 h-full w-full z-0" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id="gridReactRole" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(100, 116, 139, 0.15)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gridReactRole)" />
        <line x1="0" y1="20%" x2="100%" y2="20%" className="grid-line-role" style={{ animationDelay: '0.5s' }} />
        <line x1="0" y1="80%" x2="100%" y2="80%" className="grid-line-role" style={{ animationDelay: '1s' }} />
        <line x1="20%" y1="0" x2="20%" y2="100%" className="grid-line-role" style={{ animationDelay: '1.5s' }} />
        <line x1="80%" y1="0" x2="80%" y2="100%" className="grid-line-role" style={{ animationDelay: '2s' }} />
        <line x1="50%" y1="0" x2="50%" y2="100%" className="grid-line-role" style={{ animationDelay: '2.5s', opacity: '0.05' }} />
        <line x1="0" y1="50%" x2="100%" y2="50%" className="grid-line-role" style={{ animationDelay: '3s', opacity: '0.05' }} />
        <circle cx="20%" cy="20%" r="1.5" className="detail-dot-role" style={{ animationDelay: '3s' }} />
        <circle cx="80%" cy="20%" r="1.5" className="detail-dot-role" style={{ animationDelay: '3.2s' }} />
        <circle cx="20%" cy="80%" r="1.5" className="detail-dot-role" style={{ animationDelay: '3.4s' }} />
        <circle cx="80%" cy="80%" r="1.5" className="detail-dot-role" style={{ animationDelay: '3.6s' }} />
        <circle cx="50%" cy="50%" r="1.2" className="detail-dot-role" style={{ animationDelay: '4s' }} />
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

        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider block">
            ROLE-BASED WORKSPACES
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#15172B]">
            One platform. Four connected workspaces.
          </h2>
          <p className="text-xs sm:text-sm text-[#626B80] leading-relaxed">
            Every role gets the tools, information, and permissions relevant to its responsibilities.
          </p>
        </div>

        {/* 4 Professional Role Cards Grid with 3D Tilt */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ROLES.map(roleItem => {
            const Icon = roleItem.icon;

            return (
              <TiltCard
                key={roleItem.role}
                onClick={() => navigate(roleItem.loginRoute)}
                className="cursor-pointer"
              >
                <div className="h-full bg-white rounded-2xl p-5 border border-[#E5E7EB] hover:border-indigo-200 hover:shadow-sm group flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-[#4F46E5] bg-indigo-50 border border-indigo-100">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase border border-slate-200 bg-slate-50 text-slate-600">
                        {roleItem.title}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-extrabold text-[#15172B] group-hover:text-[#4F46E5] transition-colors">
                      {roleItem.title}
                    </h3>

                    <p className="text-xs text-[#626B80] leading-relaxed mt-2">
                      {roleItem.description}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-slate-100">
                    <button
                      type="button"
                      className="w-full py-2.5 rounded-xl font-semibold text-xs bg-slate-50 hover:bg-indigo-50 text-[#15172B] group-hover:text-[#4F46E5] transition-colors flex items-center justify-center gap-1.5 border border-slate-200 cursor-pointer"
                    >
                      <span>Continue as {roleItem.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
