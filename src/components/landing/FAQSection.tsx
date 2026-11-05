import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is ORBITO INTELLIGENCE?',
    answer:
      'ORBITO is a university-focused digital platform that brings academics, campus services, events, workflows, and administration together.',
  },
  {
    question: 'What does “Organisations to Operations” mean?',
    answer:
      'It describes ORBITO’s focus on connecting people and organizational processes with the day-to-day operations that support them.',
  },
  {
    question: 'What problem does ORBITO aim to solve?',
    answer:
      'Campus information and tasks can be spread across different services. ORBITO brings academic information, campus services, and administrative workflows into one connected experience.',
  },
  {
    question: 'What are ORBITO’s main features?',
    answer:
      'The platform brings together courses and materials, attendance, grades, timetables, assignments, campus directories, events, student services, and request workflows.',
  },
  {
    question: 'Who can use ORBITO?',
    answer:
      'The landing page presents dedicated workspaces for students, faculty, coordinators, and administrators.',
  },
  {
    question: 'How does ORBITO help connect organizational workflows?',
    answer:
      'Requests are presented through five stages-submitted, under review, verification, approved, and completed-so users can follow a process from submission to resolution.',
  },
  {
    question: 'Is ORBITO designed for educational institutions?',
    answer:
      'Yes. ORBITO’s landing page focuses on university needs, including courses, attendance, timetables, campus directories, student services, and approvals.',
  },
  {
    question: 'How can users contact the ORBITO team?',
    answer:
      'A dedicated ORBITO team email or contact form is not listed on this landing page, so no direct contact channel is provided here.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative w-full bg-white py-16 sm:py-20 md:py-24 text-black border-t border-[#E5E7EB] overflow-hidden">
      {/* Full-width animated grid background */}
      <style>{`
        @keyframes grid-draw-faq { 0% { stroke-dashoffset: 1000; opacity: 0; } 50% { opacity: 0.3; } 100% { stroke-dashoffset: 0; opacity: 0.15; } }
        .grid-line-faq { stroke: #cbd5e1; stroke-width: 0.5; opacity: 0; stroke-dasharray: 5 5; stroke-dashoffset: 1000; animation: grid-draw-faq 2s ease-out forwards; }
        .detail-dot-faq { fill: #94a3b8; opacity: 0; animation: grid-draw-faq 2.4s ease-out forwards; }
        @keyframes word-appear { 0% { opacity: 0; transform: translateY(30px) scale(0.8); filter: blur(10px); } 50% { opacity: 0.8; transform: translateY(10px) scale(0.95); filter: blur(2px); } 100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
        .corner-element-animate { position: absolute; width: 40px; height: 40px; border: 1px solid rgba(100, 116, 139, 0.2); opacity: 0; animation: word-appear 1s ease-out forwards; }
      `}</style>
      <svg className="pointer-events-none absolute inset-0 h-full w-full z-0" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id="gridReactFaq" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(100, 116, 139, 0.15)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gridReactFaq)" />
        <line x1="0" y1="20%" x2="100%" y2="20%" className="grid-line-faq" style={{ animationDelay: '0.5s' }} />
        <line x1="0" y1="80%" x2="100%" y2="80%" className="grid-line-faq" style={{ animationDelay: '1s' }} />
        <line x1="20%" y1="0" x2="20%" y2="100%" className="grid-line-faq" style={{ animationDelay: '1.5s' }} />
        <line x1="80%" y1="0" x2="80%" y2="100%" className="grid-line-faq" style={{ animationDelay: '2s' }} />
        <line x1="50%" y1="0" x2="50%" y2="100%" className="grid-line-faq" style={{ animationDelay: '2.5s', opacity: '0.05' }} />
        <line x1="0" y1="50%" x2="100%" y2="50%" className="grid-line-faq" style={{ animationDelay: '3s', opacity: '0.05' }} />
        <circle cx="20%" cy="20%" r="1.5" className="detail-dot-faq" style={{ animationDelay: '3s' }} />
        <circle cx="80%" cy="20%" r="1.5" className="detail-dot-faq" style={{ animationDelay: '3.2s' }} />
        <circle cx="20%" cy="80%" r="1.5" className="detail-dot-faq" style={{ animationDelay: '3.4s' }} />
        <circle cx="80%" cy="80%" r="1.5" className="detail-dot-faq" style={{ animationDelay: '3.6s' }} />
        <circle cx="50%" cy="50%" r="1.2" className="detail-dot-faq" style={{ animationDelay: '4s' }} />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Corner elements */}
        <div className="corner-element-animate top-4 right-4 sm:top-6 sm:right-6" style={{ animationDelay: '4s' }}>
          <div className="absolute top-0 right-0 w-2 h-2 bg-slate-400 opacity-40 rounded-full"></div>
        </div>
        <div className="corner-element-animate top-4 left-[1%]" style={{ animationDelay: '4.2s' }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-400 opacity-40 rounded-full"></div>
        </div>
        <div className="corner-element-animate bottom-2 right-63" style={{ animationDelay: '4.4s' }}>
          <div className="absolute bottom-0 left-0 w-2 h-2 bg-slate-400 opacity-40 rounded-full"></div>
        </div>

        <div className="mx-auto mb-10 max-w-2xl space-y-2 text-center">
          <span className="block text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
            FAQ
          </span>
          <h2 className="font-heading text-2xl font-extrabold text-[#15172B] sm:text-3xl">
            Frequently asked questions
          </h2>
          <p className="text-sm leading-relaxed text-[#626B80]">
            Learn how ORBITO brings university academics, campus services, and operations together.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const triggerId = `faq-trigger-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={faq.question}
                className="self-start rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_4px_18px_rgba(21,23,43,0.04)] transition-shadow hover:shadow-[0_8px_24px_rgba(21,23,43,0.07)]"
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-sm font-bold text-[#15172B] outline-none transition-colors hover:text-[#4F46E5] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4F46E5] sm:px-6 sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-[#626B80] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!isOpen}
                  className="px-5 pb-5 text-sm leading-relaxed text-[#626B80] sm:px-6"
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
