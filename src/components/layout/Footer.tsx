import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '@/data/portfolioData';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-bg-secondary/90 border-t border-color-border mt-16">
      <div className="section-max px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Left */}
          <div className="text-center md:text-left">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xl font-display font-extrabold text-gradient hover:opacity-80 transition-opacity"
            >
              Kapil Wavale
            </button>
            <p className="text-text-secondary text-sm mt-1.5">
              Full Stack Developer • Built with React, TypeScript &amp; Tailwind CSS
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-text-secondary">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-bg-card rounded-xl hover:border-accent/50 hover:text-accent border border-color-border text-text-secondary transition-all duration-300"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-bg-card rounded-xl hover:border-accent/50 hover:text-accent border border-color-border text-text-secondary transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 bg-bg-card rounded-xl hover:border-accent/50 hover:text-accent border border-color-border text-text-secondary transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="border-t border-color-border mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-text-muted text-xs">
          <p>&copy; {currentYear} Kapil Wavale. All rights reserved.</p>
          <p className="font-mono">{personalInfo.location}</p>
        </div>
      </div>
    </footer>
  );
}
