import { ArrowRight, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { useEffect, useRef, type CSSProperties } from 'react';
import { PROFILE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

const MARQUEE_PHRASES = [
  'Clinical Medicine Student',
  'Ready Hands Initiative',
  'First-Aid Awareness',
  'Youth Empowerment',
  'Community Impact',
  'Web Development',
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const frame = window.requestAnimationFrame(() => {
      section.classList.add('hero-animated');
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const headlineWords = [
    ...'Clinical medicine student.'.split(' '),
    ...'Turning health knowledge into practical community action.'.split(' '),
  ];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8F7FF] to-white"
    >
      <div
        aria-hidden="true"
        className="hero-gradient-wash pointer-events-none absolute inset-0"
      />
      {/* Floating soft lavender decorative shapes (compositor-only transforms) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br from-[#EDE9FE] via-[#DDD6FE]/70 to-transparent blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-28 w-80 h-80 rounded-full bg-gradient-to-tr from-[#F5F3FF] via-[#EDE9FE]/80 to-transparent blur-3xl animate-float-reverse"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-10 md:pt-16 pb-12 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Typographic hero */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="hero-tagline animate-hero-fade text-sm font-medium text-[#6D28D9] tracking-wide mb-4">
              {PROFILE.tagline}
            </p>

            <h1
              className="hero-headline font-display font-bold text-[#1E1B2E] tracking-tight leading-[1.08] text-[clamp(2.25rem,4.4vw,3.85rem)] max-w-2xl"
              aria-label="Clinical medicine student. Turning health knowledge into practical community action."
            >
              <span aria-hidden="true">
                {headlineWords.map((word, index) => (
                  <span
                    className={`hero-word ${
                      index >= 3
                        ? 'text-[#7C3AED]'
                        : ''
                    }`}
                    style={{ '--word-index': index } as CSSProperties}
                    key={`${word}-${index}`}
                  >
                    {word}{' '}
                  </span>
                ))}
              </span>
            </h1>

            <p className="hero-intro animate-hero-delay-2 mt-6 text-base md:text-lg leading-relaxed text-[#5B5670] max-w-xl">
              {PROFILE.heroIntro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-primary-actions animate-hero-delay-3 mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white btn-primary whitespace-nowrap shrink-0"
              >
                Explore My Work
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-semibold text-[#1E1B2E] bg-white btn-secondary whitespace-nowrap shrink-0"
              >
                Let&apos;s Connect
              </a>
            </div>

            {/* Social media & direct links */}
            <div className="hero-social-links animate-hero-delay-3 mt-8 pt-6 border-t border-[#EDE9FE] flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#5B5670]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 hover:text-[#6D28D9] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email</span>
              </a>
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#6D28D9] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#6D28D9] transition-colors whitespace-nowrap"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#6D28D9] transition-colors whitespace-nowrap"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right column: Editorial portrait */}
          <div className="hero-photo-reveal lg:col-span-5 animate-hero-delay-2 flex">
            <div className="group relative w-full rounded-3xl overflow-hidden elevated-media-frame p-2.5 sm:p-3">
              <div className="relative w-full h-full min-h-[380px] lg:min-h-[480px] aspect-[3/4] lg:aspect-auto rounded-2xl overflow-hidden bg-[#F5F3FF]">
                <SafeImage
                  src={PROFILE.portraitImage}
                  alt="Editorial studio portrait of Grace Owuor in a white blazer and soft lavender shirt"
                  fallbackLabel="Grace Owuor — Portrait"
                  className="w-full h-full object-cover object-top card-media-zoom"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-width identity row below the hero split */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-[#E6E1F7] grid grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
          <div>
            <p className="text-xs font-medium text-[#6D28D9] mb-1">Based In</p>
            <p className="font-display text-base font-semibold text-[#1E1B2E]">
              {PROFILE.location}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#6D28D9] mb-1">Primary Path</p>
            <p className="font-display text-base font-semibold text-[#1E1B2E]">
              Clinical Medicine
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#6D28D9] mb-1">Community Leadership</p>
            <p className="font-display text-base font-semibold text-[#1E1B2E]">
              Ready Hands Founder
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#6D28D9] mb-1">Education</p>
            <p className="font-display text-base font-semibold text-[#1E1B2E]">
              Diploma in Clinical Medicine
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#6D28D9] mb-1">Supporting Skill</p>
            <p className="font-display text-base font-semibold text-[#1E1B2E]">
              Web Development
            </p>
          </div>
        </div>
      </div>

      {/* Subtle marquee divider ribbon */}
      <div
        aria-hidden="true"
        className="w-full border-y border-[#E6E1F7] bg-[#F8F7FF] py-3.5 overflow-hidden select-none"
      >
        <div className="animate-marquee items-center gap-10">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map(
            (phrase, idx) => (
              <span
                key={`${phrase}-${idx}`}
                className="flex items-center gap-10 font-display text-sm font-medium text-[#5B5670] whitespace-nowrap"
              >
                <span>{phrase}</span>
                <span className="text-[#A78BFA]">·</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
