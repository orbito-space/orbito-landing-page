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
    { title: 'Submitted', desc: 'Digital request registered with student ID verification', icon: FileText, color: 'bg-blue-600', text: 'text-blue-600' },
    { title: 'Under Review', desc: 'Assigned to course instructor or departmental coordinator', icon: Clock, color: 'bg-amber-600', text: 'text-amber-600' },
    { title: 'Verification', desc: 'Biometric records, logbook & audit ledger cross-validation', icon: ShieldCheck, color: 'bg-purple-600', text: 'text-purple-600' },
    { title: 'Approved', desc: 'Formal authorization by Head of Dept or Academic Dean', icon: CheckCircle2, color: 'bg-indigo-600', text: 'text-indigo-600' },
    { title: 'Completed', desc: 'Signed digital certificate or official ledger update released', icon: FileCheck2, color: 'bg-emerald-600', text: 'text-emerald-600' }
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
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-[0_10px_35px_rgba(21,23,43,0.05)] space-y-8">
      {/* 5-Stage Stepper Header */}
      <div className="relative pt-4 pb-2">
        {/* Progress Background Line */}
        <div className="hidden md:block absolute top-9 left-12 right-12 h-0.5 bg-slate-200 z-0">
          <div
            className="h-full bg-linear-to-r from-blue-600 via-indigo-600 to-emerald-600 transition-all duration-500 ease-out"
            style={{ width: `${(activeReq.currentStage / (STAGES.length - 1)) * 100}%` }}
          />
        </div>

        {/* 5 Stages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
          {STAGES.map((stg, idx) => {
            const Icon = stg.icon;
            const isPassed = idx <= activeReq.currentStage;
            const isCurrent = idx === activeReq.currentStage;

            return (
              <div key={idx} className="flex md:flex-col items-center md:text-center gap-3 md:gap-2">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white transition-all shadow-xs shrink-0 ${
                    isPassed
                      ? `${stg.color} ring-4 ring-slate-50`
                      : 'bg-slate-200 text-slate-400'
                  } ${isCurrent ? 'scale-110 shadow-md ring-indigo-200 ring-4' : ''}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span
                    className={`text-xs font-extrabold block ${
                      isPassed ? 'text-[#15172B]' : 'text-slate-400'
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
          <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200/60 self-start sm:self-auto">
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
                onClick={() => setSelectedExample(idx)}
                className={`p-2.5 rounded-xl text-left transition-all border text-xs flex flex-col justify-between space-y-1 ${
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
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center gap-1.5 border border-emerald-200/60">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
              {STAGES[activeReq.currentStage].title}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
