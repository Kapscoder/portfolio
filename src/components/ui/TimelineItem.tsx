import { motion } from 'framer-motion';
import { Calendar, MapPin, ChevronRight } from 'lucide-react';
import { TechTag } from './TechTag';

interface TimelineItemProps {
  role: string;
  company: string;
  duration: string;
  type: 'Onsite' | 'Remote';
  bullets: string[];
  techs: string[];
  isCurrent?: boolean;
  index?: number;
}

export function TimelineItem({
  role,
  company,
  duration,
  type,
  bullets,
  techs,
  isCurrent,
  index = 0,
}: TimelineItemProps) {
  return (
    <motion.div
      className="relative pl-8 sm:pl-10 pb-10 last:pb-0"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      viewport={{ once: true, margin: '-60px' }}
    >
      {/* Timeline dot */}
      <div
        className={`absolute left-0 top-2.5 w-3.5 h-3.5 rounded-full ring-4 ring-bg-primary ${
          isCurrent
            ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]'
            : 'bg-accent shadow-[0_0_12px_rgba(56,189,248,0.5)]'
        }`}
      />

      {/* Timeline line */}
      <div className="absolute left-[6px] top-6 bottom-0 w-px bg-gradient-to-b from-accent/60 via-accent-2/30 to-transparent" />

      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
          <div>
            <h3 className="text-xl font-bold text-text-primary">{role}</h3>
            <p className="text-accent font-semibold text-base mt-0.5">{company}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {isCurrent && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-full text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Current
              </span>
            )}
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-bg-primary/80 border border-color-border rounded-full text-xs font-medium text-text-secondary">
              <MapPin className="w-3 h-3 text-accent" />
              {type}
            </span>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 text-text-muted text-xs font-mono mb-4">
          <Calendar className="w-3.5 h-3.5 text-accent/80" />
          {duration}
        </div>

        <ul className="space-y-2.5 mb-5">
          {bullets.map((bullet, i) => (
            <li key={i} className="text-text-secondary text-sm leading-relaxed flex gap-2.5">
              <ChevronRight className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 pt-4 border-t border-color-border">
          {techs.map((tech) => (
            <TechTag key={tech} name={tech} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
