import React, { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialFormData: ContactFormData = {
  name: '',
  email: '',
  subject: 'General enquiry',
  message: ''
};

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [emailDraft, setEmailDraft] = useState('');

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setEmailDraft('');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      '',
      formData.message
    ].join('\n');

    setEmailDraft(
      `mailto:support@orbito.space?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`
    );
  };

  return (
    <section id="contact" className="border-t border-[#E5E7EB] bg-white px-6 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl space-y-2 text-center">
          <span className="block text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
            CONTACT
          </span>
          <h2 className="font-heading text-2xl font-extrabold text-[#15172B] sm:text-3xl">
            Get in touch
          </h2>
          <p className="text-sm leading-relaxed text-[#626B80] sm:text-base">
            Have a question about ORBITO? We’d be glad to hear from you.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-[0_12px_40px_rgba(21,23,43,0.06)] md:grid-cols-2">
          <div className="bg-[#F7F8FC] p-6 sm:p-8 lg:p-10">
            <h3 className="font-heading text-xl font-bold text-[#15172B]">
              Contact information
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#626B80]">
              Reach out to the ORBITO team with your questions.
            </p>

            <div className="mt-8 space-y-5">
              <a
                href="mailto:support@orbito.space"
                className="group flex items-center gap-4 rounded-xl p-2 text-sm text-[#15172B] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#4F46E5] shadow-sm">
                  <Mail aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="break-all group-hover:text-[#4F46E5]">support@orbito.space</span>
              </a>
              <div className="flex items-start gap-4 rounded-xl p-2 text-sm leading-relaxed text-[#15172B]">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#4F46E5] shadow-sm">
                  <MapPin aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="pt-2">Greater Noida, Uttar Pradesh, India</span>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-[#15172B]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full rounded-xl border border-[#D9DDE7] bg-white px-3.5 py-3 text-sm text-[#15172B] outline-none transition placeholder:text-slate-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-[#15172B]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-[#D9DDE7] bg-white px-3.5 py-3 text-sm text-[#15172B] outline-none transition placeholder:text-slate-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold text-[#15172B]">
                  Subject
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-[#D9DDE7] bg-white px-3.5 py-3 text-sm text-[#15172B] outline-none transition focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
                >
                  <option>General enquiry</option>
                  <option>Product information</option>
                  <option>Technical support</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-[#15172B]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  required
                  className="w-full resize-y rounded-xl border border-[#D9DDE7] bg-white px-3.5 py-3 text-sm leading-relaxed text-[#15172B] outline-none transition placeholder:text-slate-400 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
                >
                  <span>Prepare email</span>
                  <Send aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>

              <p aria-live="polite" className="text-xs leading-relaxed text-[#626B80]">
                {emailDraft ? (
                  <>
                    Email draft prepared. Your message has not been sent by this page.{' '}
                    <a
                      href={emailDraft}
                      className="font-semibold text-[#4F46E5] underline underline-offset-2 hover:text-indigo-700"
                    >
                      Open your email app
                    </a>
                    .
                  </>
                ) : (
                  'This form prepares a draft in your email app; it does not send or store your message.'
                )}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
