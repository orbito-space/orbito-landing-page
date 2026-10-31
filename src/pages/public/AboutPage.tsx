import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  Check,
  CircleDot,
  Compass,
  GitMerge,
  Layers3,
  Menu,
  Network,
  Route,
  Sparkles,
  Workflow,
  X
} from 'lucide-react';
import { useAppNavigate as useNavigate } from '../../lib/navigation';

const principles = [
  {
    title: 'Connected Operations',
    description: 'Bring information and processes together instead of leaving them isolated.',
    icon: Network
  },
  {
    title: 'Actionable Intelligence',
    description: 'Turn organisational information into useful insights for better decisions.',
    icon: BrainCircuit
  },
  {
    title: 'Operational Simplicity',
    description: 'Reduce unnecessary manual coordination and the complexity around it.',
    icon: Workflow
  },
  {
    title: 'Accessible Technology',
    description: 'Make effective operational software more accessible to institutions with limited resources.',
    icon: Compass
  },
  {
    title: 'Sustainable Growth',
    description: 'Help organisations use resources well and focus on their core purpose.',
    icon: Activity
  }
];

const transformation = [
  { title: 'Disconnected systems', detail: 'Information in separate places', icon: Boxes },
  { title: 'Connected workflows', detail: 'Processes that work together', icon: GitMerge },
  { title: 'Meaningful insights', detail: 'A clearer view of operations', icon: BrainCircuit },
  { title: 'Better-informed decisions', detail: 'Clarity to move forward', icon: Compass }
];

function EcosystemIllustration() {
  return (
    <svg
      className="w-full h-auto"
      viewBox="0 0 620 500"
      role="img"
      aria-labelledby="ecosystem-title ecosystem-description"
    >
      <title id="ecosystem-title">A connected operational ecosystem</title>
      <desc id="ecosystem-description">
        Distinct systems for people, information, and workflows connect through a central operational network.
      </desc>
      <defs>
        <linearGradient id="orbito-orbit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#818cf8" />
          <stop offset="1" stopColor="#c4b5fd" />
        </linearGradient>
        <linearGradient id="orbito-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f46e5" />
          <stop offset="1" stopColor="#312e81" />
        </linearGradient>
        <filter id="orbito-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#312e81" floodOpacity=".12" />
        </filter>
      </defs>
      <circle cx="310" cy="250" r="205" fill="#f3f4ff" />
      <circle cx="310" cy="250" r="158" fill="none" stroke="#dfe2fb" strokeDasharray="3 8" />
      <circle cx="310" cy="250" r="110" fill="none" stroke="url(#orbito-orbit)" strokeOpacity=".7" />
      <path d="M170 125 255 205M450 125 365 205M170 375 255 295M450 375 365 295" stroke="#a5b4fc" strokeWidth="1.5" />
      <path d="M170 125 450 375M450 125 170 375" stroke="#c7d2fe" strokeWidth="1" strokeDasharray="4 7" />
      <g filter="url(#orbito-shadow)">
        <rect x="238" y="178" width="144" height="144" rx="34" fill="url(#orbito-core)" />
      </g>
      <Sparkles x="285" y="214" width="50" height="50" color="white" strokeWidth="1.5" />
      <text x="310" y="286" textAnchor="middle" fill="white" fontSize="12" fontWeight="700" letterSpacing="2">ORBITO</text>
      <g filter="url(#orbito-shadow)">
        <rect x="80" y="86" width="174" height="78" rx="15" fill="white" stroke="#e5e7eb" />
        <rect x="366" y="86" width="174" height="78" rx="15" fill="white" stroke="#e5e7eb" />
        <rect x="80" y="336" width="174" height="78" rx="15" fill="white" stroke="#e5e7eb" />
        <rect x="366" y="336" width="174" height="78" rx="15" fill="white" stroke="#e5e7eb" />
      </g>
      <circle cx="111" cy="125" r="15" fill="#eef2ff" />
      <circle cx="397" cy="125" r="15" fill="#eef2ff" />
      <circle cx="111" cy="375" r="15" fill="#eef2ff" />
      <circle cx="397" cy="375" r="15" fill="#eef2ff" />
      <g fill="none" stroke="#4f46e5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="111" cy="125" r="6" /><path d="M101 137c2-7 18-7 20 0" />
        <rect x="390" y="118" width="14" height="14" rx="3" /><path d="M393 122h8M393 126h8" />
        <path d="M104 375h14M111 368v14M106 370l10 10M116 370l-10 10" />
        <path d="M390 373h14M390 378h9" /><circle cx="401" cy="378" r="2" />
      </g>
      <g fill="#15172b" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700">
        <text x="137" y="121">People &amp; teams</text>
        <text x="137" y="140" fill="#626b80" fontSize="10" fontWeight="500">Shared context</text>
        <text x="423" y="121">Information</text>
        <text x="423" y="140" fill="#626b80" fontSize="10" fontWeight="500">One connected view</text>
        <text x="137" y="371">Workflows</text>
        <text x="137" y="390" fill="#626b80" fontSize="10" fontWeight="500">Coordinated processes</text>
        <text x="423" y="371">Decisions</text>
        <text x="423" y="390" fill="#626b80" fontSize="10" fontWeight="500">Meaningful insight</text>
      </g>
      <circle cx="310" cy="42" r="4" fill="#4f46e5" />
      <circle cx="578" cy="250" r="4" fill="#a78bfa" />
      <circle cx="310" cy="458" r="4" fill="#4f46e5" />
      <circle cx="42" cy="250" r="4" fill="#a78bfa" />
    </svg>
  );
}

