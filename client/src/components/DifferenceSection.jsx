import { useState, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';
import { EDITORIAL_EASE } from '../lib/motion.js';

const momentSrc = (filename) => `/images/moments/${encodeURIComponent(filename)}`;

const MISSION_PILLARS = [
  {
    index: '01',
    title: 'Practical Education',
    description:
      'Connecting academic knowledge directly to real-life challenges and workplace expectations.',
    spotlightText: 'Focus backed by practice',
    image: momentSrc('IMG_5914 (1).jpeg'),
    imageAlt: 'Students collaborating on practical hands-on assignments',
  },
  {
    index: '02',
    title: 'Skill Development',
    description:
      'Equipping youth, women, and diverse communities with hands-on, immediately applicable skills.',
    spotlightText: 'Skills built for life',
    image: momentSrc('734094348_27537444029229360_2099987802200913574_n.png'),
    imageAlt: 'Youth and women learners in a guided skill-building workshop',
  },
  {
    index: '03',
    title: 'Employment Preparation',
    description:
      'Building portfolios, communication confidence, and career readiness for future workplaces.',
    spotlightText: 'Ready for real careers',
    image: momentSrc('WhatsApp Image 2026-04-30 at 1.37.58 PM (1).jpeg'),
    imageAlt: 'Career readiness seminar and portfolio review session',
  },
  {
    index: '04',
    title: 'Entrepreneurship Growth',
    description:
      'Nurturing creative problem-solving, startup mindsets, and youth-led innovation.',
    spotlightText: 'Ventures led by youth',
    image: momentSrc('WhatsApp Image 2026-04-30 at 1.37.58 PM (2).jpeg'),
    imageAlt: 'Young innovators brainstorming startup solutions',
  },
  {
    index: '05',
    title: 'Teacher Development',
    description:
      'Empowering educators with modern, practical, and engaging teaching methodologies.',
    spotlightText: 'Modern active classrooms',
    image: momentSrc('732441729_1787670159253657_556543379048855087_n.png'),
    imageAlt: 'Educators participating in a practical pedagogy session',
  },
  {
    index: '06',
    title: 'Industry & Institutional Connect',
    description:
      'Bridging universities, corporate leaders, and domain experts through active collaboration.',
    spotlightText: 'Bridging campus & industry',
    image: momentSrc('481210762_1167873268018559_1631439920350228360_n.jpg'),
    imageAlt: 'University leaders and industry mentors in dialogue',
  },
  {
    index: '07',
    title: 'Inclusive Social Impact',
    description:
      'Opening skill pathways and economic opportunities for underserved and marginalized communities.',
    spotlightText: 'Opportunity for everyone',
    image: momentSrc('WhatsApp Image 2026-04-30 at 1.37.58 PM (1).jpeg'),
    imageAlt: 'Community-driven inclusive learning outreach program',
  },
];

function DifferenceStackCard({ pillar, index, activeFloat }) {
  const y = useTransform(activeFloat, (v) => {
    const diff = index - v;
    if (diff > 0) {
      return Math.min(diff, 1.35) * 210;
    }
    return Math.max(diff, -3.5) * 15;
  });

  const scale = useTransform(activeFloat, (v) => {
    const diff = index - v;
    if (diff > 0) {
      return 1;
    }
    return Math.max(0.86, 1 + diff * 0.042);
  });

  const opacity = useTransform(activeFloat, (v) => {
    const diff = index - v;
    if (diff > 0) {
      return diff > 1.1 ? 0 : Math.max(0, 1 - Math.max(0, diff - 0.15) * 1.15);
    }
    return diff < -3.2 ? 0 : Math.max(0.18, 1 + diff * 0.28);
  });

  const dimOpacity = useTransform(activeFloat, (v) => {
    const diff = index - v;
    return diff >= 0 ? 0 : Math.min(0.65, -diff * 0.35);
  });

  return (
    <motion.article
      style={{
        y,
        scale,
        opacity,
        zIndex: index + 1,
      }}
      className="absolute inset-x-0 top-10 h-[215px] xl:h-[225px] rounded-2xl p-6 xl:p-7 overflow-hidden border border-[#F9B4C6]/[0.22] bg-gradient-to-br from-[#54081A] via-[#3F0512] to-[#2E030C] shadow-[0_22px_55px_-12px_rgba(10,0,3,0.75)] origin-top will-change-transform flex flex-col justify-center"
    >
      {/* Subtle Top Highlight Hairline */}
      <div
        className="pointer-events-none absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#F9B4C6]/45 to-transparent"
        aria-hidden="true"
      />

      {/* Continuous Dark-Dimming Overlay on Stacked Past Cards */}
      <motion.div
        style={{ opacity: dimOpacity }}
        className="pointer-events-none absolute inset-0 rounded-2xl bg-[#1C0208] z-10"
        aria-hidden="true"
      />

      {/* Foreground Card Content */}
      <div className="relative z-0">
        <div className="flex items-baseline gap-3">
          <span className="font-['Cormorant_Garamond',serif] italic text-2xl text-[#F9B4C6] leading-none shrink-0">
            {pillar.index}
          </span>
          <h3 className="font-['Cormorant_Garamond',serif] text-2xl xl:text-[1.75rem] font-semibold text-[#FAF6F0] leading-tight">
            {pillar.title}
          </h3>
        </div>

        <div className="w-10 h-[1px] bg-[#E11D48]/70 my-3.5" aria-hidden="true" />

        <p className="text-sm xl:text-[15px] leading-relaxed text-[#FAF6F0]/85">
          {pillar.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function DifferenceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const activePillar = MISSION_PILLARS[activeIndex];

  // 1. Scroll-driven Crimson-Rose Splash Reveal as curved sheet enters viewport
  const { scrollYProgress: splashScrollProgress } = useScroll({
    target: sectionRef,
    offset: ['start 92%', 'start 15%'],
  });

  const smoothSplash = useSpring(splashScrollProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const splashScale = useTransform(smoothSplash, [0, 0.45, 0.95], [0.25, 2.4, 3.2]);
  const splashOpacity = useTransform(smoothSplash, [0, 0.35, 0.72, 1], [0, 0.9, 0.35, 0]);

  const rippleScale = useTransform(smoothSplash, [0, 0.55, 1], [0.3, 1.9, 2.8]);
  const rippleOpacity = useTransform(smoothSplash, [0, 0.3, 0.75, 1], [0, 0.75, 0.25, 0]);

  // 2. Subtle upright scroll-reactive background star watermark (strictly 0deg, no rotation)
  const { scrollYProgress: starScrollProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothStarProgress = useSpring(starScrollProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.5,
  });
  const starScale = useTransform(smoothStarProgress, [0, 0.5, 1], [0.82, 1.04, 1.24]);
  const starOpacity = useTransform(smoothStarProgress, [0, 0.2, 0.8, 1], [0.04, 0.11, 0.11, 0.05]);
  const starY = useTransform(smoothStarProgress, [0, 1], [-24, 24]);

  // 3. Dedicated continuous scroll tracking for the bottom-up stacking text deck (0 -> 6)
  const { scrollYProgress: deckScrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothDeckProgress = useSpring(deckScrollYProgress, {
    stiffness: 75,
    damping: 24,
    mass: 0.55,
  });

  const activeFloat = useTransform(
    smoothDeckProgress,
    [0.06, 0.92],
    [0, MISSION_PILLARS.length - 1],
    { clamp: true }
  );

  useMotionValueEvent(activeFloat, 'change', (v) => {
    const rounded = Math.min(
      MISSION_PILLARS.length - 1,
      Math.max(0, Math.round(v))
    );
    setActiveIndex((prev) => (prev === rounded ? prev : rounded));
  });

  const scrollToItem = useCallback((idx) => {
    const el = sectionRef.current;
    if (!el) return;
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = el.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) {
      setActiveIndex(idx);
      return;
    }
    const progressTarget =
      0.06 + (idx / (MISSION_PILLARS.length - 1)) * (0.92 - 0.06);
    window.scrollTo({
      top: sectionTop + progressTarget * scrollableDistance,
      behavior: 'smooth',
    });
  }, []);

  return (
    <section
      id="programs"
      ref={sectionRef}
      className="relative z-20 -mt-[15vh] w-full overflow-x-clip rounded-t-[2.25rem] sm:rounded-t-[3rem] lg:rounded-t-[3.5rem] bg-[#450512] border-t border-[#F9B4C6]/30 shadow-[0_-32px_90px_rgba(18,1,6,0.65)] text-[#FAF6F0] py-16 lg:py-0 lg:h-[520vh]"
    >
      {/* Dedicated Rounded-Corner Clipped Background Wrapper (Keeps position:sticky Working) */}
      <div
        className="pointer-events-none absolute inset-0 rounded-t-[inherit] overflow-hidden"
        aria-hidden="true"
      >
        {/* Solid Opaque Deep Velvet-Burgundy Vertical Gradient Sheet */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#460514] via-[#34030D] to-[#2B020A] editorial-grid-dark z-0" />

        {/* Refined Top-Edge Highlight Shimmer */}
        <div className="absolute top-0 inset-x-10 sm:inset-x-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#F9B4C6]/60 to-transparent z-20" />

        {/* Fast Crimson-Rose Splash Transition Overlay (Anchored to First Viewport) */}
        <div className="absolute inset-x-0 top-0 h-screen z-30 flex items-center justify-center overflow-hidden">
          <motion.div
            style={{ scale: splashScale, opacity: splashOpacity }}
            className="w-[42vw] h-[42vw] min-w-[320px] min-h-[320px] rounded-full bg-[radial-gradient(circle,rgba(249,180,198,0.55)_0%,rgba(225,29,72,0.72)_38%,rgba(160,21,62,0.45)_65%,transparent_80%)] blur-xl will-change-transform"
          />
          <motion.div
            style={{ scale: rippleScale, opacity: rippleOpacity }}
            className="absolute w-[38vw] h-[38vw] min-w-[280px] min-h-[280px] rounded-full border-2 border-[#F9B4C6]/60 will-change-transform"
          />
        </div>
      </div>

      {/* Sticky 100vh Viewport Frame */}
      <div className="relative z-10 lg:sticky lg:top-0 lg:h-screen flex items-center py-8 lg:py-10">
        {/* Upright Scroll-Reactive Background Star Watermark (Stays Centered Behind Sticky Frame) */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center overflow-hidden"
          aria-hidden="true"
        >
          <motion.img
            src="/images/dokkhozatra-star.png"
            alt=""
            aria-hidden="true"
            style={{ scale: starScale, opacity: starOpacity, y: starY }}
            className="w-[340px] sm:w-[460px] lg:w-[560px] h-auto object-contain brightness-0 invert mix-blend-screen rotate-0 select-none will-change-transform"
          />
        </div>

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Header + Bottom-Up Scroll-Stacking Text Deck */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="h-2 w-2 rounded-full bg-[#C80A28] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6F0]/80">
                  THE DOKKHOZATRA DIFFERENCE
                </span>
              </div>

              <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.06] text-[#FAF6F0] mt-2 tracking-tight">
                Beyond Classroom Theory.
                <br />
                Built for Real Capability.
              </h2>

              <p className="text-sm text-[#FAF6F0]/75 mt-2.5 max-w-md leading-relaxed">
                Practical education designed to turn classroom potential into real-world capability.
              </p>

              {/* Desktop Bottom-to-Top Scroll-Stacking Text Deck */}
              <div className="mt-7 hidden lg:block relative h-[270px] xl:h-[285px] w-full [perspective:1000px]">
                {MISSION_PILLARS.map((pillar, idx) => (
                  <DifferenceStackCard
                    key={pillar.index}
                    pillar={pillar}
                    index={idx}
                    activeFloat={activeFloat}
                  />
                ))}
              </div>

              {/* Minimal Clickable Progress Pills (Desktop) */}
              <div
                className="mt-4 hidden lg:flex items-center gap-2"
                role="tablist"
                aria-label="Dokkhozatra Difference Pillars"
              >
                {MISSION_PILLARS.map((pillar, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={pillar.index}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Pillar ${pillar.index}: ${pillar.title}`}
                      onClick={() => scrollToItem(idx)}
                      className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                        isCurrent
                          ? 'w-7 bg-[#E11D48]'
                          : 'w-2 bg-[#FAF6F0]/25 hover:bg-[#FAF6F0]/50'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Mobile Stacked Cards Fallback */}
              <div className="mt-7 space-y-4 lg:hidden">
                {MISSION_PILLARS.map((pillar, idx) => (
                  <button
                    key={pillar.index}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left rounded-2xl p-5 border transition-colors bg-gradient-to-br from-[#54081A] via-[#3F0512] to-[#2E030C] ${
                      idx === activeIndex
                        ? 'border-[#F9B4C6]/55'
                        : 'border-[#F9B4C6]/20'
                    }`}
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-['Cormorant_Garamond',serif] italic text-xl text-[#F9B4C6]">
                        {pillar.index}
                      </span>
                      <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-semibold text-[#FAF6F0] leading-tight">
                        {pillar.title}
                      </h3>
                    </div>
                    <div className="w-8 h-[1px] bg-[#E11D48]/70 my-3" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-[#FAF6F0]/85">
                      {pillar.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: Auto-Synced Feathered Radial-Masked Photo + Crimson Badge */}
            <div className="lg:col-span-6">
              <div className="relative w-full h-[380px] sm:h-[440px] lg:h-[480px] xl:h-[520px]">
                {/* Balanced Elliptical Alpha Mask — Zero Straight Box Lines */}
                <div
                  className="relative w-full h-full overflow-hidden"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 66% 68% at 50% 50%, black 0%, black 56%, rgba(0,0,0,0.65) 75%, rgba(0,0,0,0.22) 89%, transparent 99%)',
                    maskImage:
                      'radial-gradient(ellipse 66% 68% at 50% 50%, black 0%, black 56%, rgba(0,0,0,0.65) 75%, rgba(0,0,0,0.22) 89%, transparent 99%)',
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`pillar-img-${activePillar.index}`}
                      src={activePillar.image}
                      alt={activePillar.imageAlt}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="w-full h-full object-cover object-center opacity-100 contrast-[1.02]"
                    />
                  </AnimatePresence>

                  {/* 4-Sided Feathered Vignette Overlays + Soft Atmospheric Halo Rim */}
                  <div
                    className="pointer-events-none absolute inset-0 z-10"
                    aria-hidden="true"
                  >
                    <div className="absolute inset-y-0 left-0 w-24 sm:w-32 bg-gradient-to-r from-[#450512] via-[#450512]/[0.55] to-transparent" />
                    <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#450512] via-[#450512]/[0.45] to-transparent" />
                    <div className="absolute inset-x-0 top-0 h-16 sm:h-24 bg-gradient-to-b from-[#450512] via-[#450512]/[0.45] to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 h-20 sm:h-28 bg-gradient-to-t from-[#450512] via-[#450512]/[0.55] to-transparent" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_64%_66%_at_50%_50%,transparent_54%,rgba(69,5,18,0.42)_78%,#450512_98%)]" />
                  </div>
                </div>

                {/* Floating Crimson Circle Badge (Outside Mask so it stays 100% Crisp) */}
                <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 z-20 w-36 h-36 md:w-44 md:h-44 rounded-full bg-gradient-to-br from-[#C80A28] to-[#8F0A22] flex items-center justify-center text-center p-4">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={`spotlight-${activePillar.index}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="font-serif text-lg md:text-2xl text-[#FAF6F0] leading-tight"
                    >
                      {activePillar.spotlightText}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
