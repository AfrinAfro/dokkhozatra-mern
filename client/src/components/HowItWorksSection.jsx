import { useState, useRef } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';
import { EDITORIAL_EASE } from '../lib/motion.js';
import LightSectionBackdrop from './LightSectionBackdrop.jsx';

const ARCH_TILES = Array.from({ length: 8 }, (_, idx) => idx);

const BANNER_SPARKLES = [
  'M126 112 L129 120 L137 123 L129 126 L126 134 L123 126 L115 123 L123 120 Z',
  'M674 186 L677 194 L685 197 L677 200 L674 208 L671 200 L663 197 L671 194 Z',
  'M598 76 L600 82 L606 84 L600 86 L598 92 L596 86 L590 84 L596 82 Z',
  'M210 228 L212 234 L218 236 L212 238 L210 244 L208 238 L202 236 L208 234 Z',
];

const STAGES = [
  {
    number: '01',
    titleLead: 'Discover & ',
    titleAccent: 'Enroll',
    description:
      'Join open practical skill tracks, digital literacy drives like TechBridge, and youth workshops across Bangladesh.',
  },
  {
    number: '02',
    titleLead: 'Build Core ',
    titleAccent: 'Foundations',
    description:
      'Bridge the gap between textbook theory and real-world digital, communication, and analytical readiness.',
  },
  {
    number: '03',
    titleLead: 'Learn by ',
    titleAccent: 'Doing',
    description:
      'Move beyond rote memorization through hands-on workshops, live group tasks, and interactive problem-solving labs.',
  },
  {
    number: '04',
    titleLead: 'Peer & Community ',
    titleAccent: 'Labs',
    description:
      'Collaborate alongside students, women, educators, and grassroots changemakers in an inclusive learning ecosystem.',
  },
  {
    number: '05',
    titleLead: 'Connect with ',
    titleAccent: 'Mentors',
    description:
      'Engage directly with industry professionals, institutional partners, and social impact pioneers through events like i2i Zero.',
  },
  {
    number: '06',
    titleLead: 'Craft Real-World ',
    titleAccent: 'Projects',
    description:
      'Turn classroom concepts into tangible portfolios, applied case studies, and community-ready solutions.',
  },
  {
    number: '07',
    titleLead: 'Empower Educators & ',
    titleAccent: 'Youth',
    description:
      'Equip teachers and emerging student leaders with modern facilitation tools to multiply local impact.',
  },
  {
    number: '08',
    titleLead: 'Launch Career & ',
    titleAccent: 'Impact',
    description:
      'Step confidently from education to skills, employability, entrepreneurship, and lasting social change.',
  },
];

const momentSrc = (file) => `/images/moments/${encodeURIComponent(file)}`;
const FALLBACK_MOMENT_SRC =
  '/images/moments/481210762_1167873268018559_1631439920350228360_n.jpg';

// 1-to-1 synced 3x3 Moments grid: 8 outer real local photos mapped to stages 01–08 + center anchor badge
const MOMENT_CIRCLES = [
  {
    id: 'moment-1',
    revealAtStep: 0,
    caption: 'Community Gathering',
    image: momentSrc('481210762_1167873268018559_1631439920350228360_n.jpg'),
  },
  {
    id: 'moment-2',
    revealAtStep: 1,
    caption: 'Practical Learning',
    image: momentSrc('687040726_1507210381063074_3083916529736286470_n.jpg'),
  },
  {
    id: 'moment-3',
    revealAtStep: 2,
    caption: 'Campus Workshop',
    image: momentSrc('688433494_1507210294396416_9137513445024117189_n.jpg'),
  },
  {
    id: 'moment-4',
    revealAtStep: 3,
    caption: 'Youth Presentation',
    image: momentSrc('730608059_887565340439321_3042261076457051558_n.jpg'),
  },
  {
    id: 'brand-badge',
    revealAtStep: 0,
    isBrandBadge: true,
    caption: 'Skills to Impact',
  },
  {
    id: 'moment-5',
    revealAtStep: 4,
    caption: 'Mentorship & Dialogue',
    image: momentSrc('IMG_5776.jpeg'),
  },
  {
    id: 'moment-6',
    revealAtStep: 5,
    caption: 'Hands-On Lab',
    image: momentSrc('IMG_5800.jpeg'),
  },
  {
    id: 'moment-7',
    revealAtStep: 6,
    caption: 'Youth Leadership',
    image: momentSrc('IMG_5914 (1).jpeg'),
  },
  {
    id: 'moment-8',
    revealAtStep: 7,
    caption: 'Dokkhozatra Moment',
    image: momentSrc('WhatsApp Image 2026-04-29 at 10.30.11 PM.jpeg'),
  },
];

