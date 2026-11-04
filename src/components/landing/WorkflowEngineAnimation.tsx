import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FileText,
  ShieldCheck,
  FileCheck2
} from 'lucide-react';

export const WorkflowEngineAnimation: React.FC = () => {
  const [selectedExample, setSelectedExample] = useState(0);

  const STAGES = [
    { title: 'Submitted', desc: 'Digital request registered with student ID verification', icon: FileText },
    { title: 'Under Review', desc: 'Assigned to course instructor or departmental coordinator', icon: Clock },
    { title: 'Verification', desc: 'Biometric records, logbook & audit ledger cross-validation', icon: ShieldCheck },
    { title: 'Approved', desc: 'Formal authorization by Head of Dept or Academic Dean', icon: CheckCircle2 },
    { title: 'Completed', desc: 'Signed digital certificate or official ledger update released', icon: FileCheck2 }
  ];

  const EXAMPLES = [
    {
      type: 'Attendance Issue',
      id: 'REQ-2026-0891',
      title: 'Biometric Scanner Sync Discrepancy (CSE-403)',
      dept: 'Department of Computer Science',
      currentStage: 3,
      sla: 'Resolved within 24 Hours',
      outcome: 'Attendance ledger reconciled (+2 sessions credited)'
    },
    {
      type: 'Marks Correction',
      id: 'REQ-2026-0742',
      title: 'Mid-Term Lab Practical Scrutiny Verification',
      dept: 'Controller of Examinations (COE)',
      currentStage: 2,
      sla: 'Resolved within 48 Hours',
      outcome: 'Answer booklet re-evaluated by moderation board'
    },
    {
      type: 'Document Update',
      id: 'REQ-2026-0610',
      title: 'Demographic & Contact Phone Number Rectification',
      dept: 'Registrar Directorate',
      currentStage: 4,
      sla: 'Same-day Automated Sign-off',
      outcome: 'Student profile verified against Aadhaar / ID vault'
    },
    {
      type: 'Certificate Request',
      id: 'REQ-2026-0599',
      title: 'Official Bonafide Student Certificate for Passport',
      dept: 'Dean Student Welfare (DSW)',
      currentStage: 4,
      sla: 'Instant Digitally Signed PDF',
      outcome: 'Cryptographically signed PDF issued with verification QR'
    },
    {
      type: 'Leave Request',
      id: 'REQ-2026-0530',
      title: 'On-Duty Leave for Smart India Hackathon Finals',
      dept: 'Faculty Coordinator SET',
      currentStage: 3,
      sla: 'Direct Attendance Credit',
      outcome: 'Event participation approved by HOD and mentor'
    },
    {
      type: 'Academic Grievance',
      id: 'REQ-2026-0412',
      title: 'Classroom Projector HDMI Audio Repair Appeal',
      dept: 'Campus Estate & Maintenance',
      currentStage: 4,
      sla: 'Resolved in 12 Hours',
      outcome: 'Technician dispatched, room hardware certified operational'
    }
  ];

  const activeReq = EXAMPLES[selectedExample];

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-7 border border-[#E5E7EB] shadow-sm space-y-8">
      {/* 5-Stage Stepper Header */}
      <div className="pt-1 pb-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
          {STAGES.map((stg, idx) => {
            const Icon = stg.icon;
            const isPassed = idx < activeReq.currentStage;
            const isCurrent = idx === activeReq.currentStage;

            return (
              <div key={idx} aria-current={isCurrent ? 'step' : undefined} className="flex md:flex-col items-center md:text-center gap-3 md:gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${
                    isCurrent
                      ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                      : isPassed
                      ? 'bg-indigo-50 text-[#4F46E5] border-indigo-100'
                      : 'bg-white text-slate-400 border-slate-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span
                    className={`text-xs font-bold block ${
                      isCurrent ? 'text-[#4F46E5]' : isPassed ? 'text-[#15172B]' : 'text-slate-500'
                    }`}
                  >
                    {stg.title}
                  </span>
                  <span className="text-[11px] text-[#626B80] hidden md:block leading-tight mt-0.5">
                    {stg.desc}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Request Category Selector */}
      <div className="pt-4 border-t border-slate-100 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#626B80]">
            Select Request Type to Inspect Workflow:
          </span>
          <span className="text-xs font-semibold text-slate-700 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200 self-start sm:self-auto">
            SLA: {activeReq.sla}
          </span>
        </div>

        {/* 6 Example Request Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {EXAMPLES.map((ex, idx) => {
            const isSelected = selectedExample === idx;
            return (
              <button
                key={idx}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedExample(idx)}
                className={`p-2.5 rounded-xl text-left transition-all border text-xs flex flex-col justify-between space-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                  isSelected
                    ? 'bg-indigo-50/70 border-indigo-300 ring-2 ring-indigo-500/20 shadow-xs'
                    : 'bg-slate-50 hover:bg-slate-100 border-[#E5E7EB] text-[#626B80]'
                }`}
              >
                <span className={`text-[10px] font-mono font-bold ${isSelected ? 'text-[#4F46E5]' : 'text-slate-400'}`}>
                  {ex.id}
                </span>
                <span className="font-bold text-[#15172B] truncate block">
                  {ex.type}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Selected Request Snapshot Card */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-indigo-100 text-[#4F46E5] font-bold text-[10px] uppercase">
                {activeReq.type}
              </span>
              <span className="font-mono text-slate-400">{activeReq.id}</span>
            </div>
            <h4 className="font-extrabold text-[#15172B] text-sm">{activeReq.title}</h4>
            <p className="text-[#626B80] text-[11px]">
              Assigned Directorate: <span className="font-semibold text-slate-700">{activeReq.dept}</span> • {activeReq.outcome}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
            <span className="text-xs font-semibold text-[#626B80]">Current Stage:</span>
            <span className="px-3 py-1 rounded-md bg-indigo-50 text-indigo-800 font-semibold text-xs flex items-center gap-1.5 border border-indigo-200">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
              {STAGES[activeReq.currentStage].title}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
