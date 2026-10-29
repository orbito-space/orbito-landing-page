import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BriefcaseBusiness,
  Database,
  FileSpreadsheet,
  Layers3,
  Menu,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
  X
} from 'lucide-react';

const challengePoints = [
  {
    icon: FileSpreadsheet,
    title: 'Duplicated information',
    text: 'Critical data is often trapped across spreadsheets, folders, and informal updates, making reliable visibility harder to maintain.'
  },
  {
    icon: Users,
    title: 'Manual coordination',
    text: 'Teams depend on repeated follow-ups and fragmented communication to keep work moving between processes and departments.'
  },
  {
    icon: BriefcaseBusiness,
    title: 'Time spent reconciling',
    text: 'Operational teams lose hours collecting, validating, and reconciling information that should be flowing automatically.'
  },
  {
    icon: Database,
    title: 'Fragmented decisions',
    text: 'Without connected information, leaders are forced to make decisions from partial views instead of a complete operational picture.'
  },
  {
    icon: Layers3,
    title: 'Added complexity',
    text: 'Disconnected tools create more work instead of reducing it, increasing cognitive and operational load across the organisation.'
  }
];

const principles = [
  {
    icon: Network,
    title: 'Connected Operations',
    text: 'Bring information and processes together instead of leaving them isolated across teams and systems.'
  },
  {
    icon: Database,
    title: 'Actionable Intelligence',
    text: 'Turn operational information into relevant insights that help people make clearer and faster decisions.'
  },
  {
    icon: Blocks,
    title: 'Operational Simplicity',
    text: 'Reduce unnecessary coordination, repetitive work, and friction so teams can focus on meaningful outcomes.'
  },
  {
    icon: ShieldCheck,
    title: 'Accessible Technology',
    text: 'Build effective software that is practical, adaptable, and realistic for institutions with limited resources.'
  },
  {
    icon: Sparkles,
    title: 'Sustainable Growth',
    text: 'Help organisations use their time, resources, and attention more effectively to support long-term progress.'
  }
];

const flowStages = [
  { label: 'Disconnected Systems', tone: 'bg-slate-900 text-white' },
  { label: 'Connected Workflows', tone: 'bg-indigo-600 text-white' },
  { label: 'Meaningful Insights', tone: 'bg-violet-600 text-white' },
  { label: 'Better-Informed Decisions', tone: 'bg-cyan-600 text-white' }
];

