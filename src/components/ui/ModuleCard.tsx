import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ModuleCardProps {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ icon: Icon, title, desc }) => (
  <div className="h-full p-4 rounded-xl bg-white border border-[#E5E7EB] hover:border-indigo-300 hover:shadow-xs transition-all space-y-2 group cursor-default">
    <div className="w-8 h-8 rounded-lg bg-indigo-50 text-[#4F46E5] flex items-center justify-center group-hover:scale-105 transition-transform border border-indigo-100">
      <Icon className="w-4 h-4" />
    </div>
    <h4 className="text-xs font-extrabold text-[#15172B]">{title}</h4>
    <p className="text-[11px] text-[#626B80] leading-snug">{desc}</p>
  </div>
);
