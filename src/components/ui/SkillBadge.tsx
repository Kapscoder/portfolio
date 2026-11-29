import { SkillCategory } from '@/types';

interface SkillBadgeProps {
  name: string;
  category: SkillCategory;
}

const categoryStyles: Record<SkillCategory, { badge: string; dot: string }> = {
  language: {
    badge: 'border-amber-500/25 text-amber-300 bg-amber-500/5 hover:border-amber-400/50 hover:bg-amber-500/10',
    dot: 'bg-amber-400',
  },
  framework: {
    badge: 'border-emerald-500/25 text-emerald-300 bg-emerald-500/5 hover:border-emerald-400/50 hover:bg-emerald-500/10',
    dot: 'bg-emerald-400',
  },
  database: {
    badge: 'border-indigo-500/25 text-indigo-300 bg-indigo-500/5 hover:border-indigo-400/50 hover:bg-indigo-500/10',
    dot: 'bg-indigo-400',
  },
  tool: {
    badge: 'border-pink-500/25 text-pink-300 bg-pink-500/5 hover:border-pink-400/50 hover:bg-pink-500/10',
    dot: 'bg-pink-400',
  },
  concept: {
    badge: 'border-teal-500/25 text-teal-300 bg-teal-500/5 hover:border-teal-400/50 hover:bg-teal-500/10',
    dot: 'bg-teal-400',
  },
};

export function SkillBadge({ name, category }: SkillBadgeProps) {
  const style = categoryStyles[category];
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all duration-200 text-xs sm:text-sm font-medium ${style.badge}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {name}
    </span>
  );
}
