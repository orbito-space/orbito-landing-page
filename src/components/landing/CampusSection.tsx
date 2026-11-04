import React from 'react';
import { CampusExplorerSearch } from './CampusExplorerSearch';

export const CampusSection: React.FC = () => (
  <section id="campus" className="max-w-7xl mx-auto px-6 py-14 border-t border-[#E5E7EB]">
    <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
      <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider block">
        CAMPUS DISCOVERY
      </span>
      <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#15172B]">
        Interactive Campus Explorer
      </h2>
      <p className="text-xs sm:text-sm text-[#626B80]">
        Instantly locate academic departments, COE examination wings, student welfare desks, and labs.
      </p>
    </div>

    <CampusExplorerSearch />
  </section>
);
