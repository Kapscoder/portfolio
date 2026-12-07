import { useState, useEffect } from 'react';
import { Menu, X, User, Briefcase, Code2, Zap, GraduationCap, Mail, FileText } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';

const navLinks = [
  { label: 'About', href: '#about', id: 'about', icon: User },
  { label: 'Experience', href: '#experience', id: 'experience', icon: Briefcase },
  { label: 'Projects', href: '#projects', id: 'projects', icon: Code2 },
  { label: 'Skills', href: '#skills', id: 'skills', icon: Zap },
  { label: 'Education', href: '#education', id: 'education', icon: GraduationCap },
  { label: 'Contact', href: '#contact', id: 'contact', icon: Mail },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const sectionIds = ['hero', ...navLinks.map((l) => l.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-bg-primary/85 backdrop-blur-xl border-b border-color-border shadow-lg shadow-black/20'
          : 'bg-bg-primary/40 backdrop-blur-md border-b border-transparent'
      }`}
    >
      {/* Scroll progress indicator */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-accent-2 to-purple-400 origin-left"
        style={{ scaleX }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Kapil Wavale Home"
        >
          <motion.span
            whileHover={{ scale: 1.07, rotate: -4 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent/20 to-accent-2/20 border border-accent/40 flex items-center justify-center font-display font-extrabold text-sm text-accent group-hover:border-accent group-hover:shadow-[0_0_16px_rgba(56,189,248,0.28)] transition-colors"
          >
            KW
          </motion.span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1 bg-bg-card/60 border border-color-border rounded-full px-1.5 py-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.label}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                  isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="absolute inset-0 rounded-full bg-accent/15 border border-accent/30 -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="/resume/Kapil_Wavale_Resume.pdf"
            download
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold text-accent bg-accent/10 border border-accent/30 hover:bg-accent hover:text-slate-950 transition-all duration-200"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg bg-bg-card border border-color-border hover:border-accent/40 text-text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden bg-bg-secondary/95 backdrop-blur-xl border-b border-color-border overflow-hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-4 py-4 space-y-1.5">
              {navLinks.map((link, idx) => {
                const Icon = link.icon;
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.04 }}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors font-medium w-full ${
                      isActive
                        ? 'bg-accent/15 text-accent border border-accent/30'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-card'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </motion.a>
                );
              })}
              <a
                href="/resume/Kapil_Wavale_Resume.pdf"
                download
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 mt-3 px-4 py-2.5 rounded-xl font-semibold text-slate-950 bg-accent"
              >
                <FileText className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
