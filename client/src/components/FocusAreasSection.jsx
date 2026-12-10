import { useState, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EDITORIAL_EASE } from '../lib/motion.js';

const FOCUS_AREAS = [
  {
    index: '01',
    title: 'Workshops & Practical Training',
    description:
      'Hands-on sessions turning academic theory into workplace capability.',
    gradient: 'from-[#A0153E] via-[#7D0C2A] to-[#4F0618]',
  },
  {
    index: '02',
    title: 'Digital Literacy & TechBridge',
    description:
      'Equipping youth with essential IT skills and responsible tech awareness.',
    gradient: 'from-[#8F1034] via-[#6F0B25] to-[#480515]',
  },
  {
    index: '03',
    title: 'Youth & Women Skill Tracks',
    description:
      'Inclusive, practical learning pathways designed for equal opportunity.',
    gradient: 'from-[#B01742] via-[#840E2D] to-[#52071A]',
  },
  {
    index: '04',
    title: 'Entrepreneurship & Innovation',
    description:
      'Nurturing creative problem-solving, startup mindsets, and self-reliance.',
    gradient: 'from-[#820D2D] via-[#680922] to-[#460515]',
  },
  {
    index: '05',
    title: 'Teacher Development',
    description:
      'Empowering educators with modern, interactive, and practical pedagogy.',
    gradient: 'from-[#9E143C] via-[#7A0C29] to-[#4D0617]',
  },
  {
    index: '06',
    title: 'Industry & Corporate Connect',
    description:
      'Bridging students with corporate leaders, mentors, and real career paths.',
    gradient: 'from-[#AA1640] via-[#7E0D2B] to-[#4F0618]',
  },
  {
    index: '07',
    title: 'Social & Institutional Impact',
    description:
      'Collaborating with universities and communities to uplift underserved youth.',
    gradient: 'from-[#941237] via-[#730B26] to-[#4A0616]',
  },
];

function renderSpotlightTitle(title) {
  const words = title.split(' ');
  const lastIdx = words.length - 1;
  return words.map((word, idx) => {
    const isAccent = word === '&' || idx === lastIdx;
    return (
      <span key={`${word}-${idx}`}>
        {idx > 0 ? ' ' : ''}
        {isAccent ? (
          <span className="italic font-normal text-[#F9B4C6]">{word}</span>
        ) : (
          word
        )}
      </span>
    );
  });
}

function CardDecorativeLayers({ indexLabel }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
      aria-hidden="true"
    >
      {/* Top Inner Highlight Hairline */}
      <div className="absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#F9B4C6]/50 to-transparent" />

      {/* Top-Right Luminous Rose-Crimson Radial Glow */}
      <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(244,143,177,0.28)_0%,rgba(225,29,72,0.08)_50%,transparent_75%)]" />

      {/* Subtle Bottom-Right Architectural Concentric Quarter-Circle Arcs & 4-Point Star */}
      <svg
        viewBox="0 0 220 220"
        fill="none"
        className="absolute -bottom-6 -right-6 w-52 h-52"
      >
        <circle
          cx="220"
          cy="220"
          r="155"
          stroke="#FAF6F0"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <circle
          cx="220"
          cy="220"
          r="105"
          stroke="#FAF6F0"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <path
          d="M112 108 L115 116 L123 119 L115 122 L112 130 L109 122 L101 119 L109 116 Z"
          fill="#F9B4C6"
          fillOpacity="0.45"
        />
      </svg>

      {/* Oversized Subtle Editorial Serif Watermark */}
      <span className="absolute -bottom-5 right-6 font-['Cormorant_Garamond',serif] text-[7.5rem] leading-none text-[#FAF6F0]/[0.07] select-none">
        {indexLabel}
      </span>
    </div>
  );
}

