import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ eyebrow, title, subtitle, align = 'center' }) => (
  <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''} space-y-2 mb-10`}>
    <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider block">{eyebrow}</span>
    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#15172B]">{title}</h2>
    {subtitle && <p className="text-xs sm:text-sm text-[#626B80] leading-relaxed">{subtitle}</p>}
  </div>
);
