import { useState, useRef, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  GraduationCap,
  BookOpen,
  Laptop,
  Sparkles,
  Briefcase,
  Lightbulb,
  Users,
  Building2,
  HeartHandshake,
  Mic,
} from 'lucide-react';
import { EDITORIAL_EASE } from '../lib/motion.js';

// TODO: Swap placeholder Unsplash URLs with real Dokkhozatra photos in /images/events/
const PROGRAMS = [
  {
    title: 'Practical Learning',
    subtitle: 'Learn more about this program',
    icon: BookOpen,
    // Replace with: '/images/events/practical-learning.jpg'
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=640&q=80',
  },
  {
    title: 'TechBridge IT',
    subtitle: 'Learn more about this program',
    icon: Laptop,
    // Replace with: '/images/events/techbridge-workshop.jpg'
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=640&q=80',
  },
  {
    title: 'Skill Development',
    subtitle: 'Learn more about this program',
    icon: Sparkles,
    // Replace with: '/images/events/skill-development.jpg'
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=640&q=80',
  },
  {
    title: 'Employment Prep',
    subtitle: 'Learn more about this program',
    icon: Briefcase,
    // Replace with: '/images/events/employment-prep.jpg'
    image:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=640&q=80',
  },
  {
    title: 'Entrepreneurship',
    subtitle: 'Learn more about this program',
    icon: Lightbulb,
    // Replace with: '/images/events/entrepreneurship.jpg'
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=640&q=80',
  },
  {
    title: 'Teacher Development',
    subtitle: 'Learn more about this program',
    icon: Users,
    // Replace with: '/images/events/teacher-development.jpg'
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=640&q=80',
  },
  {
    title: 'Industry Connect',
    subtitle: 'Learn more about this program',
    icon: Building2,
    // Replace with: '/images/events/industry-connect.jpg'
    image:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=640&q=80',
  },
  {
    title: 'Social Impact',
    subtitle: 'Learn more about this program',
    icon: HeartHandshake,
    // Replace with: '/images/events/social-impact.jpg'
    image:
      'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=640&q=80',
  },
  {
    title: 'Workshops & Events',
    subtitle: 'Learn more about this program',
    icon: Mic,
    // Replace with: '/images/events/workshops-events.jpg'
    image:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=640&q=80',
  },
];

const LEFT_LINKS = [
  { label: 'Vision', href: '#vision' },
  { label: 'Impact', href: '#impact' },
  { label: 'Moments', href: '#moments' },
];

