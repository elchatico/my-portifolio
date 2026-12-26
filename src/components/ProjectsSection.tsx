import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, ExternalLink, HeartHandshake, ShieldCheck } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';
import { ProjectDetailModal } from './ProjectDetailModal';

const FILTER_OPTIONS: ProjectCategory[] = [
  'All',
  'Web Development',
  'Community Impact',
];

function ReadyHandsBrowserPreview() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#EDE9FE] via-[#F5F3FF] to-[#DDD6FE]/60 p-5 sm:p-8 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-[0_14px_30px_-10px_rgba(109,40,217,0.16),0_4px_12px_-4px_rgba(30,27,46,0.05)] border border-[#E6E1F7] overflow-hidden card-media-zoom">
        {/* Browser bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#F8F7FF] border-b border-[#EDE9FE]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DDD6FE]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#C4B5FD]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#A78BFA]" />
          </div>
          <span className="text-[11px] font-medium text-[#5B5670] truncate max-w-[200px]">
            readyhands.netlify.app
          </span>
          <span className="w-6" aria-hidden="true" />
        </div>

        {/* Faithful minimalist preview of Ready Hands Initiative */}
        <div className="p-5 sm:p-6 bg-white">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#7C3AED] text-white flex items-center justify-center">
                <HeartHandshake className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="font-display text-sm font-bold text-[#1E1B2E]">
                Ready Hands Initiative
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#6D28D9]">Live</span>
          </div>

          <h4 className="font-display text-lg font-bold text-[#1E1B2E] leading-snug">
            Emergency awareness &amp; basic first-aid education for youth.
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-[#5B5670]">
            A youth-led initiative equipping schools and communities with practical preparedness skills.
          </p>

          <div className="mt-4 pt-4 border-t border-[#F5F3FF] grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#F8F7FF] p-3">
              <ShieldCheck className="w-4 h-4 text-[#7C3AED] mb-1.5" aria-hidden="true" />
              <p className="text-[11px] font-semibold text-[#1E1B2E]">School Outreach</p>
              <p className="text-[10px] text-[#5B5670] mt-0.5">Practical awareness</p>
            </div>
            <div className="rounded-xl bg-[#F8F7FF] p-3">
              <HeartHandshake className="w-4 h-4 text-[#7C3AED] mb-1.5" aria-hidden="true" />
              <p className="text-[11px] font-semibold text-[#1E1B2E]">Youth-Led</p>
              <p className="text-[10px] text-[#5B5670] mt-0.5">Community impact</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      ref={ref}
      aria-labelledby="projects-heading"
      className={`py-20 md:py-28 bg-[#F8F7FF] border-y border-[#EDE9FE] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section header + interactive segmented filter control */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#6D28D9] mb-3">
              Featured Projects
            </p>
            <h2 id="projects-heading" className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#1E1B2E] leading-[1.15]">
              Clinical medicine and community health outreach, supported by digital projects.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EDE9FE]/70 border border-[#E6E1F7] self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = activeCategory === category;
              const tabId = `project-tab-${category.toLowerCase().replaceAll(' ', '-')}`;
              return (
                <button
                  key={category}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="project-results"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveCategory(category)}
                  onKeyDown={(event) => {
                    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
                    event.preventDefault();
                    const currentIndex = FILTER_OPTIONS.indexOf(category);
                    let nextIndex = currentIndex;
                    if (event.key === 'ArrowLeft') {
                      nextIndex = (currentIndex - 1 + FILTER_OPTIONS.length) % FILTER_OPTIONS.length;
                    } else if (event.key === 'ArrowRight') {
                      nextIndex = (currentIndex + 1) % FILTER_OPTIONS.length;
                    } else if (event.key === 'Home') {
                      nextIndex = 0;
                    } else if (event.key === 'End') {
                      nextIndex = FILTER_OPTIONS.length - 1;
                    }
                    const nextCategory = FILTER_OPTIONS[nextIndex];
                    setActiveCategory(nextCategory);
                    document.getElementById(
                      `project-tab-${nextCategory.toLowerCase().replaceAll(' ', '-')}`
                    )?.focus();
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#1E1B2E] shadow-sm shadow-[#8B5CF6]/10'
                      : 'text-[#5B5670] hover:text-[#1E1B2E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic project showcase grid */}
        <div
          key={activeCategory}
          id="project-results"
          role="tabpanel"
          aria-labelledby={`project-tab-${activeCategory.toLowerCase().replaceAll(' ', '-')}`}
          tabIndex={0}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              style={{ '--stagger-index': index } as CSSProperties}
              className={`group flex flex-col rounded-3xl overflow-hidden portfolio-card featured-project-card ${
                isVisible ? 'project-filter-enter' : 'reveal-card'
              }`}
            >
              {/* Visual frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F3FF] border-b border-[#EDE9FE]">
                {project.useCustomBrowserPreview ? (
                  <ReadyHandsBrowserPreview />
                ) : (
                  <SafeImage
                    src={project.image || ''}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="w-full h-full object-cover card-media-zoom"
                  />
                )}
                {/* Subtle layered purple vignette overlay on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4C1D95]/14 via-transparent to-[#EDE9FE]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-6 sm:p-8">
                {/* Clean unboxed metadata */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#5B5670] mb-3">
                  <span className="font-display font-semibold text-[#6D28D9] tabular-nums">
                    Project {project.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.status}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1E1B2E] leading-snug">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#5B5670]">
                  {project.shortDescription}
                </p>

                {/* Role & Result preview */}
                <div className="mt-5 pt-5 border-t border-[#F5F3FF] space-y-2.5 text-sm">
                  <p className="text-[#1E1B2E]">
                    <span className="font-semibold">Role: </span>
                    <span className="text-[#5B5670]">{project.role}</span>
                  </p>
                  <p className="text-[#1E1B2E]">
                    <span className="font-semibold">Goal: </span>
                    <span className="text-[#5B5670]">{project.goal}</span>
                  </p>
                </div>

                {/* Unboxed tech / focus line */}
                <p className="mt-4 text-xs text-[#6D28D9] font-medium">
                  {project.technologies.join(' · ')}
                </p>

                {/* Actions */}
                <div className="mt-auto pt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D28D9] hover:text-[#5B21B6] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5B5670] hover:text-[#1E1B2E] transition-colors whitespace-nowrap"
                    >
                      <span>{project.liveLabel || 'Live Link'}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
