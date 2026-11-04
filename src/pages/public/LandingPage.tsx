import React, { useState } from 'react';
import { useAppNavigate as useNavigate } from '../../lib/navigation';
import {
  Sparkles,
  UserCheck,
  ShieldCheck,
  Compass,
  ArrowRight,
  BookOpen,
  Calendar,
  Activity,
  Layers,
  Award,
  Building,
  Lock,
  Globe,
  CheckCircle2,
  Menu,
  X,
  FileText,
  FileSpreadsheet,
  GraduationCap,
  Users,
  Briefcase,
  HelpCircle,
  Clock,
  Shield,
  FileCheck2
} from 'lucide-react';
import { UserRole } from '../../types';
import { OrbitoHero3D } from '../../components/landing/OrbitoHero3D';
import { ProductDashboardMockup } from '../../components/landing/ProductDashboardMockup';
import { CampusExplorerSearch } from '../../components/landing/CampusExplorerSearch';
import { WorkflowEngineAnimation } from '../../components/landing/WorkflowEngineAnimation';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`transition-shadow duration-200 ${className}`}
    >
      {children}
    </div>
  );
};

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Four Roles Definition as requested by prompt
  const ROLES = [
    {
      role: 'STUDENT' as UserRole,
      title: 'Student',
      loginRoute: '/login/student',
      description: 'Courses, attendance, timetable, grades, assignments, events, and campus services.',
      icon: GraduationCap,
    },
    {
      role: 'FACULTY' as UserRole,
      title: 'Faculty',
      loginRoute: '/login/faculty',
      description: 'Teaching, attendance, course materials, assignments, grading, and mentoring.',
      icon: UserCheck,
    },
    {
      role: 'COORDINATOR' as UserRole,
      title: 'Coordinator',
      loginRoute: '/login/coordinator',
      description: 'Academic coordination, event operations, placements, timetables, and approvals.',
      icon: Compass,
    },
    {
      role: 'ADMIN' as UserRole,
      title: 'Admin',
      loginRoute: '/login/admin',
      description: 'User management, policies, permissions, reporting, and university configuration.',
      icon: ShieldCheck,
    }
  ];

  // Structured University Ecosystem Modules (Exact categories & module titles from prompt)
  const academicModules = [
    { title: 'Courses and Materials', desc: 'Syllabus units, downloadable lecture notes, and question paper repository', icon: BookOpen },
    { title: 'Course Registration', desc: 'Semester credit selection, prerequisite validation, and elective allocation', icon: FileSpreadsheet },
    { title: 'Attendance', desc: 'Real-time percentage analytics, threshold warning radar, and simulator', icon: Activity },
    { title: 'Marks and Grades', desc: 'Continuous evaluation components, midterm reviews, and grade card summaries', icon: Award },
    { title: 'Timetable', desc: 'Slot-based schedule matrix with live classroom change notifications', icon: Calendar },
    { title: 'Academic Calendar', desc: 'Semester milestones, exam windows, convocation dates, and official holidays', icon: Clock },
    { title: 'Assignments', desc: 'Digital homework dropboxes, rubric reviews, and instant instructor feedback', icon: FileText },
    { title: 'Examination Information', desc: 'Hall tickets, invigilation plans, seat allocations, and COE grade releases', icon: CheckCircle2 }
  ];

  const campusModules = [
    { title: 'Events', desc: 'Flagship competitions, hackathons, live team formation, and QR admission badges', icon: Calendar },
    { title: 'Clubs and Societies', desc: 'Technical chapters, cultural guilds, leadership roles, and club budgets', icon: Users },
    { title: 'Campus Directory', desc: 'Searchable building maps, Dean offices, HOD cabins, and direct contact extensions', icon: Building },
    { title: 'Faculty Directory', desc: 'Faculty profiles, office consultation hours, and mentee progress oversight', icon: UserCheck },
    { title: 'Student Services', desc: 'Student welfare programs, concession vouchers, and council governance (DSW)', icon: Globe }
  ];

  const operationsModules = [
    { title: 'Requests and Workflows', desc: 'Track bonafide certificates, section changes, and corrections live', icon: Layers },
    { title: 'Grievances', desc: 'Ombudsman cell hearings, anonymous reporting, and SLA tracking', icon: Shield },
    { title: 'Documents', desc: 'Official digital transcripts for higher studies (WES) and migration certificates', icon: FileCheck2 },
    { title: 'University Guidelines', desc: 'Statutory policies, grading regulations, and academic conduct manual', icon: BookOpen },
    { title: 'FAQ', desc: 'Searchable knowledgebase for student procedures and IT setup', icon: HelpCircle },
    { title: 'Fees', desc: 'Tuition statements, online bank clearances, and caution money refunds', icon: Briefcase },
    { title: 'Placement', desc: 'Top tier campus drives, CTC stats, mock interviews, and job offers', icon: Award },
    { title: 'Student Profile and Skills', desc: 'Verified academic credentials, coding profiles, and validated skills', icon: GraduationCap }
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#15172B] font-sans overflow-x-hidden selection:bg-indigo-500/20 selection:text-indigo-900">
      {/* 1. STICKY TOP NAVIGATION */}
      <header className="sticky top-0 z-50 h-16 bg-white/85 backdrop-blur-md border-b border-[#E5E7EB] transition-all">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          {/* Brand Left: ORBITO symbol + wordmark */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-8 h-8 rounded-xl bg-[#4F46E5] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="font-heading font-extrabold text-lg tracking-tight text-[#15172B] block leading-none">
                ORBITO
              </span>
              <span className="text-[9px] font-bold text-[#4F46E5] tracking-wider uppercase block mt-0.5">
                Campus OS
              </span>
            </div>
          </div>

          {/* Center Links (Desktop): Platform, Academics, Campus, Workflows, About */}
          <nav className="hidden md:flex items-center gap-8 text-[13.5px] font-semibold text-[#626B80]">
            <a href="#platform" className="hover:text-[#4F46E5] transition-colors">Platform</a>
            <a href="#academics" className="hover:text-[#4F46E5] transition-colors">Academics</a>
            <a href="#campus" className="hover:text-[#4F46E5] transition-colors">Campus</a>
            <a href="#workflows" className="hover:text-[#4F46E5] transition-colors">Workflows</a>
            <a href="#about" className="hover:text-[#4F46E5] transition-colors">About</a>
          </nav>

          {/* Right Action Buttons: Sign In, Get Started */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => navigate('/login')}
              className="px-4 py-2 rounded-xl text-[13px] font-bold text-[#15172B] hover:text-[#4F46E5] bg-slate-100 hover:bg-slate-200/80 border border-[#E5E7EB] transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate('/login/student')}
              className="px-4 py-2 rounded-xl text-[13px] font-bold text-white bg-[#4F46E5] hover:bg-indigo-700 shadow-xs shadow-indigo-500/25 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
            aria-label="Toggle mobile navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Responsive Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#E5E7EB] px-6 py-4 space-y-3 shadow-lg animate-fade-in">
            <div className="flex flex-col space-y-2.5 text-sm font-semibold text-[#626B80]">
              <a href="#platform" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#4F46E5]">Platform</a>
              <a href="#academics" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#4F46E5]">Academics</a>
              <a href="#campus" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#4F46E5]">Campus</a>
              <a href="#workflows" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#4F46E5]">Workflows</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#4F46E5]">About</a>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
              <button
                onClick={() => { setMobileMenuOpen(false); navigate('/login'); }}
                className="flex-1 py-2.5 rounded-xl text-xs font-bold text-[#15172B] bg-slate-100 border border-[#E5E7EB]"
              >
                Sign In
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); navigate('/login/student'); }}
                className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white bg-[#4F46E5]"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION (TWO-COLUMN DESKTOP LAYOUT WITH 3D ORBITO SCENE) */}
      <section id="platform" className="relative max-w-7xl mx-auto px-6 pt-8 pb-16 lg:pt-14 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column: Eyebrow, Headline, Value Prop & Buttons */}
          <div className="lg:col-span-6 space-y-6 text-left z-10">
            {/* Small eyebrow label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5]" />
              <span>UNIVERSITY EXPERIENCE PLATFORM</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#15172B] leading-[1.12]">
              One platform.{' '}
              <br />
              <span className="text-[#4F46E5]">
                Every academic journey.
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base text-[#626B80] max-w-lg leading-relaxed font-normal">
              Bring academics, campus services, events, and university operations together in one connected platform.
            </p>

            {/* Primary Action Buttons: Explore ORBITO & Sign In */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#showcase"
                className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#4F46E5] hover:bg-indigo-700 shadow-md shadow-indigo-500/25 hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Explore ORBITO</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => navigate('/login')}
                className="px-6 py-3 rounded-xl text-sm font-bold text-[#15172B] hover:text-[#4F46E5] bg-white hover:bg-slate-50 border border-[#E5E7EB] shadow-2xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4 text-[#626B80]" />
                <span>Sign In</span>
              </button>
            </div>

            {/* Sub-label */}
            <p className="text-xs text-[#626B80] pt-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>One connected experience for Students, Faculty, Coordinators and Administrators.</span>
            </p>
          </div>

          {/* Right Column: Interactive ORBITO ecosystem */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="w-full max-w-2xl">
              <OrbitoHero3D />
            </div>
          </div>
        </div>
      </section>

      {/* 3. ROLE SELECTION SECTION ("One platform. Four connected workspaces.") */}
      <section id="workspaces" className="max-w-7xl mx-auto px-6 py-14 border-t border-[#E5E7EB]">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider block">
            ROLE-BASED WORKSPACES
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#15172B]">
            One platform. Four connected workspaces.
          </h2>
          <p className="text-xs sm:text-sm text-[#626B80] leading-relaxed">
            Every role gets the tools, information, and permissions relevant to its responsibilities.
          </p>
        </div>

        {/* 4 Professional Role Cards Grid with 3D Tilt */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ROLES.map(roleItem => {
            const Icon = roleItem.icon;

            return (
              <TiltCard
                key={roleItem.role}
                onClick={() => navigate(roleItem.loginRoute)}
                className="cursor-pointer"
              >
                <div className="h-full bg-white rounded-2xl p-5 border border-[#E5E7EB] hover:border-indigo-200 hover:shadow-sm group flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-[#4F46E5] bg-indigo-50 border border-indigo-100">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase border border-slate-200 bg-slate-50 text-slate-600">
                        {roleItem.title}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-extrabold text-[#15172B] group-hover:text-[#4F46E5] transition-colors">
                      {roleItem.title}
                    </h3>

                    <p className="text-xs text-[#626B80] leading-relaxed mt-2">
                      {roleItem.description}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-slate-100">
                    <button
                      type="button"
                      className="w-full py-2.5 rounded-xl font-semibold text-xs bg-slate-50 hover:bg-indigo-50 text-[#15172B] group-hover:text-[#4F46E5] transition-colors flex items-center justify-center gap-1.5 border border-slate-200 cursor-pointer"
                    >
                      <span>Continue as {roleItem.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </section>

      {/* 4. PRODUCT SHOWCASE SECTION ("Your university, connected.") */}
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

      {/* 5. UNIVERSITY ECOSYSTEM SECTION (ACADEMICS, CAMPUS LIFE, OPERATIONS) */}
      <section id="academics" className="max-w-7xl mx-auto px-6 py-14 border-t border-[#E5E7EB]">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider block">
            UNIVERSITY ECOSYSTEM
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#15172B]">
            21+ Modules Connecting Every Department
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
                    className="p-4 rounded-xl bg-white border border-[#E5E7EB] hover:border-indigo-300 hover:shadow-xs transition-all space-y-2 group cursor-default"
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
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

      {/* 6. INTERACTIVE CAMPUS EXPLORER SEARCH */}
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

      {/* 7. WORKFLOW VISUALIZATION ("From request to resolution.") */}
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

      {/* 8. FINAL CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-t border-[#E5E7EB]">
        <div className="rounded-2xl bg-slate-50 p-8 sm:p-12 border border-[#E5E7EB] text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700">
              <Layers className="w-3.5 h-3.5 text-[#4F46E5]" aria-hidden="true" />
              <span>ORBITO ENTERPRISE PLATFORM</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#15172B] tracking-tight">
              Bring your university experience together.
            </h2>

            <p className="text-xs sm:text-sm text-[#626B80] leading-relaxed max-w-lg mx-auto">
              Explore a connected platform for academics, campus life, and university operations.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => navigate('/login/student')}
                className="px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#4F46E5] hover:bg-indigo-700 shadow-md shadow-indigo-500/25 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/login')}
                className="px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-[#15172B] hover:text-[#4F46E5] bg-white hover:bg-slate-50 border border-[#E5E7EB] transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4 text-slate-400" />
                <span>Sign In</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer id="about" className="border-t border-[#E5E7EB] bg-white py-12 px-6 text-xs text-[#626B80]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          {/* Col 1: Brand & Identity */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#4F46E5] flex items-center justify-center text-white">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span className="font-heading font-extrabold text-base text-[#15172B]">ORBITO</span>
            </div>
            <p className="text-xs text-[#626B80] leading-relaxed max-w-sm">
              Unified University Digital Operating Platform connecting student academics, faculty instruction, approvals, and administration.
            </p>
            <p className="text-[11px] text-slate-400 font-mono">
              Designed as a final-year B.Tech CSE enterprise reference implementation.
            </p>
          </div>

          {/* Col 2: Platform Sections */}
          <div className="space-y-2.5">
            <h4 className="font-extrabold text-[#15172B] uppercase tracking-wider text-[11px]">Platform</h4>
            <ul className="space-y-1.5">
              <li><a href="#platform" className="hover:text-[#4F46E5] transition-colors">Overview</a></li>
              <li><a href="#workspaces" className="hover:text-[#4F46E5] transition-colors">Workspaces</a></li>
              <li><a href="#showcase" className="hover:text-[#4F46E5] transition-colors">Interface Preview</a></li>
              <li><a href="#workflows" className="hover:text-[#4F46E5] transition-colors">Request Engine</a></li>
            </ul>
          </div>

          {/* Col 3: Academic Modules */}
          <div className="space-y-2.5">
            <h4 className="font-extrabold text-[#15172B] uppercase tracking-wider text-[11px]">Academic Modules</h4>
            <ul className="space-y-1.5">
              <li><a href="#academics" className="hover:text-[#4F46E5] transition-colors">Courses & Syllabus</a></li>
              <li><a href="#academics" className="hover:text-[#4F46E5] transition-colors">Attendance Radar</a></li>
              <li><a href="#academics" className="hover:text-[#4F46E5] transition-colors">Timetable Grid</a></li>
              <li><a href="#academics" className="hover:text-[#4F46E5] transition-colors">Marks & Grades</a></li>
            </ul>
          </div>

          {/* Col 4: Campus Services & Auth */}
          <div className="space-y-2.5">
            <h4 className="font-extrabold text-[#15172B] uppercase tracking-wider text-[11px]">Campus Portals</h4>
            <ul className="space-y-1.5">
              <li><button onClick={() => navigate('/login/student')} className="hover:text-[#4F46E5] text-left cursor-pointer transition-colors">Student Portal</button></li>
              <li><button onClick={() => navigate('/login/faculty')} className="hover:text-[#4F46E5] text-left cursor-pointer transition-colors">Faculty Suite</button></li>
              <li><button onClick={() => navigate('/login/coordinator')} className="hover:text-[#4F46E5] text-left cursor-pointer transition-colors">Coordinator Desk</button></li>
              <li><button onClick={() => navigate('/login/admin')} className="hover:text-[#4F46E5] text-left cursor-pointer transition-colors">Admin Engine</button></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
          <p>© 2026 ORBITO Platform • Sharda University Enterprise ERP Reference.</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Knowledge Park III, Greater Noida</span>
            <button onClick={() => navigate('/login')} className="font-bold text-[#4F46E5] hover:underline cursor-pointer">
              Single Sign-On
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
