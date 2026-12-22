import { type CSSProperties } from 'react';
import { Download, FileText, Quote } from 'lucide-react';
import { PROFILE, TESTIMONIAL_SLOTS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import cvUrl from '../assets/documents/Grace_Owuor_CV.pdf';

export function TestimonialsAndCVSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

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
              <a
                href={cvUrl}
                download={PROFILE.cvFilename}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white btn-primary cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>
              <span className="text-xs text-[#5B5670] text-center lg:text-right">
                {PROFILE.cvFilename}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
