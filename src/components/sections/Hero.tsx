import { ArrowRight, ChevronDown, Download, Mail, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { personalInfo } from '@/data/portfolioData';
import { useTypewriter } from '@/hooks/useTypewriter';

export function Hero() {
  const fullName = personalInfo.name;
  const displayedName = useTypewriter(fullName, 75);
  const isTypingDone = displayedName.length === fullName.length;
  const [firstName, lastName] = displayedName.split(' ');

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    projectsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden py-16 sm:py-20"
      id="hero"
    >
      {/* Ambient Background */}
      <div
        className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none"
        style={{
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 35%, rgba(56, 189, 248, 0.14), transparent 70%)',
        }}
      />
      <motion.div
        animate={{
          x: [0, 24, -12, 0],
          y: [0, -18, 12, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-16 right-[12%] w-80 h-80 bg-accent/12 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          x: [0, -22, 14, 0],
          y: [0, 20, -14, 0],
          scale: [1, 0.94, 1.08, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-12 left-[10%] w-80 h-80 bg-accent-2/12 rounded-full blur-3xl pointer-events-none"
      />

      <motion.div
        className="relative section-max px-4 sm:px-6 text-center z-10 w-full"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Status Pill */}
        <motion.div variants={itemVariants} className="mb-7 flex justify-center">
          <span className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-bg-card/80 backdrop-blur-md border border-accent/25 rounded-full text-xs sm:text-sm font-medium text-text-secondary shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Open to Full-Stack &amp; SDE Roles</span>
            <span className="hidden sm:inline text-text-muted">•</span>
            <span className="hidden sm:inline text-accent font-mono text-xs">{personalInfo.location}</span>
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight mb-5 min-h-[1.15em] leading-[1.08]"
        >
          <span className="text-text-primary">{firstName || '\u00A0'}</span>{' '}
          <span className="text-gradient">{lastName || ''}</span>
          <span
            className={`inline-block w-[3px] h-[0.85em] bg-accent ml-1.5 align-middle rounded-full ${
              isTypingDone ? 'animate-pulse opacity-60' : 'animate-pulse'
            }`}
            aria-hidden="true"
          />
        </motion.h1>

        {/* Title & Tagline */}
        <motion.div variants={itemVariants} className="mb-9 max-w-2xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl text-text-primary/90 font-semibold flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 text-accent hidden sm:inline" />
            {personalInfo.title}
          </h2>
          <p className="text-base sm:text-lg text-text-secondary mt-3 leading-relaxed">
            {personalInfo.tagline}
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-3.5 justify-center items-center mb-10"
        >
          <motion.button
            onClick={scrollToProjects}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary group w-full sm:w-auto"
          >
            View Projects
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.button>
          <motion.a
            href="/resume/Kapil_Wavale_Resume.pdf"
            download
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-secondary w-full sm:w-auto"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </motion.a>
          <motion.button
            onClick={scrollToContact}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-ghost text-text-secondary hover:text-accent font-medium"
          >
            <Mail className="w-4 h-4" />
            Contact Me
          </motion.button>
        </motion.div>

        {/* Social Links */}
        <motion.div variants={itemVariants} className="flex gap-3 justify-center">
          <motion.a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            whileHover={{ y: -4, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="p-3 bg-bg-card/80 backdrop-blur-sm border border-color-border rounded-xl text-text-secondary hover:border-accent/50 hover:text-accent hover:bg-accent/5 hover:shadow-[0_8px_20px_rgba(56,189,248,0.16)] transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </motion.a>
          <motion.a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            whileHover={{ y: -4, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="p-3 bg-bg-card/80 backdrop-blur-sm border border-color-border rounded-xl text-text-secondary hover:border-accent/50 hover:text-accent hover:bg-accent/5 hover:shadow-[0_8px_20px_rgba(56,189,248,0.16)] transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.836 0-9.756h3.554v1.381c.43-.664 1.199-1.608 2.925-1.608 2.137 0 3.74 1.397 3.74 4.393v5.59zM5.337 5.432c-1.144 0-1.915-.759-1.915-1.71 0-.955.771-1.71 1.964-1.71 1.191 0 1.915.755 1.937 1.71 0 .951-.746 1.71-1.986 1.71zm1.581 14.02H3.754V9.696h3.164v9.756zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </motion.a>
          <motion.a
            href={`mailto:${personalInfo.email}`}
            aria-label="Send Email"
            whileHover={{ y: -4, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="p-3 bg-bg-card/80 backdrop-blur-sm border border-color-border rounded-xl text-text-secondary hover:border-accent/50 hover:text-accent hover:bg-accent/5 hover:shadow-[0_8px_20px_rgba(56,189,248,0.16)] transition-colors duration-200"
          >
            <Mail className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator anchored to section bottom */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 p-2 rounded-full text-text-muted hover:text-accent transition-colors z-10"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.a>
    </section>
  );
}
