import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useAppNavigate as useNavigate } from '../../lib/navigation';

const PLATFORM_LINKS = [
  { label: 'Overview', href: '#platform' },
  { label: 'Workspaces', href: '#workspaces' },
  { label: 'Interface Preview', href: '#showcase' },
  { label: 'Request Engine', href: '#workflows' },
];

const ACADEMIC_LINKS = [
  { label: 'Courses & Syllabus', href: '#academics' },
  { label: 'Attendance Radar', href: '#academics' },
  { label: 'Timetable Grid', href: '#academics' },
  { label: 'Marks & Grades', href: '#academics' },
];

const PORTALS = [
  { label: 'Student Portal', path: '/login/student' },
  { label: 'Coordinator Desk', path: '/login/coordinator' },
  { label: 'Admin Portal', path: '/login/admin' },  
];

const linkClass =
  'text-[13px] font-medium text-[#626B80] transition-colors duration-200 hover:text-[#4F46E5] outline-none focus-visible:text-[#4F46E5]';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const navigate = useNavigate();

  return (
    <footer className="border-t border-[#E5E7EB] bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-5 pb-4 pt-8 sm:px-6 lg:pb-5 lg:pt-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-4">
            <img
              src="/orbito-logo.png"
              alt="ORBITO INTELLIGENCE"
              className="h-8 w-auto object-contain"
            />
            <p className="mt-2.5 max-w-xs text-[13px] leading-relaxed text-[#626B80]">
              Organisations to Operations - one connected platform for university academics, campus services, and administration.
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              <span className="text-[11px] font-semibold text-emerald-700">All systems operational</span>
            </div>
          </div>

          {/* Platform */}
          <nav aria-label="Footer platform" className="col-span-1 md:col-span-2 lg:col-span-3 lg:pl-12">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#15172B]">Platform</h4>
            <ul className="mt-3 space-y-2">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Academic Modules */}
          <nav aria-label="Footer academic modules" className="col-span-1 md:col-span-2 lg:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#15172B]">Academic Modules</h4>
            <ul className="mt-3 space-y-2">
              {ACADEMIC_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Portals */}
          <div className="col-span-2 md:col-span-4 lg:col-span-3 lg:pl-8">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#15172B]">Campus Portals</h4>
            <ul className="mt-3 flex flex-col gap-2">
              {PORTALS.map((portal) => (
                <li key={portal.label}>
                  <button
                    onClick={() => navigate(portal.path)}
                    className="group inline-flex items-center gap-1 text-[13px] font-medium text-[#626B80] transition-colors hover:text-[#4F46E5] outline-none focus-visible:text-[#4F46E5]"
                  >
                    {portal.label}
                    <ArrowUpRight className="h-3 w-3 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4F46E5]" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <a
              href="/#contact"
              className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#4F46E5] transition-colors hover:text-[#3730A3]"
            >
              Contact support
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-2.5 border-t border-[#E5E7EB] pt-5 sm:flex-row sm:items-center">
          <p className="text-[12px] text-[#626B80]">
            © {CURRENT_YEAR} ORBITO INTELLIGENCE. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[12px] text-[#626B80]">
            <span className="hidden sm:inline">Knowledge Park III, Greater Noida</span>
            <button
              onClick={() => navigate('/login')}
              className="font-medium text-[#4F46E5] transition-colors hover:text-[#3730A3] outline-none focus-visible:underline"
            >
              Single Sign-On
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
