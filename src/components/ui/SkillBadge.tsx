import { motion } from 'framer-motion';
import { SkillCategory } from '@/types';

interface SkillBadgeProps {
  name: string;
  category: SkillCategory;
  index?: number;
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

export function SkillBadge({ name, category, index = 0 }: SkillBadgeProps) {
  const style = categoryStyles[category];
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -2, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.025, 0.3) }}
      viewport={{ once: true, margin: '-40px' }}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-colors duration-200 text-xs sm:text-sm font-medium cursor-default ${style.badge}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {name}
    </motion.span>
  );
}
