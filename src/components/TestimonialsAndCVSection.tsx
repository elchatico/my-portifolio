import { useState, type CSSProperties } from 'react';
import { Download, FileText, Info, Quote } from 'lucide-react';
import { PROFILE, TESTIMONIAL_SLOTS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function TestimonialsAndCVSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [showCvGuide, setShowCvGuide] = useState(false);

  return (
    <section
      ref={ref}
      className={`py-20 md:py-28 bg-white border-t border-[#EDE9FE] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-24">
        {/* Testimonials (Honest placeholders only — zero fabricated endorsements) */}
        <div id="testimonials">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#6D28D9] mb-3">
              Testimonials
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#1E1B2E] leading-[1.15]">
              Voices from collaborators and mentors.
            </h2>
            <p className="mt-4 text-base text-[#5B5670] leading-relaxed">
              These spaces are intentionally reserved for genuine, verified endorsements as collaborations grow. No placeholder quotes are fabricated.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIAL_SLOTS.map((slot, index) => (
              <div
                key={slot.slot}
                style={{ '--stagger-index': index } as CSSProperties}
                className="testimonial-placeholder-card reveal-card rounded-3xl p-7 flex flex-col justify-between min-h-[220px]"
              >
                <div>
                  <Quote className="w-6 h-6 text-[#A78BFA] mb-4" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-[#5B5670] italic">
                    &ldquo;{slot.prompt}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#EDE9FE]">
                  <p className="font-display text-sm font-semibold text-[#1E1B2E]">
                    {slot.slot}
                  </p>
                  <p className="text-xs text-[#6D28D9] mt-0.5">
                    {slot.suggestedSource}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Downloadable CV band */}
        <div
          id="cv"
          style={{ '--stagger-index': 2 } as CSSProperties}
          className="rounded-3xl portfolio-card-soft reveal-card p-8 sm:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#6D28D9] mb-3">
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Curriculum Vitae</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1E1B2E]">
                Download Grace Owuor&apos;s CV
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5B5670] leading-relaxed max-w-2xl">
                Review my full education, leadership roles, community outreach, and growing technical profile in one document. Expected file:{' '}
                <span className="font-medium text-[#1E1B2E]">
                  {PROFILE.cvExpectedPath}
                </span>
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
              <button
                type="button"
                onClick={() => setShowCvGuide((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white btn-primary cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </button>
              <span className="text-xs text-[#5B5670] text-center lg:text-right">
                Placeholder · {PROFILE.cvFilename} not yet uploaded
              </span>
            </div>
          </div>

          {showCvGuide && (
            <div
              role="status"
              className="mt-6 pt-6 border-t border-[#DDD6FE] flex items-start gap-3 text-sm text-[#1E1B2E]"
            >
              <Info className="w-5 h-5 text-[#7C3AED] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1.5">
                <p className="font-semibold">
                  How to activate the real CV download:
                </p>
                <p className="text-[#5B5670] leading-relaxed">
                  Place your finalized PDF at{' '}
                  <code className="px-1.5 py-0.5 rounded bg-white border border-[#E6E1F7] text-xs text-[#6D28D9]">
                    assets/documents/{PROFILE.cvFilename}
                  </code>{' '}
                  (or in the <code className="px-1.5 py-0.5 rounded bg-white border border-[#E6E1F7] text-xs text-[#6D28D9]">public/assets/documents/</code> folder when using Vite), then point the download link directly to that file so visitors receive your PDF automatically.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
