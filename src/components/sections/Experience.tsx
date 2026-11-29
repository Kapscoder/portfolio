import { Briefcase } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TimelineItem } from '@/components/ui/TimelineItem';
import { experiences } from '@/data/portfolioData';

export function Experience() {
  return (
    <section className="section section-max scroll-mt-navbar" id="experience">
      <SectionHeading
        title="Work Experience"
        subtitle="Building production systems, AI workflows, and real-time web applications"
        icon={Briefcase}
      />

      <div className="relative max-w-4xl mx-auto">
        {experiences.map((exp, index) => (
          <TimelineItem key={exp.id} {...exp} index={index} />
        ))}
      </div>
    </section>
  );
}
