import { Code2, Database, Layers, Terminal, Cpu, Wrench } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SkillBadge } from '@/components/ui/SkillBadge';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { skillGroups } from '@/data/portfolioData';
import type { SkillCategory } from '@/types';

const categoryMeta: Record<SkillCategory, { icon: React.ElementType; color: string }> = {
  language: { icon: Terminal, color: '#F59E0B' },
  framework: { icon: Layers, color: '#10B981' },
  database: { icon: Database, color: '#6366F1' },
  tool: { icon: Wrench, color: '#EC4899' },
  concept: { icon: Cpu, color: '#14B8A6' },
};

export function Skills() {
  return (
    <section className="section section-max scroll-mt-navbar" id="skills">
      <SectionHeading
        title="Technical Skills"
        icon={Code2}
        subtitle="Languages, frameworks, databases, and engineering fundamentals"
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group, groupIndex) => {
          const meta = categoryMeta[group.category];
          const Icon = meta.icon;
          const isWide = groupIndex === 1; // Frameworks & Libraries has more items

          return (
            <SpotlightCard
              key={group.category}
              spotlightColor={`${meta.color}22`}
              className={`flex flex-col ${isWide ? 'lg:col-span-2' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: groupIndex * 0.06, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: '-60px' }}
            >
              <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-color-border">
                <div className="flex items-center gap-2.5">
                  <span
                    className="p-2 rounded-lg border"
                    style={{
                      backgroundColor: `${meta.color}15`,
                      borderColor: `${meta.color}35`,
                      color: meta.color,
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <h3 className="text-lg font-bold text-text-primary">{group.label}</h3>
                </div>
                <span className="text-xs font-mono text-text-muted bg-bg-primary/80 px-2.5 py-1 rounded-full border border-color-border">
                  {group.skills.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, skillIndex) => (
                  <SkillBadge
                    key={skill}
                    name={skill}
                    category={group.category}
                    index={skillIndex}
                  />
                ))}
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