export const AboutPage: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.title = 'About | ORBITO INTELLIGENCE';

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        'content',
        'ORBITO INTELLIGENCE helps organisations connect fragmented operations, systems, and decisions into a single operational ecosystem.'
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#15172B]">
      <header className="sticky top-0 z-50 h-16 bg-white/85 backdrop-blur-md border-b border-[#E5E7EB] transition-all">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 cursor-pointer group select-none">
            <div className="w-8 h-8 rounded-xl bg-linear-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white shadow-xs shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="leading-none">
              <span className="font-heading text-base font-extrabold tracking-tight text-[#15172B]">ORBITO</span>
              <span className="text-[9px] font-bold text-[#4F46E5] tracking-wider uppercase block mt-0.5">
                Intelligence
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-[13.5px] font-semibold text-[#626B80]">
            <a href="/" className="hover:text-[#4F46E5] transition-colors">Home</a>
            <a href="/about" className="text-[#15172B] hover:text-[#4F46E5] transition-colors">About</a>
            <a href="/" className="hover:text-[#4F46E5] transition-colors">Platform</a>
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <a
              href="/login"
              className="px-4 py-2 rounded-xl text-[13px] font-bold text-[#15172B] hover:text-[#4F46E5] bg-slate-100 hover:bg-slate-200/80 border border-[#E5E7EB] transition-colors"
            >
              Sign In
            </a>
            <a
              href="/login/student"
              className="px-4 py-2 rounded-xl text-[13px] font-bold text-white bg-[#4F46E5] hover:bg-indigo-700 shadow-xs shadow-indigo-500/25 transition-all flex items-center gap-1.5"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
            aria-label="Toggle mobile navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#E5E7EB] px-6 py-4 space-y-3 shadow-lg animate-fade-in">
            <div className="flex flex-col space-y-2.5 text-sm font-semibold text-[#626B80]">
              <a href="/" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#4F46E5]">Home</a>
              <a href="/about" onClick={() => setMobileMenuOpen(false)} className="py-1 text-[#15172B] hover:text-[#4F46E5]">About</a>
              <a href="/" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#4F46E5]">Platform</a>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
              <a href="/login" onClick={() => setMobileMenuOpen(false)} className="flex-1 py-2.5 rounded-xl text-xs font-bold text-[#15172B] bg-slate-100 border border-[#E5E7EB] text-center">
                Sign In
              </a>
              <a href="/login/student" onClick={() => setMobileMenuOpen(false)} className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white bg-[#4F46E5] text-center">
                Get Started
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="max-w-7xl mx-auto px-6 pt-16 pb-10 lg:pt-20">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF2FF] border border-indigo-200 text-[11px] font-bold uppercase tracking-[0.18em] text-[#4F46E5] px-3 py-1.5">
            <span className="w-2 h-2 rounded-full bg-[#4F46E5]" />
            About ORBITO
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-14 md:pb-20">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-12 items-center">
            <div className="space-y-7">
              <div className="space-y-4">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#4F46E5]">Introducing ORBITO INTELLIGENCE</p>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[58px] leading-[1.05] font-extrabold tracking-tight text-[#15172B]">
                  Organisations to<br />
                  <span className="text-[#4F46E5]">Operations.</span>
                </h1>
              </div>

              <p className="max-w-xl text-base text-[#4B5563] leading-8">
                ORBITO INTELLIGENCE was created to help organisations connect the people, systems, workflows, and information that shape everyday operations.
                We believe the real challenge is not a shortage of digital tools, but the lack of connection between the tools already in use.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="/"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#4F46E5] hover:bg-indigo-700 shadow-md shadow-indigo-500/20 transition-all"
                >
                  <span>Explore the platform</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/login"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-[#15172B] bg-white border border-[#E5E7EB] hover:border-indigo-200 hover:text-[#4F46E5] transition-colors"
                >
                  <span>Sign In</span>
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-r from-[#4F46E5]/12 via-indigo-200/30 to-cyan-200/20 blur-3xl rounded-[32px]" />
              <div className="relative rounded-[32px] border border-slate-200 bg-white p-5 shadow-[0_20px_45px_rgba(15,23,42,0.07)] overflow-hidden">
                <div className="rounded-[28px] border border-slate-200 bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.12),_transparent_35%),linear-gradient(135deg,#F8FAFC,#EEF2FF_35%,#F5F3FF_100%)] p-5">
                  <div className="relative h-[360px] w-full overflow-hidden rounded-[24px] border border-slate-200 bg-white/60">
                    <div className="absolute left-10 top-14 h-28 w-28 rounded-full border border-indigo-200 bg-indigo-50/80" />
                    <div className="absolute right-12 top-20 h-24 w-24 rounded-full border border-cyan-200 bg-cyan-50/80" />
                    <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-200 bg-violet-50/80" />
                    <div className="absolute inset-0">
                      <div className="absolute left-[22%] top-[26%] h-3 w-3 rounded-full bg-[#4F46E5] shadow-[0_0_0_6px_rgba(79,70,229,0.12)]" />
                      <div className="absolute left-[48%] top-[18%] h-3 w-3 rounded-full bg-violet-600 shadow-[0_0_0_6px_rgba(139,92,246,0.12)]" />
                      <div className="absolute right-[20%] top-[38%] h-3 w-3 rounded-full bg-cyan-600 shadow-[0_0_0_6px_rgba(6,182,212,0.12)]" />
                      <div className="absolute left-[28%] bottom-[20%] h-3 w-3 rounded-full bg-slate-700 shadow-[0_0_0_6px_rgba(15,23,42,0.06)]" />
                      <div className="absolute right-[28%] bottom-[24%] h-3 w-3 rounded-full bg-pink-500 shadow-[0_0_0_6px_rgba(236,72,153,0.12)]" />

                      <div className="absolute left-[23%] top-[27%] h-px w-[27%] bg-gradient-to-r from-indigo-400 to-violet-400" />
                      <div className="absolute left-[50%] top-[20%] h-[28%] w-px bg-gradient-to-b from-violet-400 to-cyan-400" />
                      <div className="absolute left-[28%] top-[56%] h-px w-[26%] bg-gradient-to-r from-indigo-400 to-slate-400" />
                      <div className="absolute right-[20%] top-[40%] h-[22%] w-px bg-gradient-to-b from-cyan-400 to-pink-400" />
                      <div className="absolute left-[46%] top-[52%] h-px w-[20%] bg-gradient-to-r from-violet-400 to-cyan-400" />
                    </div>

                    <div className="absolute left-5 top-5 rounded-xl border border-indigo-100 bg-white/90 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600">
                      Connected ecosystem
                    </div>
                    <div className="absolute bottom-5 right-5 rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-[10px] font-semibold text-slate-600">
                      data • people • workflows
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-12 items-start">
            <div className="space-y-5">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#4F46E5]">The challenge</p>
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#15172B] leading-tight">
                The problem isn&apos;t a lack of software. It&apos;s the lack of connection between systems.
              </h2>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_30px_rgba(15,23,42,0.04)]">
              <div className="grid md:grid-cols-2 gap-4">
                {challengePoints.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                      <div className="w-9 h-9 rounded-xl bg-indigo-100 text-[#4F46E5] flex items-center justify-center mb-3">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-[#15172B] mb-2">{item.title}</h3>
                      <p className="text-sm leading-6 text-[#4B5563]">{item.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-16 lg:pb-20">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 md:p-8 shadow-[0_16px_35px_rgba(15,23,42,0.04)]">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-10 items-center">
              <div className="space-y-5">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#4F46E5]">Our vision</p>
                <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#15172B] leading-tight">
                  Turning fragmented processes into connected, intelligent ecosystems.
                </h2>
                <p className="text-base leading-8 text-[#4B5563]">
                  At ORBITO INTELLIGENCE, our vision is to transform how organisations operate by turning fragmented processes into connected, intelligent operational ecosystems.
                </p>
                <p className="text-base leading-8 text-[#4B5563]">
                  We aim to build integrated software products that bring information together, streamline workflows, simplify complex operations, and transform organisational data into meaningful insights.
                </p>
                <p className="text-base leading-8 text-[#4B5563]">
                  Our goal is to help decision-makers gain greater clarity, make better-informed decisions, adapt to change, and pursue sustainable growth.
                </p>
              </div>

              <div className="rounded-[28px] border border-slate-200 bg-[linear-gradient(160deg,#F8FAFC,#EEF2FF_45%,#F5F3FF_100%)] p-5">
                <div className="rounded-[22px] border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F46E5]">Operational view</span>
                    <span className="rounded-full bg-emerald-50 text-emerald-700 px-2 py-1 text-[10px] font-bold uppercase">Connected</span>
                  </div>
                  <div className="space-y-4">
                    {['Records', 'Communication', 'Approvals', 'Insights', 'Decisions'].map((label, index) => (
                      <div key={label} className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-100 text-[#4F46E5] text-[10px] font-bold">
                          {index + 1}
                        </div>
                        <div className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-600">
                          {label}
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-400" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-16 lg:pb-20">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-12 items-center">
            <div className="rounded-[28px] border border-slate-200 bg-[linear-gradient(135deg,#0F172A,#1E293B_40%,#111827)] p-6 text-white shadow-[0_20px_45px_rgba(15,23,42,0.16)]">
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-indigo-200">Mission</span>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-white/80">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Accessible
                </div>
              </div>
              <div className="space-y-4">
                <h2 className="font-heading text-3xl md:text-4xl font-extrabold leading-tight">
                  Making powerful operational software more accessible.
                </h2>
                <p className="text-base leading-8 text-slate-200">
                  Organisations, particularly educational institutions and other resource-constrained institutions, should not have to invest disproportionate time, effort, and money in building, integrating, and maintaining the software they need to manage their operations.
                </p>
                <p className="text-base leading-8 text-slate-200">
                  We want to reduce that burden through adaptable, well-engineered software platforms that help organisations operate more efficiently and dedicate more of their resources to their core purpose.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#4F46E5]">Why it matters</p>
              <p className="text-base leading-8 text-[#4B5563]">
                Too often, organisations are expected to stitch together expensive, unreliable, and fragmented systems that do not align with how work actually happens.
                ORBITO believes that better software should reduce friction, not create more layers of complexity.
              </p>
              <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
                <p className="text-sm font-semibold text-slate-500 mb-2">Core idea</p>
                <p className="text-lg font-semibold text-[#15172B] leading-8">
                  Software should connect operations, not add complexity.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-16 lg:pb-20">
          <div className="space-y-8">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#4F46E5]">Our philosophy</p>
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#15172B] leading-tight mt-3">
                Software should connect operations, not add complexity.
              </h2>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-4">
              {principles.map((principle) => {
                const Icon = principle.icon;
                return (
                  <div key={principle.title} className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="w-11 h-11 rounded-2xl bg-indigo-100 text-[#4F46E5] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#15172B] mb-2">{principle.title}</h3>
                    <p className="text-sm leading-6 text-[#4B5563]">{principle.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 md:p-8 shadow-[0_18px_40px_rgba(15,23,42,0.04)]">
            <div className="max-w-2xl mx-auto text-center mb-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#4F46E5]">From fragmentation to connection</p>
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#15172B] leading-tight mt-3">
                Disconnected Systems → Connected Workflows → Meaningful Insights → Better-Informed Decisions
              </h2>
            </div>

            <div className="relative">
              <div className="hidden md:block absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-slate-200 via-indigo-200 to-slate-200" />
              <div className="grid md:grid-cols-4 gap-4 relative">
                {flowStages.map((stage, index) => (
                  <div key={stage.label} className="relative">
                    <div className={`rounded-2xl border border-slate-200 px-4 py-5 text-center shadow-sm ${stage.tone}`}>
                      <div className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-80">Step {index + 1}</div>
                      <div className="mt-2 text-sm font-semibold leading-6">{stage.label}</div>
                    </div>
                    {index < flowStages.length - 1 && (
                      <div className="md:hidden mt-3 flex justify-center text-[#4F46E5]">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="rounded-[32px] border border-slate-200 bg-[linear-gradient(145deg,#EEF2FF,#F8FAFC_45%,#F5F3FF_100%)] p-6 md:p-8 shadow-[0_18px_40px_rgba(15,23,42,0.04)]">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#4F46E5]">Our journey</p>
              <blockquote className="font-heading text-2xl md:text-3xl font-extrabold leading-tight text-[#15172B]">
                “We see software as more than a collection of features. We see it as the foundation for connected operations, actionable intelligence, and better decisions.”
              </blockquote>
              <p className="text-base md:text-lg leading-8 text-[#4B5563]">
                This is the beginning of a broader journey to rethink how organisations function and build software that helps them move forward with greater clarity, efficiency, and confidence.
              </p>

              <div className="pt-4">
                <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-extrabold text-[#15172B]">ORBITO INTELLIGENCE</div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4F46E5]">Organisations to Operations.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E7EB] bg-white py-12 px-6 text-xs text-[#626B80]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#4F46E5] flex items-center justify-center text-white">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span className="font-heading font-extrabold text-base text-[#15172B]">ORBITO</span>
            </div>
            <p className="text-xs text-[#626B80] leading-relaxed max-w-sm">
              A connected operational platform for modern organisations seeking clarity, coordination, and more informed decisions.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-extrabold text-[#15172B] uppercase tracking-wider text-[11px]">Explore</h4>
            <ul className="space-y-1.5">
              <li><a href="/" className="hover:text-[#4F46E5] transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-[#4F46E5] transition-colors">About</a></li>
              <li><a href="/login" className="hover:text-[#4F46E5] transition-colors">Sign In</a></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-extrabold text-[#15172B] uppercase tracking-wider text-[11px]">Platform</h4>
            <ul className="space-y-1.5">
              <li><a href="/" className="hover:text-[#4F46E5] transition-colors">Overview</a></li>
              <li><a href="/" className="hover:text-[#4F46E5] transition-colors">Academics</a></li>
              <li><a href="/" className="hover:text-[#4F46E5] transition-colors">Campus</a></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-extrabold text-[#15172B] uppercase tracking-wider text-[11px]">Get Started</h4>
            <ul className="space-y-1.5">
              <li><a href="/login/student" className="hover:text-[#4F46E5] transition-colors">Student Portal</a></li>
              <li><a href="/login/faculty" className="hover:text-[#4F46E5] transition-colors">Faculty Suite</a></li>
              <li><a href="/login/admin" className="hover:text-[#4F46E5] transition-colors">Admin Console</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
          <p>© 2026 ORBITO INTELLIGENCE.</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Organisations to Operations.</span>
            <a href="/" className="font-bold text-[#4F46E5] hover:underline">Platform overview</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
