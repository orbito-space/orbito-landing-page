import React, { useState, useMemo } from 'react';
import { useAppNavigate as useNavigate } from '../../lib/navigation';
import { Search, MapPin, Clock, ArrowRight, X, Phone, Mail, Bot, Monitor, Library, FileText, Briefcase, Users, CreditCard, HeartPulse, GraduationCap, Building2 } from 'lucide-react';
import { CAMPUS_DIRECTORY } from '../../data/campusDirectory';
import { CampusDirectoryEntry } from '../../types';

export const CampusExplorerSearch: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [directory] = useState<CampusDirectoryEntry[]>(CAMPUS_DIRECTORY);

  const popularPills = [
    'Examination Cell',
    'Central Library',
    'Placement Cell',
    'AI Lab',
    'Accounts Office',
    'DSW Office'
  ];

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      // Default to 4 highlighted campus hubs
      return directory.slice(0, 4);
    }

    const q = searchQuery.toLowerCase().trim();
    return directory.filter(item => {
      const matchName = item.name.toLowerCase().includes(q);
      const matchBlock = item.block.toLowerCase().includes(q);
      const matchRoom = item.roomNo.toLowerCase().includes(q);
      const matchFloor = item.floor ? item.floor.toLowerCase().includes(q) : false;
      const matchType = item.type.toLowerCase().includes(q);
      const matchContact = item.contactPerson.toLowerCase().includes(q);
      const matchHead = item.headTitle ? item.headTitle.toLowerCase().includes(q) : false;
      const matchDesc = item.description ? item.description.toLowerCase().includes(q) : false;
      const matchServices = item.services ? item.services.some(s => s.toLowerCase().includes(q)) : false;

      return (
        matchName ||
        matchBlock ||
        matchRoom ||
        matchFloor ||
        matchType ||
        matchContact ||
        matchHead ||
        matchDesc ||
        matchServices
      );
    }).slice(0, 6);
  }, [searchQuery, directory]);

  const getIcon = (name: string, category?: string) => {
    const n = name.toLowerCase();
    const cls = 'w-4 h-4';
    if (n.includes('ai lab') || n.includes('artificial intelligence')) return <Bot className={cls} />;
    if (n.includes('computer science') || n.includes('cse')) return <Monitor className={cls} />;
    if (n.includes('library')) return <Library className={cls} />;
    if (n.includes('examination') || n.includes('coe')) return <FileText className={cls} />;
    if (n.includes('placement')) return <Briefcase className={cls} />;
    if (n.includes('student welfare') || n.includes('dsw')) return <Users className={cls} />;
    if (n.includes('accounts') || n.includes('finance')) return <CreditCard className={cls} />;
    if (n.includes('medical')) return <HeartPulse className={cls} />;
    return category === 'Academic' ? <GraduationCap className={cls} /> : <Building2 className={cls} />;
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-[0_10px_35px_rgba(21,23,43,0.05)] space-y-6">
      {/* Search Header with Animated Campus Orbit Visual */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0EDFF] text-[#4F46E5] text-xs font-bold border border-indigo-200">
            {/* Animated location pin orbit visual */}
            <div className="relative w-4 h-4 flex items-center justify-center">
              <span className="w-4 h-4 rounded-full border border-[#4F46E5]/40 animate-spin-slow absolute"></span>
              <MapPin className="w-3 h-3 text-[#4F46E5] relative z-10" />
            </div>
            <span>Interactive Campus Finder</span>
          </div>

          <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#15172B] tracking-tight">
            Locate Any Department, Office or Facility
          </h3>
          <p className="text-xs sm:text-sm text-[#626B80]">
            Search campus buildings, Dean offices, HOD cabins, lab facilities, and contact extensions.
          </p>
        </div>

        <button
          onClick={() => navigate('/student/directory')}
          className="btn btn-primary btn-sm shrink-0 self-start md:self-auto"
        >
          <span>Open Full Directory</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Search Input Bar */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search Examination Cell, Central Library, Placement Cell, AI Lab, Accounts Office, DSW Office..."
            className="w-full pl-12 pr-12 py-3.5 bg-slate-50 hover:bg-slate-100/70 focus:bg-white text-xs sm:text-sm font-semibold text-[#15172B] placeholder-slate-400 rounded-2xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-[#4F46E5] transition-all shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="btn btn-icon absolute right-4 top-1/2 -translate-y-1/2"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Suggestion Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-bold text-[#626B80] uppercase tracking-wider mr-1">
            Try searching:
          </span>
          {popularPills.map((pill, idx) => (
            <button
              key={idx}
              onClick={() => setSearchQuery(pill)}
              aria-pressed={searchQuery.toLowerCase() === pill.toLowerCase()}
              className={`btn btn-pill ${
                searchQuery.toLowerCase() === pill.toLowerCase() ? 'active' : ''
              }`}
            >
              {pill}
            </button>
          ))}
        </div>
      </div>

      {/* Matching Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
        {searchResults.map(item => (
          <div
            key={item.id}
            onClick={() => navigate('/student/directory')}
            className="p-4 rounded-2xl bg-white border border-[#E5E7EB] hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-200 text-[#4F46E5] flex items-center justify-center shrink-0">
                    {getIcon(item.name, item.category)}
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/70">
                    {item.type}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/70 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Open
                </span>
              </div>

              <h4 className="text-sm font-extrabold text-[#15172B] group-hover:text-[#4F46E5] transition-colors leading-snug">
                {item.name}
              </h4>
              <p className="text-xs font-semibold text-[#626B80] mt-0.5">
                {item.headTitle || `In-Charge: ${item.contactPerson}`}
              </p>
            </div>

            {/* Location & Contact Details */}
            <div className="space-y-1.5 pt-2.5 border-t border-slate-100 text-xs text-[#626B80]">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-[#15172B] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  {item.block} · {item.floor || 'Floor'} · {item.roomNo}
                </span>
                <span className="font-mono text-[#626B80] flex items-center gap-1 text-[11px]">
                  <Clock className="w-3 h-3 text-amber-500" />
                  {item.workingHours}
                </span>
              </div>

              {item.phone && (
                <div className="flex items-center gap-3 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-indigo-400" />
                    {item.phone}
                  </span>
                  {item.email && (
                    <span className="flex items-center gap-1 truncate max-w-[180px]">
                      <Mail className="w-3 h-3 text-indigo-400" />
                      {item.email}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimed Demo Notice */}
      <div className="p-3 bg-slate-50 rounded-xl text-[11px] text-[#626B80] flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-slate-200/60">
        <span>Sample Campus Data: Provided as functional demonstration data for the university operating platform.</span>
        <button
          onClick={() => navigate('/student/directory')}
          className="btn btn-ghost-indigo btn-sm shrink-0"
        >
          <span>View All Campus Directory</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
