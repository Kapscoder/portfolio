import { GraduationCap, Calendar, MapPin, HeartHandshake, Sparkles } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { education, extracurriculars } from '@/data/portfolioData';

export function Education() {
  return (
    <section className="section section-max scroll-mt-navbar" id="education">
      <SectionHeading
        title="Education"
        subtitle="Academic foundation and campus leadership"
        icon={GraduationCap}
      />

      {/* Main Education */}
      <SpotlightCard
        className="max-w-3xl mx-auto mb-14"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, margin: '-80px' }}
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-accent/10 border border-accent/25 text-accent flex-shrink-0">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-text-primary">
                {education.degree} in {education.branch}
              </h3>
              <p className="text-accent font-semibold text-base sm:text-lg mt-1">
                {education.institution}
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-3 text-xs sm:text-sm text-text-secondary">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-accent/80" />
                  {education.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-accent/80" />
                  {education.location}
                </span>
              </div>
            </div>
          </div>

          <div className="sm:text-right bg-bg-primary/70 border border-color-border rounded-xl px-4 py-3 flex sm:flex-col items-center sm:items-end justify-between gap-2 flex-shrink-0">
            <span className="text-xs font-mono uppercase tracking-wider text-text-muted">CGPA</span>
            <div className="flex items-baseline gap-1">
              <span className="font-display text-3xl font-extrabold text-gradient">
                {education.cgpa}
              </span>
              <span className="text-xs text-text-muted font-mono">/ 10</span>
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* Extracurriculars */}
      <div className="max-w-3xl mx-auto">
        <h3 className="text-xl font-bold text-center mb-6 text-text-primary flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-accent" />
          Extracurricular Activities
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {extracurriculars.map((activity, index) => (
            <SpotlightCard
              key={activity.title}
              spotlightColor="rgba(129, 140, 248, 0.16)"
              className="flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: '-80px' }}
            >
              <div>
                <div className="flex items-start gap-3 mb-2">
                  <span className="p-2 rounded-lg bg-accent-2/10 border border-accent-2/25 text-accent-2 flex-shrink-0">
                    <HeartHandshake className="w-4 h-4" />
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-text-primary leading-snug">
                    {activity.title}
                  </h4>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed mt-2">
                  {activity.description}
                </p>
              </div>
              {activity.hours && (
                <div className="mt-4 pt-3 border-t border-color-border">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent text-xs font-mono font-semibold">
                    {activity.hours} service hours
                  </span>
                </div>
              )}
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
