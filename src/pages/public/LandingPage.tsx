import React, { useState, useRef } from 'react';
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
import {
  FloatingAttendanceCard,
  FloatingTimetableCard,
  FloatingRequestCard
} from '../../components/landing/FloatingPreviewCard';
import { ProductDashboardMockup } from '../../components/landing/ProductDashboardMockup';
import { CampusExplorerSearch } from '../../components/landing/CampusExplorerSearch';
import { WorkflowEngineAnimation } from '../../components/landing/WorkflowEngineAnimation';

// Interactive 3D Tilt Card wrapper
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, className = '', onClick }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    setTransform(`perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0px)');
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transform || undefined,
        transition: transform ? 'transform 0.1s ease-out' : 'transform 0.3s ease-out'
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
};

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What is ORBITO INTELLIGENCE?',
      answer: 'ORBITO INTELLIGENCE aims to build integrated software products that connect organisational information, workflows, and operations into a more coherent operating model.'
    },
    {
      question: 'What does “Organisations to Operations” mean?',
      answer: 'It expresses the goal of helping organisations translate their objectives into connected, efficient, and informed operations that are easier to manage and improve.'
    },
    {
      question: 'What problem is ORBITO INTELLIGENCE trying to solve?',
      answer: 'Many organisations rely on disconnected systems, spreadsheets, and manual coordination. ORBITO INTELLIGENCE aims to reduce that fragmentation by connecting information and workflows more intelligently.'
    },
    {
      question: 'What is the vision of ORBITO INTELLIGENCE?',
      answer: 'To transform fragmented processes into connected, intelligent operational ecosystems that support clarity, informed decisions, and sustainable growth.'
    },
    {
      question: 'What is the mission of ORBITO INTELLIGENCE?',
      answer: 'To make powerful operational software more accessible through adaptable, well-engineered platforms that reduce the burden of building and maintaining complex systems.'
    },
    {
      question: 'Who can benefit from ORBITO’s approach?',
      answer: 'Organisations seeking better-connected operations can benefit, particularly educational institutions and other resource-constrained institutions that need practical and scalable operating software.'
    },
    {
      question: 'How can connected systems improve operations?',
      answer: 'Better-connected information and workflows can reduce manual coordination, make information easier to use, and support better-informed decisions across teams and functions.'
    },
    {
      question: 'Is ORBITO INTELLIGENCE a single product or a broader initiative?',
      answer: 'It is best understood as an initiative focused on integrated software products and platforms, rather than a single fixed product or feature set.'
    },
    {
      question: 'Does ORBITO INTELLIGENCE use AI or automation?',
      answer: 'The documented focus is on turning organisational information into useful insights and streamlining workflows. The public material does not specify concrete AI capabilities or integrations beyond that direction.'
    },
    {
      question: 'How can I learn more about ORBITO INTELLIGENCE?',
      answer: 'You can explore the About page for the company vision, mission, and philosophy, or continue through the existing platform experience to understand the broader ORBITO ecosystem.'
    }
  ];

  // Four Roles Definition as requested by prompt
  const ROLES = [
    {
      role: 'STUDENT' as UserRole,
      title: 'Student',
      loginRoute: '/login/student',
      description: 'Courses, attendance, timetable, grades, assignments, events, and campus services.',
      icon: GraduationCap,
      color: '#4F46E5',
      badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
      accentBorder: 'hover:border-indigo-400'
    },
    {
      role: 'FACULTY' as UserRole,
      title: 'Faculty',
      loginRoute: '/login/faculty',
      description: 'Teaching, attendance, course materials, assignments, grading, and mentoring.',
      icon: UserCheck,
      color: '#7C3AED',
      badgeBg: 'bg-purple-50 text-purple-700 border-purple-200/80',
      accentBorder: 'hover:border-purple-400'
    },
    {
      role: 'COORDINATOR' as UserRole,
      title: 'Coordinator',
      loginRoute: '/login/coordinator',
      description: 'Academic coordination, event operations, placements, timetables, and approvals.',
      icon: Compass,
      color: '#DB2777',
      badgeBg: 'bg-pink-50 text-pink-700 border-pink-200/80',
      accentBorder: 'hover:border-pink-400'
    },
    {
      role: 'ADMIN' as UserRole,
      title: 'Admin',
      loginRoute: '/login/admin',
      description: 'User management, policies, permissions, reporting, and university configuration.',
      icon: ShieldCheck,
      color: '#0891B2',
      badgeBg: 'bg-cyan-50 text-cyan-800 border-cyan-200/80',
      accentBorder: 'hover:border-cyan-400'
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
    { title: 'Events', desc: 'Flagship competitions, hackathons, live team formation, and QR admission badges', icon: Sparkles },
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
            <div className="w-8 h-8 rounded-xl bg-linear-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white shadow-xs shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="font-heading font-extrabold text-[15px] tracking-tight text-[#15172B] block leading-none">
                ORBITO INTELLIGENCE
              </span>
              <span className="text-[9px] font-bold text-[#4F46E5] tracking-[0.18em] uppercase block mt-0.5">
                Organisations to Operations
              </span>
            </div>
          </div>

          {/* Center Links (Desktop): Platform, Academics, Campus, Workflows, About */}
          <nav className="hidden md:flex items-center gap-8 text-[13.5px] font-semibold text-[#626B80]">
            <a href="#platform" className="hover:text-[#4F46E5] transition-colors">Platform</a>
            <a href="#academics" className="hover:text-[#4F46E5] transition-colors">Academics</a>
            <a href="#campus" className="hover:text-[#4F46E5] transition-colors">Campus</a>
            <a href="#workflows" className="hover:text-[#4F46E5] transition-colors">Workflows</a>
            <a href="/about" className="hover:text-[#4F46E5] transition-colors">About</a>
          </nav>

          {/* Right Action Buttons: Sign In, Get Started */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => navigate('/login')}
              className="btn btn-outline btn-sm"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate('/login/student')}
              className="btn btn-primary btn-sm"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="btn btn-icon md:hidden"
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
              <a href="/about" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#4F46E5]">About</a>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
              <button
                onClick={() => { setMobileMenuOpen(false); navigate('/login'); }}
                className="btn btn-outline btn-sm flex-1"
              >
                Sign In
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); navigate('/login/student'); }}
                className="btn btn-primary btn-sm flex-1"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION (TWO-COLUMN DESKTOP LAYOUT WITH 3D ORBITO SCENE) */}
      <section id="platform" className="relative max-w-7xl mx-auto px-6 pt-8 pb-16 lg:pt-14 lg:pb-24">
        {/* Subtle background glow spots */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-linear-to-tr from-indigo-200/25 via-purple-200/20 to-cyan-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column: Eyebrow, Headline, Value Prop & Buttons */}
          <div className="lg:col-span-6 space-y-6 text-left z-10">
            {/* Small eyebrow label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0EDFF] border border-indigo-200 text-xs font-bold text-[#4F46E5]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] animate-ping" />
              <span>UNIVERSITY EXPERIENCE PLATFORM</span>
            </div>

            {/* Headline with subtle indigo-purple gradient on selected words */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#15172B] leading-[1.12]">
              One platform.{' '}
              <br />
              <span className="bg-linear-to-r from-[#4F46E5] via-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
                Every academic journey.
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base text-[#626B80] max-w-lg leading-relaxed font-normal">
              Bring academics, campus services, events, and university operations together in one connected platform.
            </p>

            {/* Primary Action Buttons: Explore ORBITO INTELLIGENCE & Sign In */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#showcase"
                className="btn btn-cta btn-lg"
              >
                <span>Explore ORBITO INTELLIGENCE</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => navigate('/login')}
                className="btn btn-outline btn-lg"
              >
                <Lock className="w-4 h-4" style={{color: '#9CA3AF'}} />
                <span>Sign In</span>
              </button>
            </div>

            {/* Sub-label */}
            <p className="text-xs text-[#626B80] pt-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>One connected experience for Students, Faculty, Coordinators and Administrators.</span>
            </p>
          </div>

          {/* Right Column: Interactive 3D ORBITO Ecosystem with 3 Floating Product Previews */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="w-full relative">
              {/* Three.js 3D Hero Scene */}
              <OrbitoHero3D />

              {/* Miniature Product Preview Panels (Staggered floating depth) */}
              {/* 1. Attendance Panel (Top Left) */}
              <div className="hidden sm:block absolute top-2 -left-6 z-20 max-w-[215px] animate-float-slow">
                <FloatingAttendanceCard />
              </div>

              {/* 2. Timetable Panel (Top Right) */}
              <div className="hidden sm:block absolute top-6 -right-4 z-20 max-w-[235px] animate-float-medium">
                <FloatingTimetableCard />
              </div>

              {/* 3. Requests Panel (Bottom Right) */}
              <div className="hidden sm:block absolute -bottom-4 right-2 z-20 max-w-[245px] animate-float-fast">
                <FloatingRequestCard />
              </div>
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
                <div
                  className={`h-full bg-white rounded-2xl p-5 border border-[#E5E7EB] ${roleItem.accentBorder} hover:shadow-md transition-all duration-200 group flex flex-col justify-between space-y-4`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-2xs group-hover:scale-105 transition-transform"
                        style={{ backgroundColor: roleItem.color }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase border ${roleItem.badgeBg}`}>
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

<<<<<<< Updated upstream
                  <div className="pt-3.5 border-t border-slate-100">
                    <button
                      type="button"
                      className={`btn btn-sm w-full btn-role-${roleItem.role.toLowerCase()}`}
                    >
                      <span>Continue as {roleItem.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
=======
>>>>>>> Stashed changes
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
              <span className="text-xs font-extrabold text-[#7C3AED] uppercase tracking-wider">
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
                    className="p-4 rounded-xl bg-white border border-[#E5E7EB] hover:border-purple-300 hover:shadow-xs transition-all space-y-2 group cursor-default"
                  >
                    <div className="w-8 h-8 rounded-lg bg-purple-50 text-[#7C3AED] flex items-center justify-center group-hover:scale-105 transition-transform">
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
              <span className="text-xs font-extrabold text-[#06B6D4] uppercase tracking-wider">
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
                    className="p-4 rounded-xl bg-white border border-[#E5E7EB] hover:border-cyan-300 hover:shadow-xs transition-all space-y-2 group cursor-default"
                  >
                    <div className="w-8 h-8 rounded-lg bg-cyan-50 text-[#06B6D4] flex items-center justify-center group-hover:scale-105 transition-transform">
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
        <div className="rounded-3xl bg-linear-to-br from-white via-[#F0EDFF]/50 to-blue-50/60 p-8 sm:p-12 border border-[#E5E7EB] text-center space-y-6 shadow-xs relative overflow-hidden">
          {/* Restrained subtle gradient accents */}
          <div className="w-72 h-72 rounded-full bg-indigo-300/20 blur-3xl absolute -top-10 -right-10 pointer-events-none" />
          <div className="w-72 h-72 rounded-full bg-purple-300/20 blur-3xl absolute -bottom-10 -left-10 pointer-events-none" />

          <div className="max-w-2xl mx-auto space-y-3 relative z-10">
            {/* Small 3D orbital visual accent badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-indigo-200 text-xs font-bold text-[#4F46E5] shadow-2xs">
              <div className="w-3.5 h-3.5 rounded-full border border-[#4F46E5] border-dashed animate-spin-slow flex items-center justify-center">
                <span className="w-1 h-1 rounded-full bg-[#4F46E5]"></span>
              </div>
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
                className="btn btn-cta btn-lg"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/login')}
                className="btn btn-outline btn-lg"
              >
                <Lock className="w-4 h-4" style={{color: '#9CA3AF'}} />
                <span>Sign In</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="rounded-[32px] border border-slate-200 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.04)] overflow-hidden">
          <div className="px-6 py-8 md:px-10 md:py-12">
            <div className="mx-auto max-w-3xl text-center space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#4F46E5]">Frequently Asked Questions</p>
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#15172B] leading-tight">
                Everything you need to know about ORBITO INTELLIGENCE
              </h2>
              <p className="text-sm md:text-base text-[#4B5563] leading-7">
                A clearer look at the organisation, mission, and thinking behind connected operations.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {faqs.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={item.question} className="rounded-2xl border border-slate-200 bg-slate-50/70">
                    <button
                      type="button"
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span className="text-sm md:text-base font-bold text-[#15172B]">{item.question}</span>
                      <span className={`flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-[#4F46E5] transition-transform ${isOpen ? 'rotate-45' : ''}`}>
                        +
                      </span>
                    </button>
                    <div
                      id={`faq-panel-${index}`}
                      className={`grid transition-all duration-200 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-4 pt-0 text-sm md:text-base leading-7 text-[#4B5563]">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <footer id="about" className="border-t border-[#E5E7EB] bg-white py-12 px-6 text-xs text-[#626B80]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          {/* Col 1: Brand & Identity */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#4F46E5] flex items-center justify-center text-white">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span className="font-heading font-extrabold text-base text-[#15172B]">ORBITO INTELLIGENCE</span>
            </div>
            <p className="text-xs text-[#626B80] leading-relaxed max-w-sm">
              Connected operational software for modern organisations, built to turn fragmented processes into clearer and more efficient operations.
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
              <li><button onClick={() => navigate('/login/student')} className="btn btn-ghost-indigo" style={{fontSize:'12px', padding:'2px 0', borderRadius:'6px', fontWeight:600}}>Student Portal</button></li>
              <li><button onClick={() => navigate('/login/faculty')} className="btn btn-ghost-indigo" style={{fontSize:'12px', padding:'2px 0', borderRadius:'6px', fontWeight:600}}>Faculty Suite</button></li>
              <li><button onClick={() => navigate('/login/coordinator')} className="btn btn-ghost-indigo" style={{fontSize:'12px', padding:'2px 0', borderRadius:'6px', fontWeight:600}}>Coordinator Desk</button></li>
              <li><button onClick={() => navigate('/login/admin')} className="btn btn-ghost-indigo" style={{fontSize:'12px', padding:'2px 0', borderRadius:'6px', fontWeight:600}}>Admin Engine</button></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
          <p>© 2026 ORBITO INTELLIGENCE • Organisations to Operations.</p>
          <div className="flex items-center gap-4">
<<<<<<< Updated upstream
            <span className="text-slate-400">Knowledge Park III, Greater Noida</span>
            <button onClick={() => navigate('/login')} className="btn btn-secondary" style={{fontSize:'11px', padding:'4px 10px', borderRadius:'8px'}}>
              Single Sign-On
=======
            <a href="/about" className="font-bold text-[#4F46E5] hover:underline cursor-pointer">
              About ORBITO
            </a>
            <button onClick={() => navigate('/login')} className="font-bold text-[#4F46E5] hover:underline cursor-pointer">
              Sign In
>>>>>>> Stashed changes
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
