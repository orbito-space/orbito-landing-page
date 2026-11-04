import React from 'react';
import { Sparkles } from 'lucide-react';
import { useAppNavigate as useNavigate } from '../../lib/navigation';

export const Footer: React.FC = () => {
  const navigate = useNavigate();

  return (
    <footer id="about" className="border-t border-[#E5E7EB] bg-white py-12 px-6 text-xs text-[#626B80]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
        {/* Col 1: Brand & Identity */}
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center gap-2.5">
            <img
              src="/orbito-logo.png"
              alt="ORBITO INTELLIGENCE"
              className="w-28 h-auto object-contain"
            />
          </div>
          <p className="text-xs font-semibold text-[#626B80] leading-relaxed max-w-sm">
            Organisations to Operations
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
            <li><a href="#academics" className="hover:text-[#4F46E5] transition-colors">Courses &amp; Syllabus</a></li>
            <li><a href="#academics" className="hover:text-[#4F46E5] transition-colors">Attendance Radar</a></li>
            <li><a href="#academics" className="hover:text-[#4F46E5] transition-colors">Timetable Grid</a></li>
            <li><a href="#academics" className="hover:text-[#4F46E5] transition-colors">Marks &amp; Grades</a></li>
          </ul>
        </div>

        {/* Col 4: Campus Services & Auth */}
        <div className="space-y-2.5">
          <h4 className="font-extrabold text-[#15172B] uppercase tracking-wider text-[11px]">Campus Portals</h4>
          <ul className="space-y-1.5">
            <li><button onClick={() => navigate('/login/student')} className="orbito-button orbito-button--text">Student Portal</button></li>
            <li><button onClick={() => navigate('/login/faculty')} className="orbito-button orbito-button--text">Faculty Suite</button></li>
            <li><button onClick={() => navigate('/login/coordinator')} className="orbito-button orbito-button--text">Coordinator Desk</button></li>
            <li><button onClick={() => navigate('/login/admin')} className="orbito-button orbito-button--text">Admin Engine</button></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
        <p>© 2026 ORBITO INTELLIGENCE.</p>
        <div className="flex items-center gap-4">
          <span className="text-slate-400">Knowledge Park III, Greater Noida</span>
          <button onClick={() => navigate('/login')} className="orbito-button orbito-button--text">
            Single Sign-On
          </button>
        </div>
      </div>
    </footer>
  );
};
