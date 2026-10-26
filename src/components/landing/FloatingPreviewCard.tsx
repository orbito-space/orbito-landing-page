import React from 'react';
import { Activity, Clock, CheckCircle2, MapPin, ArrowUpRight, Wifi, Circle, FileCheck } from 'lucide-react';

export const FloatingAttendanceCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-[#E5E7EB] shadow-[0_10px_30px_rgba(21,23,43,0.08)] text-[#15172B] space-y-2.5 pointer-events-auto transition-transform hover:-translate-y-1 ${className}`}
  >
    <div className="flex items-center justify-between gap-3 pb-1.5 border-b border-slate-100">
      <div className="flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-md bg-slate-50 text-[#4F46E5] flex items-center justify-center border border-slate-200/80">
          <Activity className="w-3 h-3" />
        </div>
        <span className="text-[10px] font-bold text-[#626B80] uppercase tracking-wider">Attendance Status</span>
      </div>
      <span className="text-[8.5px] font-mono font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200/60">
        SAFE ZONE
      </span>
    </div>

    <div className="flex items-baseline justify-between gap-2">
      <div>
        <div className="text-xl font-extrabold font-mono text-[#15172B] leading-none">
          91.4%
        </div>
        <span className="text-[10px] text-[#626B80] font-medium">B.Tech CSE Semester VII</span>
      </div>
      <div className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5">
        <ArrowUpRight className="w-3 h-3" />
        <span>+2.3% margin</span>
      </div>
    </div>

    {/* Clean stat row replacing the progress bar */}
    <div className="grid grid-cols-3 gap-1.5 pt-0.5">
      <div className="text-center bg-slate-50 rounded-lg py-1.5 border border-slate-100">
        <div className="text-[11px] font-extrabold font-mono text-[#15172B]">22</div>
        <div className="text-[9px] text-[#626B80]">Present</div>
      </div>
      <div className="text-center bg-slate-50 rounded-lg py-1.5 border border-slate-100">
        <div className="text-[11px] font-extrabold font-mono text-slate-400">25</div>
        <div className="text-[9px] text-[#626B80]">Total</div>
      </div>
      <div className="text-center bg-emerald-50 rounded-lg py-1.5 border border-emerald-100">
        <div className="text-[11px] font-extrabold font-mono text-emerald-700">+6</div>
        <div className="text-[9px] text-emerald-600">Buffer</div>
      </div>
    </div>

    <div className="pt-0.5 flex items-center justify-between text-[8.5px] text-slate-400 font-mono">
      <span>Sample interface data</span>
      <span className="flex items-center gap-1 text-emerald-600 font-bold">
        <Wifi className="w-2.5 h-2.5" />
        Live Sync
      </span>
    </div>
  </div>
);

export const FloatingTimetableCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-[#E5E7EB] shadow-[0_10px_30px_rgba(21,23,43,0.08)] text-[#15172B] space-y-2 pointer-events-auto transition-transform hover:-translate-y-1 ${className}`}
  >
    <div className="flex items-center justify-between gap-3 pb-1.5 border-b border-slate-100">
      <div className="flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-md bg-slate-50 text-[#4F46E5] flex items-center justify-center border border-slate-200/80">
          <Clock className="w-3 h-3" />
        </div>
        <span className="text-[10px] font-bold text-[#626B80] uppercase tracking-wider">Next Live Class</span>
      </div>
      <span className="text-[8.5px] font-mono font-bold text-[#4F46E5] bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-200/60">
        IN 25 MIN
      </span>
    </div>

    <div>
      <h4 className="text-xs font-bold text-[#15172B] leading-snug">
        Deep Learning &amp; Neural Networks
      </h4>
      <p className="text-[10px] text-[#626B80]">Dr. Amit Kumar · Slot 2</p>
    </div>

    <div className="flex items-center justify-between text-[10px] font-medium text-[#626B80] pt-1 border-t border-slate-100">
      <span className="flex items-center gap-1 font-mono font-semibold text-[#15172B]">
        <MapPin className="w-3 h-3 text-slate-400" />
        Block 3 · Room 402
      </span>
      <span className="font-mono text-[#626B80]">10:15 – 11:15 AM</span>
    </div>

    <div className="pt-0.5 flex items-center justify-between text-[8.5px] text-slate-400 font-mono">
      <span>Sample interface data</span>
      <span className="flex items-center gap-1 text-[#4F46E5] font-bold">
        <Circle className="w-2.5 h-2.5 fill-[#4F46E5] text-[#4F46E5]" />
        Active Slot
      </span>
    </div>
  </div>
);

export const FloatingRequestCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-[#E5E7EB] shadow-[0_10px_30px_rgba(21,23,43,0.08)] text-[#15172B] space-y-2 pointer-events-auto transition-transform hover:-translate-y-1 ${className}`}
  >
    <div className="flex items-center justify-between gap-3 pb-1.5 border-b border-slate-100">
      <div className="flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-md bg-slate-50 text-[#4F46E5] flex items-center justify-center border border-slate-200/80">
          <CheckCircle2 className="w-3 h-3" />
        </div>
        <span className="text-[10px] font-bold text-[#626B80] uppercase tracking-wider">Universal Workflow</span>
      </div>
      <span className="text-[8.5px] font-mono font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200/60">
        APPROVED
      </span>
    </div>

    <div>
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-mono text-slate-400 font-semibold">REQ-2026-0891</span>
        <span className="text-[9px] text-[#626B80]">Just now</span>
      </div>
      <h4 className="text-xs font-bold text-[#15172B] leading-snug mt-0.5">
        Bonafide Academic Certificate
      </h4>
    </div>

    <div className="flex items-center gap-1.5 text-[10px] text-[#626B80] bg-slate-50 p-1.5 rounded-lg border border-slate-100">
      <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
      <span>Signed digital certificate ready for download</span>
    </div>

    <div className="pt-0.5 flex items-center justify-between text-[8.5px] text-slate-400 font-mono">
      <span>Sample interface data</span>
      <span className="flex items-center gap-1 text-[#7C3AED] font-bold">
        <FileCheck className="w-2.5 h-2.5" />
        Verified Sign-off
      </span>
    </div>
  </div>
);
