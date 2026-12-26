import { useEffect, useRef } from 'react';
import { CheckCircle2, ExternalLink, HeartHandshake, ShieldCheck, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectDetailModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(
    document.activeElement instanceof HTMLElement ? document.activeElement : null
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const dialog = dialogRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusable = dialog?.querySelectorAll<HTMLElement>(focusableSelector);
    focusable?.[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialog) {
        const elements = Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector))
          .filter((element) => !element.hasAttribute('disabled'));
        if (elements.length === 0) {
          e.preventDefault();
          dialog.focus();
          return;
        }
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      tabIndex={-1}
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E1B2E]/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#E6E1F7] shadow-2xl shadow-[#1E1B2E]/20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-md border-b border-[#EDE9FE]">
          <div className="text-xs font-medium text-[#5B5670]">
            <span className="font-display font-semibold text-[#6D28D9] tabular-nums">
              Project {project.number}
            </span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{project.status}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#1E1B2E] hover:bg-[#F5F3FF] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media header */}
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#F5F3FF] border-b border-[#EDE9FE]">
          {project.useCustomBrowserPreview ? (
            <div className="w-full h-full bg-gradient-to-br from-[#EDE9FE] via-[#F5F3FF] to-[#DDD6FE]/60 p-8 flex items-center justify-center">
              <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl border border-[#E6E1F7] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#F8F7FF] border-b border-[#EDE9FE]">
                  <span className="text-xs font-medium text-[#5B5670]">
                    https://readyhands.netlify.app/
                  </span>
                  <span className="text-xs font-semibold text-[#6D28D9]">Live Site</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#7C3AED] text-white flex items-center justify-center">
                      <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <p className="font-display text-base font-bold text-[#1E1B2E]">
                      Ready Hands Initiative
                    </p>
                  </div>
                  <p className="text-sm text-[#5B5670] leading-relaxed">
                    Youth-led initiative promoting emergency awareness and basic first-aid education in schools and communities across Kenya.
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs font-medium text-[#6D28D9]">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      Emergency Awareness
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <HeartHandshake className="w-3.5 h-3.5" aria-hidden="true" />
                      Community Outreach
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <SafeImage
              src={project.image || ''}
              alt={project.imageAlt}
              fallbackLabel={project.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Full editorial write-up */}
        <div className="p-6 sm:p-8 space-y-7">
          <div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1E1B2E]"
            >
              {project.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#5B5670]">
              {project.shortDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#EDE9FE]">
            <div>
              <h4 className="font-display text-sm font-bold text-[#6D28D9] mb-2">
                Goal
              </h4>
              <p className="text-sm leading-relaxed text-[#1E1B2E]">
                {project.goal}
              </p>
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-[#6D28D9] mb-2">
                My Role
              </h4>
              <p className="text-sm leading-relaxed text-[#1E1B2E]">
                {project.role}
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-[#EDE9FE]">
            <h4 className="font-display text-sm font-bold text-[#6D28D9] mb-3">
              Process &amp; Responsibilities
            </h4>
            <ul className="space-y-2.5">
              {project.process.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#1E1B2E]">
                  <CheckCircle2
                    className="w-4 h-4 text-[#7C3AED] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#F8F7FF] p-5 border border-[#EDE9FE]">
            <h4 className="font-display text-sm font-bold text-[#6D28D9] mb-1.5">
              Result
            </h4>
            <p className="text-sm leading-relaxed text-[#1E1B2E]">
              {project.result}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-[#EDE9FE]">
            <div>
              <p className="text-xs font-semibold text-[#5B5670] mb-1">
                Technologies &amp; Focus Areas
              </p>
              <p className="text-sm font-medium text-[#1E1B2E]">
                {project.technologies.join(' · ')}
              </p>
            </div>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#7C3AED] hover:bg-[#6D28D9] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{project.liveLabel || 'Visit Website'}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              null
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
