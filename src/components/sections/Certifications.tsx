import { Award, BadgeCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { certifications } from '@/data/portfolioData';

export function Certifications() {
  return (
    <section className="section section-max scroll-mt-navbar" id="certifications">
      <SectionHeading
        title="Certifications"
        subtitle="Verified credentials and cloud architecture training"
        icon={Award}
      />

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.title}
            className="card overflow-hidden group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <div
              className="absolute top-0 left-0 bottom-0 w-1 opacity-85"
              style={{ backgroundColor: cert.issuerColor }}
            />
            <div className="flex items-start gap-4 pl-2">
              <div
                className="p-2.5 rounded-xl border flex-shrink-0"
                style={{
                  backgroundColor: `${cert.issuerColor}18`,
                  borderColor: `${cert.issuerColor}40`,
                  color: cert.issuerColor,
                }}
              >
                <BadgeCheck className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <span
                  className="inline-block text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full mb-2 border"
                  style={{
                    backgroundColor: `${cert.issuerColor}15`,
                    borderColor: `${cert.issuerColor}35`,
                    color: cert.issuerColor,
                  }}
                >
                  {cert.issuer}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-text-primary leading-snug">
                  {cert.title}
                </h3>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
