import type { CSSProperties } from 'react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

const FOCUS_PILLARS = [
  'Clinical Medicine',
  'Community Health Outreach',
  'Ready Hands Initiative',
  'Youth Empowerment',
  'Leadership',
  'Web Development',
];

export function AboutSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`py-20 md:py-28 bg-white reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Visual column */}
          <div
            className="lg:col-span-5 flex flex-col justify-between gap-6 reveal-card"
            style={{ '--stagger-index': 0 } as CSSProperties}
          >
            <div className="group rounded-3xl overflow-hidden elevated-media-frame p-2 h-full">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-2xl bg-[#F5F3FF]">
                <SafeImage
                  src={PROFILE.workspaceImage}
                  alt="Bright sunlit desk with a medical stethoscope and study materials, representing a clinical medicine journey"
                  fallbackLabel="Clinical Medicine Studies"
                  className="w-full h-full object-cover card-media-zoom"
                />
              </div>
            </div>
          </div>

          {/* Narrative column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#6D28D9] mb-3">
              About Me
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#1E1B2E] leading-[1.15]">
              Pursuing clinical medicine and bringing practical health education to communities.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#5B5670] max-w-[65ch]">
              {PROFILE.aboutParagraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            {/* Philosophy surface (soft lavender gradient border & layered shadow) */}
            <div
              className="mt-8 rounded-2xl portfolio-card-soft p-6 sm:p-7 reveal-card"
              style={{ '--stagger-index': 2 } as CSSProperties}
            >
              <p className="text-xs font-semibold text-[#6D28D9] mb-2">
                Guiding Approach
              </p>
              <blockquote className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1E1B2E] leading-snug">
                &ldquo;{PROFILE.philosophy}&rdquo;
              </blockquote>
            </div>

            {/* Clean unboxed focus list with subtle typographic separators */}
            <div className="mt-8 pt-6 border-t border-[#EDE9FE]">
              <p className="text-xs font-semibold text-[#5B5670] mb-3">
                Areas of Focus
              </p>
              <p className="text-sm font-medium text-[#1E1B2E] leading-loose">
                {FOCUS_PILLARS.map((item, idx) => (
                  <span key={item}>
                    <span>{item}</span>
                    {idx < FOCUS_PILLARS.length - 1 && (
                      <span className="mx-2.5 text-[#A78BFA]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
