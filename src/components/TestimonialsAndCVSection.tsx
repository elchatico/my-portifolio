import { type CSSProperties } from 'react';
import { Download, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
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
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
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
                Review my full education, leadership roles, community outreach, and growing technical profile in one document.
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
