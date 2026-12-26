import type { CSSProperties } from 'react';
import { Code2, Compass, HeartHandshake, Wrench } from 'lucide-react';
import { SKILL_GROUPS, SkillGroup } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

function SkillIcon({ type }: { type: SkillGroup['iconKey'] }) {
  const iconClass = 'w-5 h-5 text-[#7C3AED]';
  switch (type) {
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={iconClass} aria-hidden="true" />;
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'heart':
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
    default:
      return <Wrench className={iconClass} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      aria-labelledby="skills-heading"
      className={`py-20 md:py-28 bg-white reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 md:mb-14">
          <p className="text-sm font-semibold text-[#6D28D9] mb-3">
            Skills &amp; Technologies
          </p>
          <h2 id="skills-heading" className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#1E1B2E] leading-[1.15]">
            Clinical medicine and community health outreach, supported by practical digital skills.
          </h2>
          <p className="mt-4 text-base text-[#5B5670] leading-relaxed">
            Focused on clinical medicine, first-aid education, youth leadership, and using web skills to support meaningful community work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_GROUPS.map((group, index) => (
            <div
              key={group.title}
              style={{ '--stagger-index': index } as CSSProperties}
              className="group rounded-3xl portfolio-card-soft reveal-card p-6 sm:p-7 flex flex-col"
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#EDE9FE] to-[#F5F3FF] border border-[#E6E1F7] shadow-[0_6px_14px_-8px_rgba(109,40,217,0.3)] flex items-center justify-center mb-5 transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-translate-y-0.5">
                <SkillIcon type={group.iconKey} />
              </div>

              <h3 className="font-display text-lg font-bold text-[#1E1B2E]">
                {group.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5B5670]">
                {group.subtitle}
              </p>

              <ul className="mt-5 pt-5 border-t border-[#E6E1F7] space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm font-medium text-[#1E1B2E] flex items-center justify-between gap-2"
                  >
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
