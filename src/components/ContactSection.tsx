import { FormEvent, useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const copyResetTimer = useRef<number | null>(null);
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => () => {
    if (copyResetTimer.current !== null) {
      window.clearTimeout(copyResetTimer.current);
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (copyResetTimer.current !== null) {
        window.clearTimeout(copyResetTimer.current);
      }
      copyResetTimer.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const buildMailtoHref = () => {
    const subj = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.fullName.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.fullName.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subj}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg('Please fill in your name, email address, and message.');
      setSubmitted(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      setSubmitted(false);
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
    window.location.href = buildMailtoHref();
  };

  const updateForm = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setSubmitted(false);
    if (errorMsg) setErrorMsg('');
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-20 md:py-28 bg-[#F8F7FF] border-t border-[#EDE9FE] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Direct contact details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#6D28D9] mb-3">
                Get in Touch
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#1E1B2E] leading-[1.15]">
                Have a project, opportunity or idea? Let&apos;s connect and build something meaningful.
              </h2>

              <div className="mt-8 space-y-5">
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E6E1F7]">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#7C3AED] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-[#5B5670]">Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-sm sm:text-base font-semibold text-[#1E1B2E] hover:text-[#6D28D9] transition-colors break-all"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#6D28D9] bg-white border border-[#E6E1F7] hover:bg-[#F5F3FF] transition-colors shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3 pb-5 border-b border-[#E6E1F7]">
                  <Phone className="w-5 h-5 text-[#7C3AED] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#5B5670]">Phone</p>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s/g, '')}`}
                      className="text-sm sm:text-base font-semibold text-[#1E1B2E] hover:text-[#6D28D9] transition-colors tabular-nums"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-5 border-b border-[#E6E1F7]">
                  <MessageCircle className="w-5 h-5 text-[#7C3AED] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#5B5670]">WhatsApp</p>
                    <a
                      href={PROFILE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#6D28D9] hover:text-[#5B21B6] transition-colors"
                    >
                      <span>Start a WhatsApp conversation</span>
                    </a>
                  </div>
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-6 text-sm text-[#5B5670]">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#6D28D9] transition-colors"
                  >
                    <Github className="w-4 h-4 text-[#7C3AED]" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#6D28D9] transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-[#7C3AED]" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <div
              style={{ '--stagger-index': 1 } as CSSProperties}
              className="rounded-3xl portfolio-card reveal-card p-6 sm:p-9"
            >
              <h3 className="font-display text-xl font-bold text-[#1E1B2E] mb-1.5">
                Send a message
              </h3>
              <p className="text-sm text-[#5B5670] mb-6">
                Draft your note below. Submitting the form opens a prepared email in your default email app.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#1E1B2E] mb-2"
                    >
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => updateForm('fullName', e.target.value)}
                      aria-invalid={Boolean(errorMsg && !form.fullName.trim())}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F7FF] border border-[#E6E1F7] text-sm text-[#1E1B2E] placeholder:text-[#8E89A3] focus:bg-white focus:border-[#7C3AED] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#1E1B2E] mb-2"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => updateForm('email', e.target.value)}
                      aria-invalid={Boolean(errorMsg && (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())))}
                      aria-describedby={errorMsg ? 'contact-form-error' : undefined}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F7FF] border border-[#E6E1F7] text-sm text-[#1E1B2E] placeholder:text-[#8E89A3] focus:bg-white focus:border-[#7C3AED] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#1E1B2E] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => updateForm('subject', e.target.value)}
                    placeholder="Collaboration, project inquiry, or speaking invitation"
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F7FF] border border-[#E6E1F7] text-sm text-[#1E1B2E] placeholder:text-[#8E89A3] focus:bg-white focus:border-[#7C3AED] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#1E1B2E] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => updateForm('message', e.target.value)}
                    aria-invalid={Boolean(errorMsg && !form.message.trim())}
                    aria-describedby={errorMsg ? 'contact-form-error' : undefined}
                    placeholder="Share a little about your project or idea..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F7FF] border border-[#E6E1F7] text-sm text-[#1E1B2E] placeholder:text-[#8E89A3] focus:bg-white focus:border-[#7C3AED] focus:outline-none transition-colors resize-y"
                  />
                </div>

                {errorMsg && (
                  <p id="contact-form-error" role="alert" className="text-sm font-medium text-[#B91C1C]">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white btn-primary cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Prepare Message</span>
                  </button>

                  <a
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#5B5670] hover:text-[#6D28D9] transition-colors whitespace-nowrap"
                  >
                    <span>Or message on WhatsApp</span>
                  </a>
                </div>
              </form>

              {submitted && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE] p-5 flex items-start gap-3 text-sm"
                >
                  <Info className="w-5 h-5 text-[#7C3AED] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-2">
                    <p className="font-semibold text-[#1E1B2E]">
                      Message prepared
                    </p>
                    <p className="text-[#5B5670] leading-relaxed">
                      Your email app should open with the message details filled in. Review it, then send it to complete your inquiry.
                    </p>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D28D9] hover:text-[#5B21B6] underline underline-offset-4"
                    >
                      Open this draft in your email app
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
