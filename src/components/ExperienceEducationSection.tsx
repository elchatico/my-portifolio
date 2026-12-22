import type { CSSProperties } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION_ITEMS, EXPERIENCE_ITEMS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function ExperienceEducationSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      className={`py-20 md:py-28 bg-gradient-to-b from-[#F8F7FF] to-white border-t border-[#EDE9FE] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Experience & Leadership */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3">
              <Briefcase className="w-5 h-5 text-[#7C3AED]" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#6D28D9]">
                Experience &amp; Leadership
              </p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#1E1B2E] leading-[1.15] mb-10">
              Leading initiatives with purpose and clarity.
            </h2>

            <div className="space-y-8">
              {EXPERIENCE_ITEMS.map((item, index) => (
                <article
                  key={item.organization}
                  style={{ '--stagger-index': index } as CSSProperties}
                  className="rounded-3xl portfolio-card reveal-card reveal-card-from-left p-6 sm:p-8"
                >
                  <p className="text-xs font-medium text-[#6D28D9] mb-2">
                    {item.context}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1E1B2E]">
                    {item.organization}
                  </h3>
                  <p className="text-sm font-semibold text-[#5B5670] mt-1">
                    {item.role}
                  </p>
                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#5B5670]">
                    {item.summary}
                  </p>

                  <ul className="mt-5 pt-5 border-t border-[#F5F3FF] space-y-2.5 text-sm text-[#1E1B2E]">
                    {item.responsibilities.map((resp, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {resp}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Education */}
          <div id="education" className="lg:col-span-5 scroll-mt-24">
            <div className="flex items-center gap-3 mb-3">
              <GraduationCap className="w-5 h-5 text-[#7C3AED]" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#6D28D9]">
                Education
              </p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#1E1B2E] leading-[1.15] mb-10">
              Academic foundation.
            </h2>

            <div className="space-y-6">
              {EDUCATION_ITEMS.map((edu, index) => (
                <article
                  key={edu.institution}
                  style={{ '--stagger-index': index + 1 } as CSSProperties}
                  className={`reveal-card reveal-card-from-right pb-6 ${
                    index < EDUCATION_ITEMS.length - 1
                      ? 'border-b border-[#E6E1F7]'
                      : ''
                  }`}
                >
                  <p className="text-xs font-semibold text-[#6D28D9] tabular-nums mb-1.5">
                    {edu.period}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#1E1B2E] leading-snug">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#1E1B2E]">
                    {edu.credential}
                  </p>
                  <p className="mt-2 text-sm text-[#5B5670] leading-relaxed">
                    {edu.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
