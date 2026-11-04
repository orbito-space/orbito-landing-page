import React from 'react';
import { ProductDashboardMockup } from './ProductDashboardMockup';

export const ShowcaseSection: React.FC = () => (
  <section id="showcase" className="max-w-7xl mx-auto px-6 py-14 border-t border-[#E5E7EB]">
    <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
      <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider block">
        ENTERPRISE INTERFACE PREVIEW
      </span>
      <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#15172B]">
        Your university, connected.
      </h2>
      <p className="text-xs sm:text-sm text-[#626B80]">
        Experience a clean, responsive operational workspace designed for academic momentum and rapid daily decisions.
      </p>
    </div>

    <ProductDashboardMockup />
  </section>
);
