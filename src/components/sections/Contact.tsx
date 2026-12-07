import { useState } from 'react';
import { Mail, Phone, Linkedin, Github, Copy, Check, ArrowUpRight, MessageSquare } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { personalInfo } from '@/data/portfolioData';

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: '#38BDF8',
    copyable: true,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/-/g, '')}`,
    color: '#818CF8',
    copyable: true,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/kapil-wavale',
    href: personalInfo.linkedin,
    color: '#0A66C2',
    copyable: false,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/Kapscoder',
    href: personalInfo.github,
    color: '#94A3B8',
    copyable: false,
  },
];

export function Contact() {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const handleCopy = (e: React.MouseEvent, label: string, value: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(value);
    setCopiedLabel(label);
    setTimeout(() => setCopiedLabel(null), 2000);
  };

  return (
    <section className="section section-max scroll-mt-navbar" id="contact">
      <SectionHeading
        title="Get In Touch"
        subtitle="Let's collaborate and build something impactful together"
        icon={MessageSquare}
      />

      <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
        {contactLinks.map((link, index) => {
          const Icon = link.icon;
          const isExternal = !link.copyable;
          const isCopied = copiedLabel === link.label;

          return (
            <motion.a
              key={link.label}
              href={link.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="card group flex items-center justify-between gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true, margin: '-80px' }}
            >
              <div className="flex items-center gap-4 min-w-0">
                <div
                  className="p-3 rounded-xl border flex-shrink-0 transition-transform duration-200 group-hover:scale-105"
                  style={{
                    backgroundColor: `${link.color}15`,
                    borderColor: `${link.color}30`,
                    color: link.color,
                  }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-semibold text-text-primary text-sm">{link.label}</h4>
                  <p className="text-text-secondary text-sm truncate group-hover:text-accent transition-colors">
                    {link.value}
                  </p>
                </div>
              </div>

              {link.copyable ? (
                <button
                  type="button"
                  onClick={(e) => handleCopy(e, link.label, link.value)}
                  aria-label={`Copy ${link.label}`}
                  className="p-2 rounded-lg bg-bg-primary/80 border border-color-border text-text-muted hover:text-accent hover:border-accent/40 transition-colors flex-shrink-0 active:scale-90"
                  title={`Copy ${link.label}`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {isCopied ? (
                      <motion.span
                        key="check"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                        className="block"
                      >
                        <Check className="w-4 h-4 text-emerald-400" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="block"
                      >
                        <Copy className="w-4 h-4" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              ) : (
                <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
              )}
            </motion.a>
          );
        })}
      </div>

      {/* Status badge */}
      <motion.div
        className="text-center mt-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        viewport={{ once: true, margin: '-60px' }}
      >
        <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-bg-card border border-emerald-500/30 rounded-full">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-emerald-400 text-sm font-semibold">
            Open to new opportunities
          </span>
        </div>
      </motion.div>
    </section>
  );
}