export default function Navbar({ onOpenModal }) {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const [isVanished, setIsVanished] = useState(false);

  const closeTimeoutRef = useRef(null);
  const wrapperRef = useRef(null);

  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 110, damping: 24, mass: 0.35 });
  const navOpacity = useTransform(smoothY, [0, 40, 260], [1, 0.94, 0]);
  const navY = useTransform(smoothY, [0, 260], [0, -26]);
  const navScale = useTransform(smoothY, [0, 260], [1, 0.985]);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const vanished = latest > 220;
    setIsVanished((prev) => (prev === vanished ? prev : vanished));
    if (vanished) {
      setMegaMenuOpen(false);
      setMobileMenuOpen(false);
    }
  });

  const openMegaMenu = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setMegaMenuOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 140);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMegaMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setMegaMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const handleProgramCardClick = () => {
    setMegaMenuOpen(false);
    onOpenModal?.('join');
  };

  return (
    <div ref={wrapperRef}>
      {/* Floating Navbar Bar — Smoothly Vanishes on Scroll */}
      <motion.header
        style={{ opacity: navOpacity, y: navY, scale: navScale }}
        className={`fixed top-0 inset-x-0 z-50 pt-3 px-4 md:px-8 will-change-transform ${
          isVanished ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        <div className="max-w-7xl mx-auto bg-[#590C1C]/95 backdrop-blur-md border border-[#FAF6F0]/10 rounded-xl px-6 h-16 flex items-center justify-between relative z-50">
          {/* Left: Official Dokkhozatra Star Emblem + Bangla Wordmark */}
          <a
            href="#top"
            onClick={() => setMegaMenuOpen(false)}
            className="flex items-center gap-3 group shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C80A28] rounded-lg"
          >
            <div className="w-10 h-10 rounded-full bg-[#FAF6F0] p-1.5 flex items-center justify-center shrink-0 shadow-sm">
              <img
                src="/images/dokkhozatra-star.png"
                alt="Dokkhozatra Emblem"
                className="w-full h-full object-contain select-none"
              />
            </div>
            <div className="h-6 w-[1px] bg-[#FAF6F0]/20 hidden sm:block" aria-hidden="true" />
            <img
              src="/images/dokkhozatra-navbar-light.png"
              alt="দক্ষযাত্রা"
              className="h-8 sm:h-10 md:h-11 w-auto object-contain select-none -translate-y-1 sm:-translate-y-[5px] transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </a>

          {/* Center Links (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#FAF6F0]/90"
          >
            {LEFT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMegaMenuOpen(false)}
                className="hover:text-[#FAF6F0] transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div
              onMouseEnter={openMegaMenu}
              onMouseLeave={scheduleCloseMegaMenu}
              className="relative"
            >
              <button
                type="button"
                aria-expanded={megaMenuOpen}
                aria-haspopup="true"
                onClick={() => setMegaMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 py-2 hover:text-[#FAF6F0] transition-colors focus:outline-none focus-visible:text-[#FAF6F0]"
              >
                <span>Programs</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#D4BFC5] transition-transform duration-300 ${
                    megaMenuOpen ? 'rotate-180 text-[#FAF6F0]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <a
              href="#faq"
              onClick={() => setMegaMenuOpen(false)}
              className="hover:text-[#FAF6F0] transition-colors"
            >
              FAQ
            </a>
          </nav>

          {/* Right: Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                onOpenModal?.('join');
              }}
              className="bg-[#C80A28] hover:bg-[#A0153E] text-[#FAF6F0] rounded-md px-5 py-2.5 text-sm font-medium transition-colors"
            >
              Join Free
            </button>
          </div>

          {/* Mobile / Tablet Hamburger Toggle (< lg) */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#FAF6F0]/15 p-2 text-[#FAF6F0] hover:bg-[#450512] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile / Tablet Slide-Down Dark Burgundy Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="lg:hidden max-w-7xl mx-auto mt-2 overflow-hidden rounded-xl bg-[#450512] border border-[#FAF6F0]/12 shadow-2xl"
            >
              <div className="px-6 py-6 space-y-5 max-h-[80vh] overflow-y-auto">
                {/* Mobile Links */}
                <div className="flex flex-col space-y-3">
                  {LEFT_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1 text-base font-medium text-[#FAF6F0]/90 hover:text-[#FAF6F0] transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                {/* Expandable Programs List */}
                <div className="border-y border-[#FAF6F0]/10 py-4">
                  <button
                    type="button"
                    onClick={() => setMobileProgramsOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between py-1 text-base font-medium text-[#FAF6F0]"
                  >
                    <span>Programs</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#D4BFC5] transition-transform duration-300 ${
                        mobileProgramsOpen ? 'rotate-180 text-[#C80A28]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {mobileProgramsOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {PROGRAMS.map((item) => {
                            const IconComponent = item.icon;
                            return (
                              <button
                                key={item.title}
                                type="button"
                                onClick={() => {
                                  setMobileMenuOpen(false);
                                  onOpenModal?.('join');
                                }}
                                className="flex items-center gap-3 rounded-xl border border-[#FAF6F0]/10 bg-[#590C1C] px-4 py-3 text-left transition-colors hover:border-[#C80A28]/60"
                              >
                                <IconComponent
                                  className="h-4 w-4 text-[#FDA4AF] shrink-0"
                                  aria-hidden="true"
                                />
                                <span className="font-serif text-base text-[#FAF6F0]">
                                  {item.title}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <a
                    href="#faq"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1 text-base font-medium text-[#FAF6F0]/90 hover:text-[#FAF6F0] transition-colors"
                  >
                    FAQ
                  </a>
                </div>

                {/* Mobile CTA */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenModal?.('join');
                    }}
                    className="block w-full text-center bg-[#C80A28] hover:bg-[#A0153E] text-[#FAF6F0] rounded-md px-5 py-3 text-sm font-medium transition-colors"
                  >
                    Join Free
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Full-Width Slide-Down Mega Menu + Backdrop Scrim (Desktop) */}
      <AnimatePresence>
        {megaMenuOpen && (
          <>
            {/* Dark Backdrop Scrim */}
            <motion.div
              key="mega-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              onClick={() => setMegaMenuOpen(false)}
              className="hidden lg:block fixed inset-0 bg-black/40 z-30"
              aria-hidden="true"
            />

            {/* Full-Width Slide-Down Panel */}
            <motion.div
              key="mega-menu-panel"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
              onMouseEnter={openMegaMenu}
              onMouseLeave={scheduleCloseMegaMenu}
              className="hidden lg:block fixed top-0 left-0 right-0 pt-24 pb-10 bg-[#450512] border-b border-[#FAF6F0]/12 shadow-2xl z-40"
            >
              <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-12 gap-8 items-stretch">
                {/* Left Editorial Sidebar */}
                <div className="col-span-12 lg:col-span-3 flex flex-col justify-center pr-4">
                  <GraduationCap
                    className="w-8 h-8 text-[#FAF6F0] stroke-[1.5]"
                    aria-hidden="true"
                  />

                  <h3 className="font-serif text-3xl text-[#FAF6F0] mt-5 leading-tight">
                    Explore programs
                  </h3>

                  <p className="text-sm text-[#D4BFC5] leading-relaxed mt-3">
                    Practical pathways connecting classroom education, real-world skills, and career
                    readiness across Bangladesh.
                  </p>

                  <a
                    href="#programs"
                    onClick={() => setMegaMenuOpen(false)}
                    className="mt-7 inline-block text-sm font-medium text-[#FAF6F0] underline decoration-[#FAF6F0]/40 underline-offset-4 hover:decoration-[#C80A28] transition-colors w-fit"
                  >
                    View All Programs
                  </a>
                </div>

                {/* Right 3x3 Interactive Photo-Reveal Grid */}
                <div className="col-span-12 lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {PROGRAMS.map((item) => {
                    const IconComponent = item.icon;

                    return (
                      <button
                        key={item.title}
                        type="button"
                        onClick={handleProgramCardClick}
                        className="group relative h-32 rounded-xl overflow-hidden bg-[#FAF6F0] p-5 flex flex-col justify-between cursor-pointer border border-[#450512]/5 transition-all duration-300 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C80A28]"
                      >
                        {/* Default State Decorative Oversized Warm-Beige Circle */}
                        <span
                          className="absolute -right-6 -bottom-8 w-36 h-36 rounded-full bg-[#EFE7DC]/80 transition-opacity duration-300 group-hover:opacity-0 pointer-events-none"
                          aria-hidden="true"
                        />

                        {/* Hover Background Image Layer */}
                        <img
                          src={item.image}
                          alt=""
                          loading="lazy"
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out pointer-events-none"
                        />

                        {/* Hover Dark Editorial Gradient Overlay */}
                        <span
                          className="absolute inset-0 bg-gradient-to-t from-[#450512]/90 via-[#450512]/55 to-[#450512]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                          aria-hidden="true"
                        />

                        {/* Foreground Content */}
                        <div className="relative z-10 flex flex-col justify-between h-full">
                          <IconComponent
                            className="w-5 h-5 text-[#450512] group-hover:text-[#FAF6F0] transition-colors duration-300"
                            aria-hidden="true"
                          />

                          <div>
                            <p className="font-serif text-xl leading-tight text-[#450512] group-hover:text-[#FAF6F0] transition-colors duration-300">
                              {item.title}
                            </p>
                            <p className="text-xs text-[#63424C] group-hover:text-[#FAF6F0]/85 transition-colors duration-300 mt-1">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
