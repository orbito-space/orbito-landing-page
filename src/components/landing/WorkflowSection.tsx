import React from 'react';
import { WorkflowEngineAnimation } from './WorkflowEngineAnimation';

export const WorkflowSection: React.FC = () => (
  <section id="workflows" className="max-w-7xl mx-auto px-6 py-14 border-t border-[#E5E7EB]">
    <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
      <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider block">
        AUTOMATED WORKFLOW ENGINE
      </span>
      <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#15172B]">
        From request to resolution.
      </h2>
      <p className="text-xs sm:text-sm text-[#626B80]">
        Transparent 5-stage paperless approval pipeline for attendance issues, mark appeals, documents, and grievances.
      </p>
    </div>

    <WorkflowEngineAnimation />
  </section>
);
