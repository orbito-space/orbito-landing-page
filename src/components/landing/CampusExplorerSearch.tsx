import React, { useState, useMemo } from 'react';
import { useAppNavigate as useNavigate } from '../../lib/navigation';
import {
  Search,
  MapPin,
  Clock,
  ArrowRight,
  X,
  Phone,
  Mail,
  Bot,
  BriefcaseBusiness,
  CreditCard,
  FilePenLine,
  GraduationCap,
  Handshake,
  Hospital,
  Landmark,
  Laptop,
  LibraryBig
} from 'lucide-react';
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

  const getFacilityIcon = (name: string, category?: string) => {
    const n = name.toLowerCase();
    if (n.includes('ai lab') || n.includes('artificial intelligence')) return Bot;
    if (n.includes('computer science') || n.includes('cse')) return Laptop;
    if (n.includes('library')) return LibraryBig;
    if (n.includes('examination') || n.includes('coe')) return FilePenLine;
    if (n.includes('placement')) return BriefcaseBusiness;
    if (n.includes('student welfare') || n.includes('dsw')) return Handshake;
    if (n.includes('accounts') || n.includes('finance')) return CreditCard;
    if (n.includes('medical')) return Hospital;
    return category === 'Academic' ? GraduationCap : Landmark;
  };

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5E7EB] shadow-sm space-y-6">
      {/* Search Header with Animated Campus Orbit Visual */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 text-slate-700 text-xs font-bold border border-slate-200">
            <MapPin className="w-3.5 h-3.5 text-[#4F46E5]" aria-hidden="true" />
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
          type="button"
          onClick={() => navigate('/student/directory')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#4F46E5] hover:bg-indigo-700 shadow-xs shadow-indigo-500/20 transition-all shrink-0 self-start md:self-auto"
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
              type="button"
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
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
              type="button"
              aria-pressed={searchQuery.toLowerCase() === pill.toLowerCase()}
              onClick={() => setSearchQuery(pill)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                searchQuery.toLowerCase() === pill.toLowerCase()
                  ? 'bg-[#4F46E5] text-white border-[#4F46E5] shadow-2xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-[#626B80] border-[#E5E7EB]'
              }`}
            >
              {pill}
            </button>
          ))}
        </div>
      </div>

      {/* Matching Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
        {searchResults.map(item => {
          const Icon = getFacilityIcon(item.name, item.category);
          return (
          <div
            key={item.id}
            role="link"
            tabIndex={0}
            aria-label={`Open directory details for ${item.name}`}
            onClick={() => navigate('/student/directory')}
            onKeyDown={event => {
              if (event.key === 'Enter') {
                navigate('/student/directory');
              }
            }}
            className="w-full p-4 rounded-xl bg-white border border-[#E5E7EB] hover:border-indigo-200 hover:shadow-sm transition-all cursor-pointer group flex flex-col justify-between space-y-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-9 h-9 rounded-lg bg-slate-50 text-[#4F46E5] border border-slate-200 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/70">
                    {item.type}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-slate-600 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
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
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="font-mono font-bold text-[#15172B] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#4F46E5]" />
                  {item.block} · {item.floor || 'Floor'} · {item.roomNo}
                </span>
                <span className="font-mono text-[#626B80] flex items-center gap-1 text-[11px]">
                  <Clock className="w-3 h-3 text-slate-500" />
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
        );
        })}
      </div>

      {/* Disclaimed Demo Notice */}
      <div className="p-3 bg-slate-50 rounded-xl text-[11px] text-[#626B80] flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-slate-200/60">
        <span>Sample Campus Data: Provided as functional demonstration data for the university operating platform.</span>
        <button
          type="button"
          onClick={() => navigate('/student/directory')}
          className="font-bold text-[#4F46E5] hover:underline flex items-center gap-1 shrink-0"
        >
          <span>View All Campus Directory</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
