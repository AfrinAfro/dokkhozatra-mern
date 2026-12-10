import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { UserCheck, Compass, HeartHandshake } from 'lucide-react';
import { EDITORIAL_EASE } from '../lib/motion.js';

const FUTURE_PILLARS = [
  {
    icon: UserCheck,
    title: 'Practical Skills',
    description:
      "Prepare yourself through hands-on training and practical learning tailored to today's demands.",
  },
  {
    icon: Compass,
    title: 'Gaining Experience',
    description:
      'Gain effective experience through real-world projects, workshops, and expert mentorship.',
  },
  {
    icon: HeartHandshake,
    title: 'Confident Future',
    description:
      'Step forward confidently toward the successful career of tomorrow by becoming certified and skill-verified.',
  },
];

function MiniDotGrid({ className = '' }) {
  return (
    <div
      className={`grid grid-cols-5 gap-3 ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: 20 }).map((_, idx) => (
        <span
          key={idx}
          className="w-1 h-1 rounded-full bg-[#F9B4C6]/20"
        />
      ))}
    </div>
  );
}

export default function FutureReadySection({ onOpenModal }) {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    mass: 0.5,
  });

  const yMoveDown = useTransform(smoothScroll, [0, 1], [-55, 55]);
  const yMoveUp = useTransform(smoothScroll, [0, 1], [55, -55]);
  const orbScale = useTransform(smoothScroll, [0, 0.5, 1], [0.9, 1.08, 0.92]);

  const { scrollYProgress: emergeProgress } = useScroll({
    target: sectionRef,
    offset: ['start 95%', 'center 45%'],
  });
  const smoothEmerge = useSpring(emergeProgress, {
    stiffness: 75,
    damping: 22,
    mass: 0.5,
  });
  const circleX = useTransform(smoothEmerge, [0, 1], [120, 0]);
  const circleY = useTransform(smoothEmerge, [0, 1], [48, 0]);
  const circleScale = useTransform(smoothEmerge, [0, 1], [0.92, 1]);

  return (
    <section
      ref={sectionRef}
      aria-label="Become Future Ready"
      className="relative z-20 py-16 sm:py-20 lg:py-24 overflow-hidden bg-gradient-to-br from-[#3B030F] via-[#4D0617] to-[#2B020A] text-[#FAF6F0]"
    >
      {/* Moody Velvet-Burgundy Editorial Backdrop + 4 Scroll-Reactive Floating Corner Orbs */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Subtle Vertical Architectural Hairlines */}
        <div className="absolute inset-0 max-w-[1060px] mx-auto grid grid-cols-4 border-x border-[#F9B4C6]/[0.06]">
          <div className="border-r border-[#F9B4C6]/[0.06]" />
          <div className="border-r border-[#F9B4C6]/[0.06]" />
          <div className="border-r border-[#F9B4C6]/[0.06]" />
        </div>

        {/* Two Delicate 5x4 Rose-Blush Dot-Matrix Accent Grids */}
        <MiniDotGrid className="hidden md:grid absolute top-14 left-8 lg:left-12" />
        <MiniDotGrid className="hidden md:grid absolute bottom-14 left-10 lg:left-14" />

        {/* 1. Top-Left Corner Orb (Drifts Downward on Scroll) */}
        <motion.div
          style={{ y: yMoveDown, scale: orbScale }}
          className="absolute -top-16 -left-16 flex items-center justify-center will-change-transform"
        >
          <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-[#F9B4C6]/20 flex items-center justify-center relative">
            <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(225,29,72,0.24)_0%,rgba(160,21,62,0.12)_52%,transparent_76%)]" />
            <span className="absolute bottom-8 right-6 w-3 h-3 rounded-full bg-[#F9B4C6]/65" />
          </div>
        </motion.div>

        {/* 2. Top-Right Corner Orb (Drifts Upward on Scroll) */}
        <motion.div
          style={{ y: yMoveUp }}
          className="absolute -top-12 -right-14 flex items-center justify-center will-change-transform"
        >
          <div className="w-52 h-52 sm:w-[17rem] sm:h-[17rem] rounded-full border border-dashed border-[#F9B4C6]/20 flex items-center justify-center">
            <div className="w-44 h-44 sm:w-60 sm:h-60 rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.22)_0%,rgba(160,21,62,0.08)_55%,transparent_78%)]" />
          </div>
        </motion.div>

        {/* 3. Bottom-Left Corner Orb (Drifts Upward on Scroll) */}
        <motion.div
          style={{ y: yMoveUp, scale: orbScale }}
          className="absolute -bottom-20 -left-14 flex items-center justify-center will-change-transform"
        >
          <div className="w-60 h-60 sm:w-72 sm:h-72 rounded-full border border-[#F9B4C6]/20 flex items-center justify-center relative">
            <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-[radial-gradient(circle_at_60%_40%,rgba(225,29,72,0.24)_0%,rgba(160,21,62,0.10)_54%,transparent_78%)]" />
            <span className="absolute top-9 right-7 w-2.5 h-2.5 rounded-full bg-[#E11D48]/80" />
          </div>
        </motion.div>

        {/* 4. Bottom-Right Corner Orb (Drifts Downward on Scroll) */}
        <motion.div
          style={{ y: yMoveDown, scale: orbScale }}
          className="absolute -bottom-16 -right-16 flex items-center justify-center will-change-transform"
        >
          <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-[#F9B4C6]/20 flex items-center justify-center relative">
            <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[radial-gradient(circle_at_40%_40%,rgba(225,29,72,0.22)_0%,rgba(160,21,62,0.10)_52%,transparent_76%)]" />
            <span className="absolute top-10 left-8 w-3 h-3 rounded-full bg-[#F9B4C6]/55" />
          </div>
        </motion.div>
      </div>

      {/* Top Split Stage — Giant Circle Bleeds Aggressively Off the Right Viewport Edge on Desktop */}
      <div className="relative z-10 w-full">
        {/* Desktop Right-Edge Cropped Giant Luminous Crimson-Garnet Circle */}
        <div className="hidden lg:block pointer-events-none absolute top-1/2 -translate-y-1/2 right-0 z-10">
          <motion.div
            style={{ x: circleX, y: circleY, scale: circleScale }}
            className="relative pointer-events-auto lg:-mr-44 xl:-mr-52 will-change-transform"
          >
            {/* Massive Luminous Crimson-Garnet Circular Stage */}
            <div className="relative lg:w-[640px] lg:h-[640px] xl:w-[700px] xl:h-[700px] rounded-full overflow-hidden bg-gradient-to-br from-[#851030] via-[#630921] to-[#3E0412] border-2 border-[#F9B4C6]/35 shadow-[-20px_20px_70px_rgba(12,0,4,0.65)] lg:pr-28 xl:pr-32 flex items-end justify-center">
              {/* Subtle Inner Luminous Rose Highlight */}
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_25%,rgba(249,180,198,0.24),transparent_60%)]"
                aria-hidden="true"
              />

              {/* Shahriar Ahmed Mridul Framed Cleanly in Visible Left-Center */}
              <img
                src="/images/team/mridul.png"
                alt="Shahriar Ahmed Mridul"
                loading="lazy"
                className="relative z-10 w-[90%] h-[95%] object-cover object-top select-none"
              />
            </div>
          </motion.div>
        </div>

        {/* Centered Editorial Left Content + Mobile Circle */}
        <div className="relative z-20 max-w-[1060px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center lg:min-h-[480px] xl:min-h-[520px]">
            {/* Left Column: High-Contrast Cream & Rose-Blush Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              className="lg:col-span-6 text-left"
            >
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F9B4C6]">
                <span
                  className="w-2 h-2 rounded-full bg-[#E11D48] shrink-0"
                  aria-hidden="true"
                />
                <span>DOKKHOZATRA • FUTURE READY</span>
              </div>

              <h2 className="font-['Cormorant_Garamond',serif] mt-3.5 text-5xl sm:text-6xl lg:text-[4.25rem] font-bold leading-[1.04] tracking-tight text-[#FAF6F0]">
                Become
                <br />
                <span className="italic font-semibold text-[#F9B4C6]">
                  Future Ready
                </span>
              </h2>

              <div className="mt-5 space-y-3 text-sm sm:text-base leading-[1.7] text-[#FAF6F0]/80 max-w-lg">
                <p>
                  In today&apos;s Bangladesh, practical skills are most important for building a
                  successful career for the future.
                </p>
                <p>
                  Learn with Dokkhozatra, gain practical experience, and build your future with
                  confidence.
                </p>
              </div>

              {/* High-Contrast CTA Button Row */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                {onOpenModal ? (
                  <button
                    type="button"
                    onClick={() => onOpenModal('join')}
                    className="px-6 py-3 rounded-full bg-[#FAF6F0] text-[#450512] text-sm font-semibold hover:bg-[#F9B4C6] transition-all shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)]"
                  >
                    Start Your Journey
                  </button>
                ) : (
                  <a
                    href="#programs"
                    className="px-6 py-3 rounded-full bg-[#FAF6F0] text-[#450512] text-sm font-semibold hover:bg-[#F9B4C6] transition-all shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)]"
                  >
                    Start Your Journey
                  </a>
                )}

                <a
                  href="#programs"
                  className="px-6 py-3 rounded-full bg-white/[0.08] border border-[#FAF6F0]/30 text-[#FAF6F0] text-sm font-medium hover:bg-white/[0.16] transition-all"
                >
                  Explore Programs
                </a>
              </div>
            </motion.div>

            {/* Mobile & Tablet Circle (< lg) */}
            <div className="lg:hidden relative flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                className="relative shrink-0"
              >
                <div className="relative w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full overflow-hidden bg-gradient-to-br from-[#851030] via-[#630921] to-[#3E0412] border-2 border-[#F9B4C6]/35 shadow-[-20px_20px_70px_rgba(12,0,4,0.65)] flex items-end justify-center">
                  <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_25%,rgba(249,180,198,0.24),transparent_60%)]"
                    aria-hidden="true"
                  />
                  <img
                    src="/images/team/mridul.png"
                    alt="Shahriar Ahmed Mridul"
                    loading="lazy"
                    className="relative z-10 w-[90%] h-[95%] object-cover object-top select-none"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Feature Row (Clearly Above & Separated From Cropped Circle) */}
      <div className="relative z-20 max-w-[1060px] mx-auto px-5 sm:px-8 mt-14 lg:mt-20 pt-8 sm:pt-10 border-t border-[#FAF6F0]/15">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-10">
          {FUTURE_PILLARS.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.14,
                  ease: EDITORIAL_EASE,
                }}
                className="text-left"
              >
                <IconComponent
                  className="w-6 h-6 text-[#F9B4C6] stroke-[1.5] mb-3"
                  aria-hidden="true"
                />
                <h3 className="font-['Cormorant_Garamond',serif] text-xl sm:text-2xl font-bold text-[#FAF6F0]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#FAF6F0]/75 mt-1.5">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
