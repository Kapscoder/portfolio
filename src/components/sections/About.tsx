import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Terminal } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { personalInfo, stats } from '@/data/portfolioData';

function StatCard({ value, suffix, index }: (typeof stats)[0] & { index: number }) {
  const [count, setCount] = useState(0);
  const numValue = parseInt(value, 10);
  const { ref, isInView } = useScrollAnimation();

  useEffect(() => {
    if (!isInView) return;

    let frameId: number;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * numValue));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, numValue]);

  return (
    <SpotlightCard
      ref={ref}
      className="text-center py-6 px-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
    >
      <div className="stat-value font-display text-3xl sm:text-4xl font-extrabold text-gradient mb-1.5">
        {count}+
      </div>
      <div className="text-sm font-medium text-text-secondary">{suffix}</div>
    </SpotlightCard>
  );
}

export function About() {
  return (
    <section className="section section-max scroll-mt-navbar" id="about">
      <SectionHeading
        title="About Me"
        subtitle="Full-stack engineer focused on scalable architecture and clean user experiences"
        icon={User}
      />

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left - Bio */}
        <motion.div
          className="lg:col-span-7 space-y-4"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true, margin: '-80px' }}
        >
          {personalInfo.bio.map((para, i) => (
            <p key={i} className="text-text-secondary leading-relaxed text-base sm:text-lg">
              {para}
            </p>
          ))}
        </motion.div>

        {/* Right - Developer Profile Card */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <div className="relative rounded-2xl bg-bg-card/90 border border-color-border hover:border-accent/40 shadow-2xl hover:shadow-[0_20px_45px_-12px_rgba(56,189,248,0.18)] transition-all duration-300 overflow-hidden">
            {/* Window Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-bg-secondary/90 border-b border-color-border">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="flex items-center gap-1.5 text-xs font-mono text-text-muted">
                <Terminal className="w-3.5 h-3.5 text-accent" />
                kapil.profile.ts
              </span>
              <div className="w-10" />
            </div>

            {/* Code Body */}
            <div className="p-5 font-mono text-xs sm:text-sm leading-7 space-y-1">
              <p>
                <span className="text-accent-2">const</span>{' '}
                <span className="text-accent">developer</span>{' '}
                <span className="text-text-muted">=</span>{' '}
                <span className="text-text-secondary">{'{'}</span>
              </p>
              <p className="pl-4">
                <span className="text-text-muted">name:</span>{' '}
                <span className="text-emerald-400">'{personalInfo.name}'</span>,
              </p>
              <p className="pl-4">
                <span className="text-text-muted">role:</span>{' '}
                <span className="text-emerald-400">'{personalInfo.title}'</span>,
              </p>
              <p className="pl-4">
                <span className="text-text-muted">education:</span>{' '}
                <span className="text-emerald-400">'B.Tech CSE @ VIT Pune'</span>,
              </p>
              <p className="pl-4">
                <span className="text-text-muted">stack:</span>{' '}
                <span className="text-amber-300">['React', 'Next.js', 'Node', 'TS']</span>,
              </p>
              <p className="pl-4">
                <span className="text-text-muted">status:</span>{' '}
                <span className="text-sky-400">'Building &amp; Shipping 🚀'</span>,
              </p>
              <p>
                <span className="text-text-secondary">{'}'}</span>;
              </p>
            </div>

            {/* Footer */}
            <div className="px-5 py-3 bg-bg-secondary/60 border-t border-color-border flex items-center justify-between text-xs text-text-secondary">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15 }}
        viewport={{ once: true, margin: '-80px' }}
      >
        {stats.map((stat, index) => (
          <StatCard key={stat.label} {...stat} index={index} />
        ))}
      </motion.div>
    </section>
  );
}
