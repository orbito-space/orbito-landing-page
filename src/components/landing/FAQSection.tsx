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
      'Requests are presented through five stages—submitted, under review, verification, approved, and completed—so users can follow a process from submission to resolution.',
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
    <section id="faq" className="border-t border-[#E5E7EB] bg-white px-6 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl">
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
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