function FragmentationIllustration() {
  return (
    <svg
      className="w-full h-auto"
      viewBox="0 0 680 350"
      role="img"
      aria-labelledby="fragmentation-title fragmentation-description"
    >
      <title id="fragmentation-title">From isolated tools to connected operations</title>
      <desc id="fragmentation-description">
        Separate records, communication, and workflow nodes connect to a shared operational network.
      </desc>
      <defs>
        <linearGradient id="flow-line" x1="0" x2="1">
          <stop stopColor="#818cf8" />
          <stop offset="1" stopColor="#c4b5fd" />
        </linearGradient>
      </defs>
      <text x="40" y="38" fill="#a5b4fc" fontSize="10" fontWeight="700" letterSpacing="2">IN ISOLATION</text>
      <text x="457" y="38" fill="#c7d2fe" fontSize="10" fontWeight="700" letterSpacing="2">IN CONNECTION</text>
      <g fill="none" stroke="#64748b" strokeOpacity=".65" strokeDasharray="4 7" strokeWidth="1.5">
        <path d="M135 105 283 168" /><path d="m140 175 143-7" /><path d="m140 245 143-70" />
      </g>
      <g fill="none" stroke="url(#flow-line)" strokeWidth="2">
        <path d="M340 175h72" /><path d="m400 168 12 7-12 7" />
        <path d="M464 175h60" /><path d="m512 168 12 7-12 7" />
      </g>
      <g>
        <rect x="31" y="76" width="112" height="57" rx="10" fill="#1e293b" stroke="#475569" />
        <rect x="31" y="147" width="112" height="57" rx="10" fill="#1e293b" stroke="#475569" />
        <rect x="31" y="218" width="112" height="57" rx="10" fill="#1e293b" stroke="#475569" />
        <g fill="#e2e8f0" fontSize="11" fontWeight="600">
          <text x="57" y="110">Records</text><text x="57" y="181">Messages</text><text x="57" y="252">Workflows</text>
        </g>
        <circle cx="48" cy="104" r="4" fill="#818cf8" />
        <circle cx="48" cy="175" r="4" fill="#c4b5fd" />
        <circle cx="48" cy="246" r="4" fill="#67e8f9" />
      </g>
      <g>
        <circle cx="306" cy="175" r="35" fill="#312e81" stroke="#818cf8" strokeWidth="1.5" />
        <Network x="288" y="157" width="36" height="36" color="#e0e7ff" strokeWidth="1.5" />
        <circle cx="306" cy="175" r="45" fill="none" stroke="#818cf8" strokeOpacity=".3" strokeDasharray="2 7" />
      </g>
      <g>
        <rect x="414" y="120" width="102" height="110" rx="14" fill="#312e81" stroke="#6366f1" />
        <circle cx="465" cy="153" r="14" fill="#4338ca" />
        <Layers3 x="455" y="143" width="20" height="20" color="#e0e7ff" />
        <path d="M435 182h60M435 192h48M435 202h54" stroke="#a5b4fc" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g>
        <rect x="526" y="120" width="122" height="110" rx="14" fill="#eef2ff" stroke="#c7d2fe" />
        <circle cx="587" cy="153" r="14" fill="#dbeafe" />
        <Activity x="577" y="143" width="20" height="20" color="#4f46e5" />
        <path d="M545 194h15l8-12 10 24 9-16h28" fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <text x="306" y="239" textAnchor="middle" fill="#c7d2fe" fontSize="10" fontWeight="600">connection</text>
      <text x="465" y="253" textAnchor="middle" fill="#c7d2fe" fontSize="10" fontWeight="600">shared operations</text>
      <text x="587" y="253" textAnchor="middle" fill="#c7d2fe" fontSize="10" fontWeight="600">useful insight</text>
    </svg>
  );
}

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;

    document.title = 'About ORBITO Intelligence | Organisations to Operations';
    if (description) {
      description.content = 'Discover the vision, mission, and philosophy behind ORBITO Intelligence and our belief in connected operations.';
    }

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) {
        description.content = previousDescription;
      }
    };
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F8FC] font-sans text-[#15172B] selection:bg-indigo-500/20 selection:text-indigo-900">
      <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6">
          <a href="/" className="group flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600" aria-label="ORBITO Intelligence home">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-[#4F46E5] to-[#312E81] text-white shadow-sm transition-transform group-hover:scale-105">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-heading text-base font-extrabold leading-tight tracking-tight">ORBITO</span>
              <span className="block text-[9px] font-bold uppercase tracking-[.16em] text-[#4F46E5]">Intelligence</span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-[13px] font-semibold text-[#626B80] md:flex">
            <a href="/#platform" className="transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600">Platform</a>
            <a href="/#academics" className="transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600">Ecosystem</a>
            <a href="/#workflows" className="transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600">Workflows</a>
            <a href="/about" aria-current="page" className="text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600">About</a>
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <button type="button" onClick={() => navigate('/login')} className="rounded-lg px-3.5 py-2 text-[13px] font-bold text-[#15172B] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
              Sign in
            </button>
            <a href="/#platform" className="inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2.5 text-[13px] font-bold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
              Explore platform <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="about-mobile-navigation"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav id="about-mobile-navigation" aria-label="Mobile navigation" className="border-t border-[#E5E7EB] bg-white px-5 py-4 shadow-lg md:hidden">
            <div className="flex flex-col gap-1 text-sm font-semibold text-[#626B80]">
              <a href="/#platform" onClick={closeMobileMenu} className="rounded-md px-2 py-2 hover:bg-slate-50 hover:text-[#4F46E5]">Platform</a>
              <a href="/#academics" onClick={closeMobileMenu} className="rounded-md px-2 py-2 hover:bg-slate-50 hover:text-[#4F46E5]">Ecosystem</a>
              <a href="/#workflows" onClick={closeMobileMenu} className="rounded-md px-2 py-2 hover:bg-slate-50 hover:text-[#4F46E5]">Workflows</a>
              <a href="/about" aria-current="page" onClick={closeMobileMenu} className="rounded-md px-2 py-2 text-[#4F46E5]">About</a>
              <button type="button" onClick={() => { closeMobileMenu(); navigate('/login'); }} className="mt-2 rounded-lg border border-[#E5E7EB] px-3 py-2.5 text-left font-bold text-[#15172B]">Sign in</button>
              <a href="/#platform" onClick={closeMobileMenu} className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2.5 font-bold text-white">Explore platform <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section className="relative isolate overflow-hidden border-b border-[#E5E7EB]">
          <div className="absolute -right-36 -top-32 -z-10 h-[520px] w-[520px] rounded-full bg-indigo-200/30 blur-3xl" aria-hidden="true" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-6 sm:py-20 lg:grid-cols-[.9fr_1.1fr] lg:gap-8 lg:py-24">
            <div className="animate-fade-in">
              <p className="mb-7 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.18em] text-[#626B80]">
                <a href="/" className="transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-indigo-600">Home</a>
                <span aria-hidden="true">/</span>
                <span className="text-[#4F46E5]">About us</span>
              </p>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3 py-1.5 text-[11px] font-bold text-[#4F46E5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5]" />
                A connected way forward
              </div>
              <h1 className="max-w-2xl font-heading text-4xl font-bold leading-[1.08] tracking-[-.04em] text-[#15172B] sm:text-5xl lg:text-[3.55rem]">
                Introducing <span className="text-[#4F46E5]">ORBITO</span> Intelligence
              </h1>
              <p className="mt-5 font-heading text-xl font-semibold tracking-tight text-[#343957] sm:text-2xl">Organisations to Operations.</p>
              <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#626B80] sm:text-base">
                Every organisation is a network of people, information, processes, and decisions. We believe those parts should work together—not make work harder.
              </p>
              <a href="#challenge" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#4F46E5] transition-all hover:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600">
                Discover why connection matters <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="mx-auto w-full max-w-[620px] animate-fade-in [animation-delay:120ms]">
              <EcosystemIllustration />
            </div>
          </div>
        </section>

        <section id="challenge" className="scroll-mt-20 bg-[#15172B] text-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[.92fr_1.08fr] lg:items-center lg:gap-16">
              <div>
                <p className="mb-4 text-[11px] font-bold uppercase tracking-[.2em] text-indigo-300">The challenge</p>
                <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  The problem isn&apos;t a lack of software. It&apos;s the lack of connection between systems.
                </h2>
                <p className="mt-6 text-sm leading-7 text-slate-300 sm:text-[15px]">
                  Organisations already use software for records, communication, workflows, reporting, and decision-making. Yet these systems often operate in isolation.
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-[15px]">
                  Valuable time goes into managing the gaps—while scattered information makes the complete picture harder to see.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#1c2038] p-3 sm:p-5">
                <FragmentationIllustration />
              </div>
            </div>
            <ul className="mt-12 grid gap-x-8 gap-y-5 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-5">
              {[
                'Information duplicated across spreadsheets',
                'Manual coordination between teams',
                'Time spent collecting and reconciling data',
                'Fragmented information obscuring decisions',
                'Disconnected tools adding complexity'
              ].map(item => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-300">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-400/15 text-indigo-300">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-[#E5E7EB] bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-[.72fr_1.28fr] lg:gap-24 lg:py-24">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#4F46E5]">01 / Our vision</p>
              <div className="mt-8 h-px w-16 bg-indigo-300" />
              <p className="mt-6 max-w-xs text-sm leading-6 text-[#626B80]">A future where the parts of an organisation can work as one.</p>
            </div>
            <div>
              <h2 className="max-w-3xl font-heading text-3xl font-semibold leading-tight tracking-tight text-[#15172B] sm:text-4xl">
                Turning fragmented processes into connected, intelligent ecosystems.
              </h2>
              <p className="mt-7 max-w-3xl text-[15px] leading-7 text-[#626B80]">
                At ORBITO Intelligence, our vision is to transform how organisations operate by turning fragmented processes into connected, intelligent operational ecosystems.
              </p>
              <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[#626B80]">
                We aim to build integrated software products that bring information together, streamline workflows, simplify complex operations, and transform organisational data into meaningful insights.
              </p>
              <div className="mt-8 flex items-start gap-4 border-l-2 border-[#4F46E5] pl-5">
                <CircleDot className="mt-1 h-5 w-5 shrink-0 text-[#4F46E5]" aria-hidden="true" />
                <p className="text-sm leading-6 text-[#343957]">
                  Our goal is to help decision-makers gain greater clarity, make better-informed decisions, adapt to change, and pursue sustainable growth.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-[#F0F1FA]">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-24 lg:py-24">
            <div className="order-2 lg:order-1">
              <div className="relative border-l border-indigo-200 pl-8 sm:pl-10">
                <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-[#4F46E5] ring-4 ring-indigo-100" />
                <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#4F46E5]">Built around purpose</p>
                <p className="mt-5 max-w-lg text-lg font-medium leading-8 text-[#343957]">
                  Organisations, particularly educational institutions and other resource-constrained institutions, should not have to invest disproportionate time, effort, and money in building, integrating, and maintaining the software they need to manage their operations.
                </p>
                <p className="mt-5 max-w-lg text-[15px] leading-7 text-[#626B80]">
                  We want to reduce that burden through adaptable, well-engineered software platforms that help organisations operate more efficiently and dedicate more of their resources to their core purpose.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#4F46E5]">02 / Our mission</p>
              <h2 className="mt-5 max-w-xl font-heading text-3xl font-semibold leading-tight tracking-tight text-[#15172B] sm:text-4xl">
                Making powerful operational software more accessible.
              </h2>
              <div className="mt-8 grid grid-cols-3 gap-3" aria-hidden="true">
                <div className="flex h-24 items-end rounded-xl border border-indigo-100 bg-white p-3 sm:h-32 sm:p-4">
                  <span className="text-xs font-semibold text-[#626B80]">Less burden</span>
                </div>
                <div className="flex h-24 items-end rounded-xl bg-[#4F46E5] p-3 sm:h-32 sm:p-4">
                  <span className="text-xs font-semibold text-white">More clarity</span>
                </div>
                <div className="flex h-24 items-end rounded-xl border border-indigo-100 bg-white p-3 sm:h-32 sm:p-4">
                  <span className="text-xs font-semibold text-[#626B80]">Core purpose</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#E5E7EB] bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:py-24">
            <div className="grid gap-8 md:grid-cols-[.72fr_1.28fr] md:gap-16">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#4F46E5]">03 / Our philosophy</p>
                <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight text-[#15172B] sm:text-4xl">
                  Software should connect operations, not add complexity.
                </h2>
              </div>
              <div>
                <p className="max-w-2xl text-[15px] leading-7 text-[#626B80]">
                  These principles guide how we think about operational software and the role it can play in helping organisations move forward.
                </p>
                <ol className="mt-8 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                  {principles.map((principle, index) => {
                    const Icon = principle.icon;
                    return (
                      <li key={principle.title} className="group grid grid-cols-[36px_1fr] gap-4 py-5 sm:grid-cols-[44px_1fr] sm:gap-5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0EDFF] text-[#4F46E5] transition-colors group-hover:bg-[#4F46E5] group-hover:text-white">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-6">
                          <h3 className="text-sm font-extrabold text-[#15172B]">{String(index + 1).padStart(2, '0')} <span className="ml-2">{principle.title}</span></h3>
                          <p className="mt-1.5 max-w-md text-sm leading-6 text-[#626B80] sm:mt-0">{principle.description}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F7F8FC]">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#4F46E5]">A more connected way forward</p>
              <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight text-[#15172B] sm:text-4xl">
                From fragmentation to connection.
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-[#626B80]">A simple idea: connect the work, make information useful, and help people make better-informed decisions.</p>
            </div>
            <ol className="mt-12 grid overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white sm:grid-cols-2 lg:grid-cols-4">
              {transformation.map((stage, index) => {
                const Icon = stage.icon;
                return (
                  <li key={stage.title} className={`relative min-w-0 px-5 py-6 sm:px-6 sm:py-7 ${index < transformation.length - 1 ? 'border-b border-[#E5E7EB]' : ''} ${index < 2 ? 'sm:border-b sm:border-b-[#E5E7EB]' : 'sm:border-b-0'} ${index % 2 === 0 ? 'sm:border-r sm:border-r-[#E5E7EB]' : 'sm:border-r-0'} ${index < transformation.length - 1 ? 'lg:border-b-0 lg:border-r lg:border-r-[#E5E7EB]' : 'lg:border-r-0'}`}>
                    <div className="mb-8 flex items-center justify-between">
                      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${index === 0 ? 'bg-slate-100 text-slate-600' : 'bg-[#F0EDFF] text-[#4F46E5]'}`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400">0{index + 1}</span>
                    </div>
                    <h3 className="text-sm font-extrabold leading-5 text-[#15172B]">{stage.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-[#626B80]">{stage.detail}</p>
                    {index < transformation.length - 1 && <ArrowRight className="absolute right-4 top-[43px] hidden h-4 w-4 text-indigo-300 lg:block" aria-hidden="true" />}
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="border-t border-[#E5E7EB] bg-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-6 sm:py-20 md:grid-cols-[.65fr_1.35fr] md:gap-16 lg:py-24">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#4F46E5]">04 / The journey</p>
              <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0EDFF] text-[#4F46E5]">
                <Route className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
            <div>
              <blockquote className="max-w-4xl font-heading text-2xl font-semibold leading-snug tracking-tight text-[#15172B] sm:text-3xl lg:text-[2.5rem]">
                “We see software as more than a collection of features. We see it as the foundation for connected operations, actionable intelligence, and better decisions.”
              </blockquote>
              <p className="mt-7 max-w-2xl text-[15px] leading-7 text-[#626B80]">
                This is the beginning of a journey to rethink how organisations function and build software that helps them move forward with greater clarity, efficiency, and confidence.
              </p>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-[#171936] text-white">
          <div className="absolute -right-24 -top-52 -z-10 h-[430px] w-[430px] rounded-full border border-indigo-300/10" aria-hidden="true" />
          <div className="absolute -right-8 -top-36 -z-10 h-[300px] w-[300px] rounded-full border border-indigo-300/10" aria-hidden="true" />
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-14 sm:px-6 sm:py-16 md:flex-row md:items-center md:justify-between lg:py-20">
            <div>
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-indigo-300" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[.2em] text-indigo-200">ORBITO Intelligence</p>
              </div>
              <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Organisations to Operations.</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">Better operations begin with better connections.</p>
            </div>
            <a href="/#platform" className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#25234c] transition-colors hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Explore the platform <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E7EB] bg-white px-5 py-8 text-xs text-[#626B80] sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <a href="/" className="flex w-fit items-center gap-2.5 rounded-sm font-heading text-sm font-extrabold text-[#15172B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4F46E5] text-white">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            ORBITO Intelligence
          </a>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            <a href="/#platform" className="transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-indigo-600">Platform</a>
            <a href="/#workflows" className="transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-indigo-600">Workflows</a>
            <a href="/about" aria-current="page" className="text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-indigo-600">About</a>
          </nav>
          <p>Organisations to Operations.</p>
        </div>
      </footer>
    </div>
  );
};
