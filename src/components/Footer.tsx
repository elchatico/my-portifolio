import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-[#E6E1F7] py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-8 border-b border-[#F5F3FF]">
          <div>
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-[#1E1B2E] hover:text-[#6D28D9] transition-colors"
            >
              {PROFILE.name}
            </a>
            <p className="mt-1 text-sm text-[#5B5670]">{PROFILE.tagline}</p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#5B5670]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#6D28D9] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Grace Owuor"
              className="w-10 h-10 rounded-full bg-[#F8F7FF] border border-[#E6E1F7] flex items-center justify-center text-[#5B5670] hover:text-[#6D28D9] hover:border-[#C4B5FD] transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message Grace Owuor on WhatsApp"
              className="w-10 h-10 rounded-full bg-[#F8F7FF] border border-[#E6E1F7] flex items-center justify-center text-[#5B5670] hover:text-[#6D28D9] hover:border-[#C4B5FD] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Grace Owuor on GitHub"
              className="w-10 h-10 rounded-full bg-[#F8F7FF] border border-[#E6E1F7] flex items-center justify-center text-[#5B5670] hover:text-[#6D28D9] hover:border-[#C4B5FD] transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Grace Owuor on LinkedIn"
              className="w-10 h-10 rounded-full bg-[#F8F7FF] border border-[#E6E1F7] flex items-center justify-center text-[#5B5670] hover:text-[#6D28D9] hover:border-[#C4B5FD] transition-colors"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#5B5670]">
          <p className="tabular-nums">
            &copy; {year} {PROFILE.name}. All rights reserved.
          </p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
