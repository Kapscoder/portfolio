import { Code2, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { projects, personalInfo } from '@/data/portfolioData';

export function Projects() {
  return (
    <section className="section section-max scroll-mt-navbar" id="projects">
      <SectionHeading
        title="Featured Projects"
        subtitle="Selected full-stack and AI applications built for performance and scale"
        icon={Code2}
      />

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} {...project} index={index} />
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-bg-card border border-color-border text-text-secondary hover:text-accent hover:border-accent/40 font-semibold text-sm transition-all duration-200"
        >
          View all repositories on GitHub
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
