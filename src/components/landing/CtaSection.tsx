import React from 'react';
import { ArrowRight, Lock, Layers } from 'lucide-react';
import { useAppNavigate as useNavigate } from '../../lib/navigation';

export const CtaSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto px-6 py-14 border-t border-[#E5E7EB]">
      <div className="rounded-2xl bg-slate-50 p-8 sm:p-12 border border-[#E5E7EB] text-center space-y-6">
        <div className="max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700">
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
    </section>
  );
};
