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
    <section id="workspaces" className="max-w-7xl mx-auto px-6 py-14 border-t border-[#E5E7EB]">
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
    </section>
  );
};