function StackedProgramCard({
  program,
  index,
  total,
  activeFloat,
  isActive,
  onSelect,
}) {
  const y = useTransform(activeFloat, (v) => {
    const diff = index - v;
    if (diff >= 0) {
      return -Math.min(diff, 4) * 32;
    }
    return -diff * 105;
  });

  const scale = useTransform(activeFloat, (v) => {
    const diff = index - v;
    if (diff >= 0) {
      return Math.max(0.82, 1 - diff * 0.052);
    }
    return 1 + diff * 0.04;
  });

  const opacity = useTransform(activeFloat, (v) => {
    const diff = index - v;
    if (diff >= 0) {
      return diff > 4.2 ? 0 : Math.max(0.22, 1 - diff * 0.18);
    }
    return Math.max(0, 1 + diff * 2.3);
  });

  const rotateX = useTransform(activeFloat, (v) => {
    const diff = index - v;
    return diff >= 0 ? -Math.min(diff, 4) * 2.2 : 5;
  });

  // Continuous depth shading: smoothly illuminates from deep shaded wine to luminous crimson as card moves forward
  const dimOpacity = useTransform(activeFloat, (v) => {
    const d = index - v;
    return d <= 0 ? 0 : Math.min(0.62, d * 0.24);
  });

  // Continuous body copy fade: prevents ghost overlap with peeking titles
  const bodyOpacity = useTransform(activeFloat, (v) => {
    const d = Math.abs(index - v);
    return Math.max(0, 1 - d * 2.4);
  });

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label={`${program.index} ${program.title}`}
      onClick={() => onSelect(index, isActive)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(index, isActive);
        }
      }}
      style={{
        y,
        scale,
        opacity,
        rotateX,
        zIndex: total - index,
      }}
      className={`absolute inset-x-0 bottom-4 h-[275px] xl:h-[295px] rounded-3xl p-7 xl:p-8 overflow-hidden cursor-pointer select-none origin-bottom will-change-transform bg-gradient-to-br ${program.gradient} border border-[#F9B4C6]/30 shadow-[0_28px_65px_-15px_rgba(0,0,0,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]`}
    >
      {/* Decorative Crimson Interior Layers */}
      <CardDecorativeLayers indexLabel={program.index} />

      {/* Continuous Depth Shading Overlay (Smoothly Clears as Card Reaches Front) */}
      <motion.div
        style={{ opacity: dimOpacity }}
        className="pointer-events-none absolute inset-0 rounded-3xl bg-[#2E030C] z-[5]"
        aria-hidden="true"
      />

      {/* Crisp Foreground Typography */}
      <div className="relative z-10 flex flex-col justify-between h-full">
        {/* Top Header Row — Always Visible Even While Peeking */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-2 h-2 rounded-full bg-[#F9B4C6] shadow-[0_0_8px_rgba(249,180,198,0.8)] shrink-0"
              aria-hidden="true"
            />
            <h3 className="font-['Cormorant_Garamond',serif] text-2xl xl:text-[1.9rem] font-semibold tracking-tight leading-[1.15] text-[#FAF6F0] truncate">
              {program.title}
            </h3>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 font-['Cormorant_Garamond',serif] italic text-sm font-semibold bg-[#FAF6F0]/[0.12] border border-[#FAF6F0]/25 text-[#FAF6F0] backdrop-blur-sm shrink-0">
            <span>{program.index}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>

        {/* Middle / Bottom Content (Continuous Fade via bodyOpacity) */}
        <motion.div style={{ opacity: bodyOpacity }}>
          <div className="w-12 h-[1.5px] bg-[#F9B4C6]/60 mb-4" aria-hidden="true" />

          <p className="font-['Cormorant_Garamond',serif] italic text-xl xl:text-[1.45rem] font-normal leading-[1.42] tracking-[0.01em] text-[#FAF6F0]/95 max-w-md">
            {program.description}
          </p>

          <div className="mt-5 font-['Cormorant_Garamond',serif] italic text-sm xl:text-base tracking-[0.14em] text-[#F9B4C6]/90">
            Dokkhozatra Track — {program.index}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function FocusAreasSection({ onOpenModal }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    mass: 0.65,
  });

  // Natural start/end dwell padding so Card 01 & Card 07 settle comfortably
  const activeFloat = useTransform(
    smoothProgress,
    [0.05, 0.92],
    [0, FOCUS_AREAS.length - 1],
    { clamp: true }
  );

  useMotionValueEvent(activeFloat, 'change', (v) => {
    const rounded = Math.min(
      FOCUS_AREAS.length - 1,
      Math.max(0, Math.round(v))
    );
    setActiveIndex((prev) => (prev === rounded ? prev : rounded));
  });

  const scrollToCard = useCallback((targetIdx) => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;
    const sectionTop = sectionEl.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = sectionEl.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) {
      setActiveIndex(targetIdx);
      return;
    }
    const progressTarget =
      0.05 + (targetIdx / (FOCUS_AREAS.length - 1)) * (0.92 - 0.05);
    window.scrollTo({
      top: sectionTop + progressTarget * scrollableDistance,
      behavior: 'smooth',
    });
  }, []);

  const handleCardSelect = useCallback(
    (index, isActive) => {
      if (isActive) {
        onOpenModal?.('join');
      } else {
        scrollToCard(index);
      }
    },
    [onOpenModal, scrollToCard]
  );

  const activeProgram = FOCUS_AREAS[activeIndex];

  return (
    <section
      id="focus-areas"
      ref={sectionRef}
      className="relative z-20 lg:-mt-[100vh] overflow-x-clip bg-[#450512] editorial-grid-dark rounded-t-[2.25rem] sm:rounded-t-[3rem] lg:rounded-t-[3.5rem] border-t border-[#F9B4C6]/30 shadow-[0_-32px_90px_rgba(25,2,10,0.55)] text-[#FAF6F0] lg:h-[580vh]"
    >
      {/* Delicate Top-Edge Highlight Shimmer Along Curved Rim */}
      <div
        className="pointer-events-none absolute top-0 inset-x-10 sm:inset-x-24 h-[1.5px] bg-gradient-to-r from-transparent via-[#F9B4C6]/55 to-transparent z-30"
        aria-hidden="true"
      />
      {/* Single Sticky 100vh Viewport Frame */}
      <div className="relative z-10 lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden flex items-center py-8 lg:py-10">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          {/* Top Section Bar */}
          <div className="flex items-center justify-between pb-3 mb-4 lg:mb-6 border-b border-[#FAF6F0]/15">
            <div className="flex items-center gap-3">
              <span
                className="w-2.5 h-2.5 rounded-full bg-[#E11D48] shadow-[0_0_10px_rgba(225,29,72,0.8)] shrink-0"
                aria-hidden="true"
              />
              <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold tracking-tight leading-none text-[#FAF6F0]">
                Core Focus{' '}
                <span className="italic font-normal text-[#F9B4C6]">Areas</span>
              </h2>
            </div>

            <div className="flex items-end gap-3 shrink-0 pb-0.5">
              <img
                src="/images/dokkhozatra-navbar-light.png"
                alt="দক্ষযাত্রা"
                className="h-8 sm:h-9 lg:h-10 w-auto object-contain select-none"
              />
              <span
                className="h-5 w-[1px] bg-[#FAF6F0]/25 mb-[1px]"
                aria-hidden="true"
              />
              <span className="font-bangla text-sm sm:text-base font-medium tracking-wide text-[#FAF6F0]/80 leading-none translate-y-[2px]">
                কার্যক্রম
              </span>
            </div>
          </div>

          {/* 12-Column Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Larger Luxury Editorial Spotlight & Collaboration CTA */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="min-h-[165px] sm:min-h-[185px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProgram.index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  >
                    <span className="font-['Cormorant_Garamond',serif] italic text-5xl sm:text-6xl font-medium text-[#F9B4C6] leading-none block">
                      {activeProgram.index}
                    </span>

                    <h3 className="font-['Cormorant_Garamond',serif] text-4xl sm:text-5xl xl:text-[3.45rem] font-semibold leading-[1.04] tracking-tight text-[#FAF6F0] mt-2.5">
                      {renderSpotlightTitle(activeProgram.title)}
                    </h3>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Interactive Progress Indicator (01–07) */}
              <div
                className="mt-5 flex items-center gap-2"
                role="tablist"
                aria-label="Core Focus Areas"
              >
                {FOCUS_AREAS.map((item, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={item.index}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Focus Area ${item.index}: ${item.title}`}
                      onClick={() => scrollToCard(idx)}
                      className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                        isCurrent
                          ? 'w-8 bg-[#E11D48]'
                          : 'w-2.5 bg-[#FAF6F0]/25 hover:bg-[#FAF6F0]/50'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Collaboration Prompt & CTA */}
              <div className="mt-6 pt-5 border-t border-[#FAF6F0]/[0.12]">
                <p className="text-xs sm:text-sm text-[#FAF6F0]/65 leading-relaxed max-w-sm">
                  Looking to collaborate on a workshop or institutional program?
                </p>
                <button
                  type="button"
                  onClick={() => onOpenModal?.('partner')}
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#FAF6F0] text-[#450512] px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-[#F7E5E8] transition-colors"
                >
                  <span>Propose a Collaboration</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Column: Desktop 3D Stacked Crimson Card Deck */}
            <div className="lg:col-span-7">
              {/* Desktop 3D Perspective Stage */}
              <div className="hidden lg:block">
                <div className="relative w-full max-w-[540px] ml-auto h-[375px] xl:h-[395px] [perspective:1200px] lg:-mt-4">
                  {FOCUS_AREAS.map((program, idx) => (
                    <StackedProgramCard
                      key={program.index}
                      program={program}
                      index={idx}
                      total={FOCUS_AREAS.length}
                      activeFloat={activeFloat}
                      isActive={idx === activeIndex}
                      onSelect={handleCardSelect}
                    />
                  ))}
                </div>
              </div>

              {/* Mobile Vertical Fallback Stack (Matching Cormorant Garamond Luxury Design) */}
              <div className="lg:hidden space-y-4 mt-2">
                {FOCUS_AREAS.map((program) => (
                  <button
                    key={program.index}
                    type="button"
                    onClick={() => onOpenModal?.('join')}
                    className={`relative w-full text-left rounded-3xl overflow-hidden bg-gradient-to-br ${program.gradient} text-[#FAF6F0] border border-[#F9B4C6]/30 p-6 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.55)] transition-transform active:scale-[0.99]`}
                  >
                    <CardDecorativeLayers indexLabel={program.index} />

                    <div className="relative z-10">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="w-2 h-2 rounded-full bg-[#F9B4C6] shadow-[0_0_8px_rgba(249,180,198,0.8)] shrink-0"
                            aria-hidden="true"
                          />
                          <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold tracking-tight leading-[1.15] text-[#FAF6F0]">
                            {program.title}
                          </h3>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-['Cormorant_Garamond',serif] italic text-sm font-semibold bg-[#FAF6F0]/[0.12] border border-[#FAF6F0]/25 text-[#FAF6F0] shrink-0">
                          <span>{program.index}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>

                      <div
                        className="w-10 h-[1.5px] bg-[#F9B4C6]/60 mt-4 mb-3"
                        aria-hidden="true"
                      />

                      <p className="font-['Cormorant_Garamond',serif] italic text-xl font-normal leading-[1.42] tracking-[0.01em] text-[#FAF6F0]/95">
                        {program.description}
                      </p>

                      <p className="mt-4 font-['Cormorant_Garamond',serif] italic text-sm tracking-[0.14em] text-[#F9B4C6]/90">
                        Dokkhozatra Track — {program.index}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
