import { ExternalLink, Github, BookOpen, Brain, Briefcase, Sparkles } from 'lucide-react';
import { Project } from '@/types';
import { TechTag } from './TechTag';
import { SpotlightCard } from './SpotlightCard';

interface ProjectCardProps extends Project {
  index?: number;
}

const iconMap: Record<string, React.ElementType> = {
  BookOpen,
  Brain,
  Briefcase,
};

export function ProjectCard({
  title,
  description,
  techs,
  metrics,
  githubUrl,
  liveUrl,
  accentColor,
  icon,
  index = 0,
}: ProjectCardProps) {
  const IconComponent = iconMap[icon];

  return (
    <SpotlightCard
      spotlightColor={`${accentColor}24`}
      className="h-full flex flex-col group"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: '-50px' }}
    >
      {/* Subtle top accent bar */}
      <div
        className="absolute -top-6 -left-6 -right-6 h-[3px] opacity-80 group-hover:opacity-100 transition-opacity"
        style={{ background: `linear-gradient(90deg, ${accentColor}, transparent)` }}
      />

      {/* Icon & Title */}
      <div className="flex items-start justify-between gap-3 mb-3 pt-1">
        {IconComponent && (
          <div
            className="p-2.5 rounded-xl border transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3"
            style={{
              backgroundColor: `${accentColor}15`,
              borderColor: `${accentColor}35`,
              color: accentColor,
            }}
          >
            <IconComponent className="w-6 h-6" />
          </div>
        )}
      </div>

      <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-accent transition-colors">
        {title}
      </h3>
      <p className="text-text-secondary text-sm leading-relaxed mb-4 flex-grow">{description}</p>

      {metrics && (
        <div className="mb-4 px-3 py-2 bg-bg-primary/70 rounded-xl border border-color-border group-hover:border-white/15 transition-colors flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 flex-shrink-0" style={{ color: accentColor }} />
          <p className="text-text-primary/90 text-xs font-mono">{metrics}</p>
        </div>
      )}

      <div className="mb-5">
        <div className="flex flex-wrap gap-1.5">
          {techs.map((tech) => (
            <TechTag key={tech} name={tech} />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2.5 mt-auto pt-4 border-t border-color-border">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3.5 py-2 bg-accent/10 border border-accent/25 text-accent hover:bg-accent hover:text-slate-950 rounded-xl transition-all duration-200 text-sm font-semibold active:scale-95"
        >
          <Github className="w-4 h-4" />
          Source Code
        </a>
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-accent-2/10 border border-accent-2/25 text-accent-2 hover:bg-accent-2 hover:text-slate-950 rounded-xl transition-all duration-200 text-sm font-semibold active:scale-95"
          >
            <ExternalLink className="w-4 h-4" />
            Live Demo
          </a>
        )}
      </div>
    </SpotlightCard>
  );
}
