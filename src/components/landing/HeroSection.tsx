import React from 'react';
import { ArrowRight, Lock, CheckCircle2 } from 'lucide-react';
import { useAppNavigate as useNavigate } from '../../lib/navigation';
import { OrbitoHero3D } from './OrbitoHero3D';

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section id="platform" className="relative max-w-7xl mx-auto px-6 pt-8 pb-16 lg:pt-14 lg:pb-24">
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
    </section>
  );
};
