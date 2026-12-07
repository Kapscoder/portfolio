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
          <motion.span
            className="p-2.5 rounded-xl bg-accent/10 border border-accent/25 text-accent shadow-sm shadow-accent/10"
            initial={{ scale: 0.8, rotate: -8, opacity: 0 }}
            whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <Icon className="w-5 h-5" />
          </motion.span>
        )}
        <h2 className="section-title">{title}</h2>
      </div>
      {subtitle && <p className="section-subtitle max-w-2xl mx-auto">{subtitle}</p>}
      <motion.div
        className={`h-1 w-20 bg-gradient-to-r from-accent via-accent-2 to-purple-400 rounded-full mt-4 ${
          isLeft ? 'origin-left' : 'mx-auto origin-center'
        }`}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, margin: '-80px' }}
      />
    </motion.div>
  );
}