function PinnedStageSlot({ stage, index, total, smoothProgress, isActive }) {
  const seg = 1 / total;
  const start = index * seg;
  const end = (index + 1) * seg;

  let opacityInput;
  let opacityOutput;
  let yInput;
  let yOutput;

  if (index === 0) {
    opacityInput = [0, end - 0.026, end - 0.004];
    opacityOutput = [1, 1, 0];
    yInput = [0, end - 0.026, end - 0.004];
    yOutput = [0, 0, -28];
  } else if (index === total - 1) {
    opacityInput = [start + 0.004, start + 0.026, 1];
    opacityOutput = [0, 1, 1];
    yInput = [start + 0.004, start + 0.026, 1];
    yOutput = [28, 0, 0];
  } else {
    opacityInput = [start + 0.004, start + 0.026, end - 0.026, end - 0.004];
    opacityOutput = [0, 1, 1, 0];
    yInput = [start + 0.004, start + 0.026, end - 0.026, end - 0.004];
    yOutput = [28, 0, 0, -28];
  }

  const opacity = useTransform(smoothProgress, opacityInput, opacityOutput);
  const y = useTransform(smoothProgress, yInput, yOutput);

  return (
    <div
      className={`lg:absolute lg:inset-x-0 lg:top-1/2 lg:-translate-y-1/2 ${
        isActive ? 'lg:pointer-events-auto' : 'lg:pointer-events-none'
      }`}
    >
      <motion.div
        style={{ opacity, y }}
        className="w-full bg-transparent relative pl-6 sm:pl-7 py-1 will-change-transform max-lg:!opacity-100 max-lg:!transform-none"
      >
        {/* Sleek Crimson-to-Blush Vertical Editorial Accent Bar */}
        <span
          className="absolute left-0 top-1 bottom-2 w-[2.5px] rounded-full bg-gradient-to-b from-[#A0153E] via-[#E11D48]/55 to-transparent"
          aria-hidden="true"
        />

        {/* Fancy Oversized Step Numeral + Crimson Hairline */}
        <div className="flex items-center gap-3 mb-2">
          <span className="font-['Cormorant_Garamond',serif] italic font-semibold text-3xl sm:text-4xl xl:text-[2.65rem] leading-none text-[#A0153E] tracking-tight">
            {stage.number}
          </span>
          <span
            className="h-[1px] w-10 bg-gradient-to-r from-[#A0153E]/60 to-transparent"
            aria-hidden="true"
          />
        </div>

        <h3 className="font-['Cormorant_Garamond',serif] text-4xl sm:text-5xl xl:text-[3.45rem] font-semibold leading-[1.06] tracking-tight text-[#3A0613]">
          {stage.titleLead}
          <span className="italic font-medium text-[#A0153E] drop-shadow-[0_3px_14px_rgba(160,21,62,0.16)]">
            {stage.titleAccent}
          </span>
        </h3>

        <p className="text-base sm:text-lg xl:text-[1.15rem] leading-[1.68] text-[#4A1C26]/85 max-w-lg mt-4">
          {stage.description}
        </p>
      </motion.div>
    </div>
  );
}

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef(null);
  const bannerRef = useRef(null);
  const scrollTrackRef = useRef(null);

  // Bulletproof visibility trigger attached to the untransformed outer bannerRef
  const isBannerInView = useInView(bannerRef, { amount: 0.2, once: false });

  // Subtle parallax for the intro banner's concentric orbital rings & star sparkles
  const { scrollYProgress: bannerScrollProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const orbitY = useTransform(bannerScrollProgress, [0, 1], [-10, 10]);
  const orbitScale = useTransform(bannerScrollProgress, [0, 0.5, 1], [0.94, 1.04, 0.96]);

  // Dedicated scroll progress for the 1-by-1 scrollytelling track below the banner
  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.35,
  });

  // All 8 stages complete cleanly across [0, 0.68], leaving [0.68, 1.0] as the 100vh sticky hold
  // while Core Focus Areas glides upward over Stage 08
  const stageProgress = useTransform(smoothProgress, [0, 0.68], [0, 1], {
    clamp: true,
  });

  // Subtle receding depth motion on the sticky content during the [0.68, 1.0] sheet overlap window
  const recedeScale = useTransform(smoothProgress, [0.68, 1], [1, 0.95]);
  const recedeOpacity = useTransform(smoothProgress, [0.68, 1], [1, 0.55]);

  useMotionValueEvent(stageProgress, 'change', (v) => {
    const nextStep = Math.min(7, Math.max(0, Math.floor(v * 8)));
    setActiveStep((prev) => (prev === nextStep ? prev : nextStep));
  });

  const stepCounter = `${String(activeStep + 1).padStart(2, '0')} / 08`;

  return (
    <section
      id="moments"
      ref={sectionRef}
      className="relative z-10 overflow-x-clip bg-[#FDF8F6] text-[#450512]"
    >
      <LightSectionBackdrop containerRef={sectionRef} variant="journey" />

      {/* 1. Choreographed Luxury Editorial "How It Works" Intro Banner */}
      <div
        ref={bannerRef}
        className="relative z-10 px-4 sm:px-6 pt-12 sm:pt-16 pb-4 sm:pb-6 [perspective:1200px]"
      >
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.94, rotateX: 8 }}
          animate={
            isBannerInView
              ? { opacity: 1, y: 0, scale: 1, rotateX: 0 }
              : { opacity: 0, y: 36, scale: 0.94, rotateX: 8 }
          }
          transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          className="relative w-full max-w-5xl mx-auto rounded-[2rem] py-12 sm:py-14 md:py-16 px-4 sm:px-8 overflow-hidden border border-[#A0153E]/15 bg-gradient-to-br from-[#FFFBF9] via-[#FAF0ED] to-[#F6E4E7] shadow-[0_18px_50px_-20px_rgba(69,5,18,0.18)] will-change-transform"
        >
          {/* Animated Top & Bottom Crimson-Rose Rim Highlight Lines */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isBannerInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EDITORIAL_EASE }}
            className="pointer-events-none absolute top-0 inset-x-16 h-[1.5px] bg-gradient-to-r from-transparent via-[#A0153E]/45 to-transparent origin-center z-20"
            aria-hidden="true"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isBannerInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EDITORIAL_EASE }}
            className="pointer-events-none absolute bottom-0 inset-x-16 h-[1.5px] bg-gradient-to-r from-transparent via-[#A0153E]/45 to-transparent origin-center z-20"
            aria-hidden="true"
          />

          {/* Diagonal Pearl-Rose Light Shimmer Sweep */}
          <div
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              initial={{ x: '-160%', opacity: 0 }}
              animate={
                isBannerInView
                  ? { x: '380%', opacity: [0, 0.9, 0] }
                  : { x: '-160%', opacity: 0 }
              }
              transition={{ duration: 1.25, delay: 0.25, ease: EDITORIAL_EASE }}
              className="absolute w-1/3 h-[200%] -top-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent"
            />
          </div>

          {/* Center-Outward Architectural Arch Bloom (z-0) */}
          <div
            className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center px-3 sm:px-5"
            aria-hidden="true"
          >
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2.5 sm:gap-3 w-full items-center opacity-90">
              {ARCH_TILES.map((index) => {
                const isBlushFill = index % 2 === 0;
                const distFromCenter = Math.abs(index - 3.5);
                const hideOnSmall =
                  index >= 6
                    ? 'hidden lg:block'
                    : index >= 4
                    ? 'hidden sm:block'
                    : '';

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scaleY: 0.35, y: 24 }}
                    animate={
                      isBannerInView
                        ? { opacity: 1, scaleY: 1, y: 0 }
                        : { opacity: 0, scaleY: 0.35, y: 24 }
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 120,
                      damping: 18,
                      delay: 0.1 + distFromCenter * 0.08,
                    }}
                    className={`h-[130px] sm:h-[155px] md:h-[175px] rounded-t-full rounded-b-xl origin-bottom will-change-transform ${hideOnSmall} ${
                      isBlushFill
                        ? 'bg-[#EFCFD7]/70'
                        : 'border border-[#A0153E]/[0.18] bg-white/55'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Self-Drawing Orbital Rings & Twinkling Star Sparkles (z-[2]) */}
          <div
            className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
            aria-hidden="true"
          >
            <motion.div
              style={{ y: orbitY, scale: orbitScale }}
              className="flex items-center justify-center will-change-transform"
            >
              <svg
                viewBox="0 0 800 320"
                fill="none"
                className="w-[380px] sm:w-[480px] md:w-[540px] h-auto"
              >
                <motion.ellipse
                  cx="400"
                  cy="160"
                  rx="360"
                  ry="118"
                  stroke="#A0153E"
                  strokeOpacity="0.18"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={
                    isBannerInView
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{ duration: 1.15, delay: 0.2, ease: EDITORIAL_EASE }}
                />
                <motion.ellipse
                  cx="400"
                  cy="160"
                  rx="275"
                  ry="88"
                  stroke="#A0153E"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={
                    isBannerInView
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{ duration: 1.15, delay: 0.28, ease: EDITORIAL_EASE }}
                />
                {BANNER_SPARKLES.map((d, i) => (
                  <motion.path
                    key={i}
                    d={d}
                    fill="#A0153E"
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    initial={{ scale: 0, rotate: -45, opacity: 0 }}
                    animate={
                      isBannerInView
                        ? {
                            scale: 1,
                            rotate: 0,
                            opacity: [0.22, 0.55, 0.22],
                          }
                        : { scale: 0, rotate: -45, opacity: 0 }
                    }
                    transition={{
                      scale: { duration: 0.5, delay: 0.45 + i * 0.1, ease: EDITORIAL_EASE },
                      rotate: { duration: 0.5, delay: 0.45 + i * 0.1, ease: EDITORIAL_EASE },
                      opacity: {
                        duration: 3.2,
                        delay: 0.45 + i * 0.1,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }}
                  />
                ))}
              </svg>
            </motion.div>

            {/* Crisp Center Radial Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_75%_at_center,rgba(253,248,246,0.92)_0%,rgba(253,248,246,0.52)_52%,transparent_82%)]" />
          </div>

          {/* Choreographed Fancy Typography Reveal (z-20) */}
          <div className="relative z-20 text-center max-w-2xl mx-auto">
            <motion.p
              initial={{ opacity: 0, y: -10, letterSpacing: '0.4em' }}
              animate={
                isBannerInView
                  ? { opacity: 1, y: 0, letterSpacing: '0.26em' }
                  : { opacity: 0, y: -10, letterSpacing: '0.4em' }
              }
              transition={{ duration: 0.7, delay: 0.12, ease: EDITORIAL_EASE }}
              className="text-[10px] sm:text-[11px] font-medium uppercase text-[#A0153E]"
            >
              • THE DOKKHOZATRA JOURNEY •
            </motion.p>

            {/* Split-Word Blur-to-Sharp Title */}
            <h2 className="font-['Cormorant_Garamond',serif] text-4xl sm:text-5xl md:text-[3.85rem] font-semibold leading-[1.08] tracking-tight text-[#450512] mt-2">
              <motion.span
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                animate={
                  isBannerInView
                    ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                    : { opacity: 0, y: 24, filter: 'blur(8px)' }
                }
                transition={{ duration: 0.75, delay: 0.22, ease: EDITORIAL_EASE }}
                className="inline-block will-change-transform"
              >
                How It
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 28, scale: 0.92, filter: 'blur(10px)' }}
                animate={
                  isBannerInView
                    ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
                    : { opacity: 0, y: 28, scale: 0.92, filter: 'blur(10px)' }
                }
                transition={{ duration: 0.85, delay: 0.36, ease: EDITORIAL_EASE }}
                className="inline-block italic font-medium text-[#A0153E] ml-2.5 drop-shadow-[0_4px_18px_rgba(160,21,62,0.22)] will-change-transform"
              >
                Works
              </motion.span>
            </h2>

            {/* Ornamental Expanding Star-Gem Divider */}
            <div
              className="flex items-center justify-center gap-3 mt-4"
              aria-hidden="true"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={isBannerInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.65, delay: 0.45, ease: EDITORIAL_EASE }}
                className="w-14 h-[1px] bg-gradient-to-r from-transparent to-[#A0153E]/60 origin-right"
              />
              <motion.svg
                viewBox="0 0 16 16"
                fill="none"
                initial={{ scale: 0, rotate: -90 }}
                animate={
                  isBannerInView
                    ? { scale: 1, rotate: 0 }
                    : { scale: 0, rotate: -90 }
                }
                transition={{
                  type: 'spring',
                  stiffness: 180,
                  damping: 16,
                  delay: 0.42,
                }}
                className="w-2.5 h-2.5 text-[#A0153E]"
              >
                <path
                  d="M8 0 L9.8 6.2 L16 8 L9.8 9.8 L8 16 L6.2 9.8 L0 8 L6.2 6.2 Z"
                  fill="currentColor"
                />
              </motion.svg>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={isBannerInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.65, delay: 0.45, ease: EDITORIAL_EASE }}
                className="w-14 h-[1px] bg-gradient-to-l from-transparent to-[#A0153E]/60 origin-left"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isBannerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.65, delay: 0.56, ease: EDITORIAL_EASE }}
              className="font-['Cormorant_Garamond',serif] italic text-base sm:text-lg text-[#450512]/75 mt-3"
            >
              A Clear Path From Curiosity to Capability.
            </motion.p>
          </div>
        </motion.div>
      </div>

      {/* 2. Dedicated Pinned Scrollytelling Track (01–08 + 100vh Hold for Rising Sheet) */}
      <div
        ref={scrollTrackRef}
        className="relative h-auto py-16 lg:py-0 lg:h-[420vh]"
      >
        <div className="relative z-10 lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden flex items-center pt-20 pb-6 lg:pt-20 lg:pb-6">
          <motion.div
            style={{ scale: recedeScale, opacity: recedeOpacity }}
            className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 will-change-transform max-lg:!opacity-100 max-lg:!transform-none"
          >
            {/* Balanced 2-Column Side-by-Side Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">
              {/* Left Column: Enlarged Lead-In + Pinned 1-by-1 Single-Point Glide */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div>
                  <div className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold tracking-[0.24em] uppercase text-[#A0153E]">
                    <span
                      className="w-2 h-2 rounded-full bg-[#E11D48] shrink-0"
                      aria-hidden="true"
                    />
                    <span>STEP-BY-STEP</span>
                  </div>

                  <p className="text-base sm:text-lg xl:text-[1.15rem] leading-[1.65] text-[#4A1C26]/80 max-w-lg mt-3.5 font-normal">
                    Every Dokkhozatra program is structured to turn classroom potential into
                    real-world skills, mentorship, and measurable community impact.
                  </p>
                </div>

                {/* Strictly Non-Overlapping Single-Point Glide */}
                <div className="relative mt-8 sm:mt-10 min-h-[240px] sm:min-h-[270px] flex flex-col lg:flex-row lg:items-center space-y-6 lg:space-y-0">
                  {STAGES.map((stage, index) => (
                    <PinnedStageSlot
                      key={stage.number}
                      stage={stage}
                      index={index}
                      total={STAGES.length}
                      smoothProgress={stageProgress}
                      isActive={activeStep === index}
                    />
                  ))}
                </div>
              </div>

              {/* Right Column: Viewport-Height-Constrained 3x3 Moments Circle Grid */}
              <div className="lg:col-span-7 flex flex-col items-center lg:items-center justify-center">
                <div className="w-full max-w-[390px] sm:max-w-[430px] lg:max-w-[min(490px,65vh)] xl:max-w-[min(530px,69vh)]">
                  {/* Top Bar with Live 01 / 08 Counter */}
                  <div className="flex items-center justify-end mb-3.5">
                    <span className="font-['Cormorant_Garamond',serif] text-base sm:text-lg font-semibold tracking-[0.18em] text-[#450512]/80 tabular-nums">
                      {stepCounter}
                    </span>
                  </div>

                  {/* 3x3 Circles */}
                  <div className="grid grid-cols-3 gap-3 sm:gap-3.5">
                    {MOMENT_CIRCLES.map((circle) => {
                      const isRevealed = activeStep >= circle.revealAtStep;
                      const isActive =
                        !circle.isBrandBadge && activeStep === circle.revealAtStep;

                      const targetOpacity = circle.isBrandBadge
                        ? 1
                        : isActive
                        ? 1
                        : isRevealed
                        ? 0.9
                        : 0.25;

                      const targetScale = circle.isBrandBadge
                        ? 1
                        : isActive
                        ? 1.05
                        : isRevealed
                        ? 1
                        : 0.92;

                      return (
                        <motion.div
                          key={circle.id}
                          animate={{
                            opacity: targetOpacity,
                            scale: targetScale,
                          }}
                          transition={{
                            duration: 0.6,
                            ease: EDITORIAL_EASE,
                          }}
                          className={`aspect-square rounded-full relative overflow-hidden bg-[#EFE7DC]/60 border border-dashed border-[#450512]/20 flex items-center justify-center will-change-transform ${
                            isActive
                              ? 'ring-2 ring-[#A0153E] ring-offset-2 ring-offset-[#FDF8F6]'
                              : ''
                          }`}
                        >
                          {!isRevealed && !circle.isBrandBadge && (
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[#450512]/30"
                              aria-hidden="true"
                            />
                          )}

                          {(isRevealed || circle.isBrandBadge) && (
                            <div
                              className={`absolute inset-0 rounded-full overflow-hidden ${
                                circle.isBrandBadge
                                  ? 'bg-[#450512] text-[#FAF6F0] border-2 border-[#A0153E]/40 flex flex-col items-center justify-center text-center p-2'
                                  : 'group border-2 border-[#A0153E]/30 bg-[#450512]'
                              }`}
                            >
                              {circle.isBrandBadge ? (
                                <>
                                  <span
                                    className="h-2 w-2 rounded-full bg-[#C80A28] mb-1 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl leading-tight text-[#FAF6F0]">
                                    Skills to
                                    <br />
                                    <span className="italic text-xl sm:text-2xl text-[#F9B4C6]">
                                      Impact
                                    </span>
                                  </span>
                                </>
                              ) : (
                                <>
                                  <img
                                    src={circle.image}
                                    alt={circle.caption}
                                    loading="lazy"
                                    onError={(e) => {
                                      if (
                                        e.currentTarget.src !==
                                        window.location.origin + FALLBACK_MOMENT_SRC
                                      ) {
                                        e.currentTarget.src = FALLBACK_MOMENT_SRC;
                                      }
                                    }}
                                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-editorial group-hover:scale-105"
                                  />
                                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#450512]/85 via-[#450512]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-3 text-center">
                                    <span className="text-[10px] sm:text-[11px] font-medium leading-tight text-[#FAF6F0]">
                                      {circle.caption}
                                    </span>
                                  </div>
                                </>
                              )}
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
