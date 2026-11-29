import { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  align?: 'center' | 'left';
}

export function SectionHeading({
  title,
  subtitle,
  icon: Icon,
  align = 'center',
}: SectionHeadingProps) {
  const isLeft = align === 'left';

  return (
    <motion.div
      className={`${isLeft ? 'text-left' : 'text-center'} mb-12`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: '-80px' }}
    >
      <div className={`flex items-center ${isLeft ? 'justify-start' : 'justify-center'} gap-3 mb-3`}>
        {Icon && (
          <span className="p-2.5 rounded-xl bg-accent/10 border border-accent/25 text-accent">
            <Icon className="w-5 h-5" />
          </span>
        )}
        <h2 className="section-title">{title}</h2>
      </div>
      {subtitle && <p className="section-subtitle max-w-2xl mx-auto">{subtitle}</p>}
      <div
        className={`h-1 w-16 bg-gradient-to-r from-accent to-accent-2 rounded-full mt-4 ${
          isLeft ? '' : 'mx-auto'
        }`}
      />
    </motion.div>
  );
}
