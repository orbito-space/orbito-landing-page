import React, { useState } from 'react';
import {
  LayoutDashboard,
  Calendar,
  BookOpen,
  Activity,
  Layers,
  Building,
  Bell,
  Search,
  CheckCircle2,
  Clock,
  Sparkles,
  User,
  ShieldCheck,
  Award,
  Compass
} from 'lucide-react';

export const ProductDashboardMockup: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'student' | 'faculty' | 'coordinator' | 'admin'>('student');

  return (
    <div className="space-y-6">
      {/* Role Switcher Pill Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={() => setActiveTab('student')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'student'
              ? 'bg-[#4F46E5] text-white shadow-md shadow-indigo-500/20 ring-2 ring-indigo-600/20'
              : 'bg-white hover:bg-slate-100 text-[#626B80] border border-[#E5E7EB]'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>Student Workspace</span>
        </button>

        <button
          onClick={() => setActiveTab('faculty')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'faculty'
              ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-500/20 ring-2 ring-purple-600/20'
              : 'bg-white hover:bg-slate-100 text-[#626B80] border border-[#E5E7EB]'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>Faculty Suite</span>
        </button>

        <button
          onClick={() => setActiveTab('coordinator')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'coordinator'
              ? 'bg-pink-600 text-white shadow-md shadow-pink-500/20 ring-2 ring-pink-600/20'
              : 'bg-white hover:bg-slate-100 text-[#626B80] border border-[#E5E7EB]'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Coordinator Desk</span>
        </button>

        <button
          onClick={() => setActiveTab('admin')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'admin'
              ? 'bg-[#06B6D4] text-slate-900 shadow-md shadow-cyan-500/20 ring-2 ring-cyan-600/20'
              : 'bg-white hover:bg-slate-100 text-[#626B80] border border-[#E5E7EB]'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Admin Engine</span>
        </button>
      </div>

      {/* Perspective Container */}
      <div
        style={{ transform: 'perspective(1200px) rotateX(1.5deg)', transformOrigin: 'top center' }}
        className="relative mx-auto max-w-6xl rounded-3xl bg-linear-to-b from-slate-100/90 to-slate-200/50 p-2 sm:p-3 md:p-4 border border-[#E5E7EB] shadow-[0_25px_60px_-15px_rgba(21,23,43,0.08)] hover:rotate-0 transition-transform duration-500 ease-out"
      >
        {/* Browser Top Window Chrome Bar */}
        <div className="bg-[#15172B] rounded-t-2xl px-4 py-2.5 flex items-center justify-between text-xs text-slate-400 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
            <span className="ml-2 font-mono text-[11px] text-slate-300">orbito.university.portal/workspace</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 font-bold hidden sm:inline">
              Single Sign-On Active
            </span>
            <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-white/10 text-slate-300">
              Demo Environment
            </span>
          </div>
        </div>

        {/* Dashboard Application Shell Preview */}
        <div className="bg-[#F7F8FC] rounded-b-2xl border border-t-0 border-[#E5E7EB] overflow-hidden flex flex-col md:flex-row min-h-[540px]">
          {/* Mini Left Sidebar */}
          <aside className="w-full md:w-56 bg-white border-r border-[#E5E7EB] p-4 shrink-0 flex flex-col justify-between hidden sm:flex">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                <div className="w-7 h-7 rounded-lg bg-linear-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white font-black text-xs">
                  O
                </div>
                <div>
                  <span className="font-heading font-extrabold text-xs text-[#15172B] block leading-tight">ORBITO</span>
                  <span className="text-[9px] text-[#626B80] font-medium">Enterprise Campus ERP</span>
                </div>
              </div>

              {/* Navigation Items */}
              <nav className="space-y-1 text-xs">
                <div className="px-2.5 py-1.5 rounded-lg bg-indigo-50 font-bold text-[#4F46E5] flex items-center gap-2">
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg text-[#626B80] font-semibold flex items-center gap-2 hover:bg-slate-50 cursor-pointer">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Timetable Grid</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg text-[#626B80] font-semibold flex items-center gap-2 hover:bg-slate-50 cursor-pointer">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Courses & Labs</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg text-[#626B80] font-semibold flex items-center gap-2 hover:bg-slate-50 cursor-pointer">
                  <Activity className="w-3.5 h-3.5" />
                  <span>Attendance Risk</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg text-[#626B80] font-semibold flex items-center gap-2 hover:bg-slate-50 cursor-pointer">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Request Engine</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg text-[#626B80] font-semibold flex items-center gap-2 hover:bg-slate-50 cursor-pointer">
                  <Building className="w-3.5 h-3.5" />
                  <span>Campus Directory</span>
                </div>
              </nav>
            </div>

            {/* User Pill */}
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center gap-2 text-xs">
              <div className="w-7 h-7 rounded-full bg-[#4F46E5] text-white font-bold flex items-center justify-center text-[10px]">
                {activeTab === 'student' ? 'AS' : activeTab === 'faculty' ? 'AK' : activeTab === 'coordinator' ? 'PS' : 'AD'}
              </div>
              <div className="min-w-0">
                <span className="font-bold text-[#15172B] block truncate text-[11px]">
                  {activeTab === 'student'
                    ? 'Aarav Sharma'
                    : activeTab === 'faculty'
                    ? 'Dr. Amit Kumar'
                    : activeTab === 'coordinator'
                    ? 'Prof. Priya Sen'
                    : 'Administrator'}
                </span>
                <span className="text-[9px] text-[#626B80] font-mono">
                  {activeTab === 'student'
                    ? '230101041 • CSE'
                    : activeTab === 'faculty'
                    ? 'FAC-8021 • AI Lab'
                    : activeTab === 'coordinator'
                    ? 'CRD-1092 • Events'
                    : 'SYS-ADMIN • Root'}
                </span>
              </div>
            </div>
          </aside>

          {/* Main Dashboard Workspace Canvas */}
          <main className="flex-1 p-4 sm:p-5 space-y-4 overflow-hidden">
            {/* Top Bar inside app */}
            <div className="bg-white p-3 rounded-xl border border-[#E5E7EB] flex items-center justify-between text-xs shadow-2xs">
              <div className="flex items-center gap-2 text-[#626B80]">
                <span className="font-semibold text-[#15172B]">
                  {activeTab === 'student' ? 'Semester VII' : activeTab === 'faculty' ? 'Fall 2026' : activeTab === 'coordinator' ? 'Term Coordination' : 'System Root'}
                </span>
                <span>•</span>
                <span>Section CSE-A</span>
                <span>•</span>
                <span className="text-emerald-600 font-bold">Academic Session 2026-27</span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[11px] text-slate-400">
                  <Search className="w-3 h-3" />
                  <span>Global search (/)</span>
                </div>
                <div className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                  <Bell className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* STUDENT WORKSPACE VIEW */}
            {activeTab === 'student' && (
              <div className="space-y-4 animate-fade-in">
                {/* 3 Top Metric Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold text-[#626B80] uppercase">Overall Attendance</span>
                    <div className="flex items-baseline justify-between">
                      <strong className="text-2xl font-black font-mono text-[#15172B]">91.4%</strong>
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200/50">Safe Zone</span>
                    </div>
                    <span className="text-[10px] text-[#626B80]">Threshold: 75% • Margin: 6 classes</span>
                  </div>

                  <div className="p-3.5 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold text-[#626B80] uppercase">Cumulative CGPA</span>
                    <div className="flex items-baseline justify-between">
                      <strong className="text-2xl font-black font-mono text-[#7C3AED]">8.84</strong>
                      <span className="text-[10px] font-bold text-[#4F46E5] bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-200/50">Top 5%</span>
                    </div>
                    <span className="text-[10px] text-[#626B80]">120 Credits Completed</span>
                  </div>

                  <div className="p-3.5 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold text-[#626B80] uppercase">Pending Requests</span>
                    <div className="flex items-baseline justify-between">
                      <strong className="text-2xl font-black font-mono text-[#4F46E5]">1 Active</strong>
                      <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200/50">Under Review</span>
                    </div>
                    <span className="text-[10px] text-[#626B80]">Bonafide Certificate (REQ-0891)</span>
                  </div>
                </div>

                {/* Timetable & Course Progress Strip */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  {/* Today's Schedule */}
                  <div className="p-4 bg-white rounded-xl border border-[#E5E7EB] space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-blue-600" />
                        <h4 className="text-xs font-bold text-[#15172B]">Today's Class Schedule</h4>
                      </div>
                      <span className="text-[10px] font-mono text-[#626B80]">Monday, Oct 12</span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 rounded-lg bg-blue-50/80 border border-blue-200/80 flex items-center justify-between">
                        <div>
                          <span className="font-bold text-blue-950 block">CSE-401 Deep Learning</span>
                          <span className="text-[10px] text-blue-700">Dr. Amit Kumar • Block 3 · Room 402</span>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-blue-800 bg-blue-200/60 px-2 py-0.5 rounded">
                          09:00 – 10:00 AM
                        </span>
                      </div>

                      <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                        <div>
                          <span className="font-bold text-slate-800 block">CSE-403 Network Security</span>
                          <span className="text-[10px] text-slate-500">Prof. Sarah Miller • Block 2 · Room 201</span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-600">
                          11:15 – 12:15 PM
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Course Syllabus & Attendance Breakdown */}
                  <div className="p-4 bg-white rounded-xl border border-[#E5E7EB] space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <div className="flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-[#4F46E5]" />
                        <h4 className="text-xs font-bold text-[#15172B]">Active Semester Courses</h4>
                      </div>
                      <span className="text-[10px] text-[#4F46E5] font-bold">5 Registered</span>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div>
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="font-semibold text-slate-800">CSE-401 Deep Learning & Neural Nets</span>
                          <span className="font-mono font-bold text-emerald-600">88.0% (22/25)</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full w-[88%]" />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="font-semibold text-slate-800">CSE-405 Cloud Computing Architecture</span>
                          <span className="font-mono font-bold text-[#4F46E5]">85.0% (17/20)</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#4F46E5] rounded-full w-[85%]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity Feed */}
                <div className="p-3 bg-white rounded-xl border border-[#E5E7EB] flex items-center justify-between text-[11px] text-[#626B80]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Attendance verified for Deep Learning (Slot 2) by Dr. Amit Kumar</span>
                  </div>
                  <span className="font-mono text-slate-400">12 min ago</span>
                </div>
              </div>
            )}

            {/* FACULTY VIEW */}
            {activeTab === 'faculty' && (
              <div className="space-y-4 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold text-[#626B80] uppercase">Assigned Classes</span>
                    <strong className="text-2xl font-black font-mono text-[#15172B] block">4 Sections</strong>
                    <span className="text-[10px] text-[#626B80]">CSE-A, CSE-B, M.Tech AI</span>
                  </div>

                  <div className="p-3.5 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold text-[#626B80] uppercase">Attendance Marked</span>
                    <strong className="text-2xl font-black font-mono text-emerald-600 block">100% Up to Date</strong>
                    <span className="text-[10px] text-emerald-600">Last marked Today 10:00 AM</span>
                  </div>

                  <div className="p-3.5 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold text-[#626B80] uppercase">Pending Submissions</span>
                    <strong className="text-2xl font-black font-mono text-[#7C3AED] block">28 To Grade</strong>
                    <span className="text-[10px] text-[#626B80]">PyTorch CNN Assignment 1</span>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-xl border border-[#E5E7EB] space-y-2 text-xs">
                  <span className="font-bold text-[#15172B] block">One-Click Biometric & Digital Attendance Roster</span>
                  <div className="p-3 bg-slate-50 rounded-lg flex items-center justify-between border border-slate-200">
                    <div>
                      <span className="font-semibold text-slate-800 block">CSE-401 Deep Learning (Slot 2 • 64 Students)</span>
                      <span className="text-[10px] text-slate-500">Block 3 · Room 402</span>
                    </div>
                    <span className="px-3 py-1 rounded-md bg-emerald-600 text-white font-bold text-[10px]">
                      Attendance Submitted
                    </span>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="p-3 bg-white rounded-xl border border-[#E5E7EB] flex items-center justify-between text-[11px] text-[#626B80]">
                  <div className="flex items-center gap-2">
                    <Award className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                    <span>Graded 16 mid-term assignments for Section CSE-A</span>
                  </div>
                  <span className="font-mono text-slate-400">1 hour ago</span>
                </div>
              </div>
            )}

            {/* COORDINATOR VIEW */}
            {activeTab === 'coordinator' && (
              <div className="space-y-4 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold text-[#626B80] uppercase">Approvals Queue</span>
                    <strong className="text-2xl font-black font-mono text-pink-600 block">6 Pending</strong>
                    <span className="text-[10px] text-[#626B80]">3 Event venues, 3 Requests</span>
                  </div>

                  <div className="p-3.5 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold text-[#626B80] uppercase">Active Campus Events</span>
                    <strong className="text-2xl font-black font-mono text-[#4F46E5] block">3 Flagship Fests</strong>
                    <span className="text-[10px] text-[#626B80]">Technovate 2026, HackSharda</span>
                  </div>

                  <div className="p-3.5 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold text-[#626B80] uppercase">Timetable Coordination</span>
                    <strong className="text-2xl font-black font-mono text-emerald-600 block">Zero Slot Clashes</strong>
                    <span className="text-[10px] text-emerald-600">All classrooms synchronized</span>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-xl border border-[#E5E7EB] space-y-2 text-xs">
                  <span className="font-bold text-[#15172B] block">Universal Requests & Approvals Routing</span>
                  <div className="p-3 bg-pink-50/50 rounded-lg flex items-center justify-between border border-pink-200/60">
                    <div>
                      <span className="font-semibold text-slate-800 block">Smart India Hackathon On-Duty Leave Verification</span>
                      <span className="text-[10px] text-pink-700">Team Nebula (4 Students)</span>
                    </div>
                    <span className="px-3 py-1 rounded-md bg-pink-600 text-white font-bold text-[10px]">
                      Approve Request
                    </span>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="p-3 bg-white rounded-xl border border-[#E5E7EB] flex items-center justify-between text-[11px] text-[#626B80]">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-pink-500 shrink-0" />
                    <span>Venue sanctioned for HackSharda 2026 at Central Auditorium</span>
                  </div>
                  <span className="font-mono text-slate-400">45 min ago</span>
                </div>
              </div>
            )}

            {/* ADMIN VIEW */}
            {activeTab === 'admin' && (
              <div className="space-y-4 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold text-[#626B80] uppercase">Total Active Users</span>
                    <strong className="text-2xl font-black font-mono text-[#15172B] block">14,820</strong>
                    <span className="text-[10px] text-emerald-600 font-semibold">99.98% System Uptime</span>
                  </div>

                  <div className="p-3.5 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold text-[#626B80] uppercase">TRBAC Roles</span>
                    <strong className="text-2xl font-black font-mono text-[#7C3AED] block">4 Core + 7 TRBAC</strong>
                    <span className="text-[10px] text-[#626B80]">CR, SPR, Evaluator Expiring</span>
                  </div>

                  <div className="p-3.5 bg-white rounded-xl border border-[#E5E7EB] space-y-1">
                    <span className="text-[10px] font-bold text-[#626B80] uppercase">Audit Log Stream</span>
                    <strong className="text-2xl font-black font-mono text-[#06B6D4] block">Live Monitored</strong>
                    <span className="text-[10px] text-[#626B80]">Zero unauthorized anomalies</span>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-xl border border-[#E5E7EB] space-y-2 text-xs">
                  <span className="font-bold text-[#15172B] block">Field-Level MIS Privacy Matrix & Access Rules</span>
                  <div className="p-3 bg-slate-50 rounded-lg flex items-center justify-between border border-slate-200">
                    <span className="font-semibold text-slate-800">Student Contact Details: Restricted to Dean & Mentors</span>
                    <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-mono text-[10px] font-bold">
                      ENFORCED
                    </span>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="p-3 bg-white rounded-xl border border-[#E5E7EB] flex items-center justify-between text-[11px] text-[#626B80]">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                    <span>TRBAC policy verified: Semester VII grade release locked until COE sign-off</span>
                  </div>
                  <span className="font-mono text-slate-400">10 min ago</span>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
