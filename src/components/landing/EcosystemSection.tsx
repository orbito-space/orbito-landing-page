import React from 'react';
import { academicModules, campusModules, operationsModules } from '../../data/landingData';

export const EcosystemSection: React.FC = () => (
  <section id="academics" className="max-w-7xl mx-auto px-6 py-14 border-t border-[#E5E7EB]">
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
  </section>
);
