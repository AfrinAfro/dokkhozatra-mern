import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { EDITORIAL_EASE } from '../lib/motion.js';

export default function Hero({ onOpenModal }) {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothHeroProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Bell-curve scroll-reactive breathing star watermark behind headline (upright, 0deg)
  const starScale = useTransform(smoothHeroProgress, [0, 0.45, 1], [0.85, 1.32, 0.82]);
  const starY = useTransform(smoothHeroProgress, [0, 0.5, 1], [-10, 35, 95]);
  const starOpacity = useTransform(smoothHeroProgress, [0, 0.45, 1], [0.09, 0.16, 0.06]);

  // Subtle receding depth & vignette as the 2nd section glides upward over the pinned Hero
  const heroRecedeScale = useTransform(smoothHeroProgress, [0, 1], [1, 0.96]);
  const heroVignetteOpacity = useTransform(smoothHeroProgress, [0, 1], [0, 0.45]);

  // Scroll-driven transforms for full-width non-circular architectural ribbons & prism beams
  const bandRotate = useTransform(smoothHeroProgress, [0, 1], [-6, 4]);
  const bandScaleX = useTransform(smoothHeroProgress, [0, 1], [0.85, 1.15]);
  const bandScaleY = useTransform(smoothHeroProgress, [0, 1], [0.7, 1.25]);
  const bandY = useTransform(smoothHeroProgress, [0, 1], [55, -65]);

  const waveX = useTransform(smoothHeroProgress, [0, 1], [-60, 60]);
  const waveScaleY = useTransform(smoothHeroProgress, [0, 1], [0.82, 1.22]);

  const beamOneRotate = useTransform(smoothHeroProgress, [0, 1], [-5, 3]);
  const beamTwoRotate = useTransform(smoothHeroProgress, [0, 1], [4, -4]);

  return (
    <div ref={heroRef} className="relative h-[115vh] z-10 w-full bg-[#450512]">
      <section
        id="top"
        className="sticky top-0 z-10 h-screen w-full overflow-hidden bg-[#450512] text-[#FAF6F0] editorial-grid-dark"
      >
        <motion.div
          style={{ scale: heroRecedeScale }}
          className="relative w-full h-full flex flex-col items-center justify-center pt-20 pb-12 will-change-transform origin-center"
        >
      {/* Scroll-Reactive Blended Star Watermark Behind Hero Headline (Strictly Upright) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-16 md:top-20 flex justify-center z-0"
        aria-hidden="true"
      >
        <motion.div
          style={{
            scale: starScale,
            y: starY,
            opacity: starOpacity,
          }}
          className="w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] md:w-[560px] md:h-[560px] flex items-center justify-center will-change-transform"
        >
          <img
            src="/images/dokkhozatra-star.png"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-contain brightness-0 invert mix-blend-screen select-none"
          />
        </motion.div>
      </div>

      {/* Full-Viewport-Width Non-Circular Multi-Shade Scroll Shader */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[380px] md:h-[440px] w-full z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* 1. Full-Width Sweeping Diagonal Silk Band */}
        <motion.div
          style={{
            rotate: bandRotate,
            scaleX: bandScaleX,
            scaleY: bandScaleY,
            y: bandY,
          }}
          className="absolute bottom-4 w-[130vw] -left-[15vw] h-[320px] md:h-[380px] bg-gradient-to-r from-[#6B1237]/60 via-[#D4556B]/45 to-[#E6B89C]/25 blur-2xl origin-center"
        />

        {/* Secondary Deep Crimson Counter-Wash */}
        <motion.div
          style={{
            rotate: beamTwoRotate,
            scaleX: bandScaleX,
            y: bandY,
          }}
          className="absolute bottom-12 w-[125vw] -left-[12.5vw] h-[200px] md:h-[240px] bg-gradient-to-l from-[#A0153E]/55 via-[#6B1237]/40 to-transparent blur-2xl origin-center"
        />

        {/* 2. Full-Screen Flowing SVG Architectural Wave / Ribbon Paths */}
        <motion.svg
          style={{ x: waveX, scaleY: waveScaleY }}
          viewBox="0 0 1440 380"
          fill="none"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-[115vw] -left-[7.5vw] h-[340px] origin-bottom"
        >
          <defs>
            <linearGradient id="heroRibbonFillA" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6B1237" stopOpacity="0.18" />
              <stop offset="45%" stopColor="#D4556B" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#E6B89C" stopOpacity="0.22" />
            </linearGradient>
            <linearGradient id="heroRibbonFillB" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#A0153E" stopOpacity="0.35" />
              <stop offset="55%" stopColor="#6B1237" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#450512" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroRibbonStrokeGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E6B89C" stopOpacity="0" />
              <stop offset="35%" stopColor="#E6B89C" stopOpacity="0.35" />
              <stop offset="70%" stopColor="#D4556B" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#E6B89C" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d="M0 245 C 280 120, 560 310, 880 185 C 1120 90, 1300 175, 1440 130 L 1440 380 L 0 380 Z"
            fill="url(#heroRibbonFillA)"
          />
          <path
            d="M0 190 C 340 285, 680 95, 1020 220 C 1210 290, 1340 215, 1440 185 L 1440 380 L 0 380 Z"
            fill="url(#heroRibbonFillB)"
          />
          <path
            d="M0 245 C 280 120, 560 310, 880 185 C 1120 90, 1300 175, 1440 130"
            stroke="url(#heroRibbonStrokeGold)"
            strokeWidth="1.5"
          />
          <path
            d="M0 190 C 340 285, 680 95, 1020 220 C 1210 290, 1340 215, 1440 185"
            stroke="url(#heroRibbonStrokeGold)"
            strokeWidth="1"
          />
        </motion.svg>

        {/* 3. Crisp Angular Prism Beams */}
        <motion.div
          style={{ rotate: beamOneRotate }}
          className="absolute bottom-36 w-[130vw] -left-[15vw] border-t border-[#E6B89C]/25 origin-center"
        />
        <motion.div
          style={{ rotate: beamTwoRotate }}
          className="absolute bottom-20 w-[130vw] -left-[15vw] border-t border-[#D4556B]/30 origin-center"
        />

        {/* Seamless Bottom Melt */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#450512] via-[#450512]/70 to-transparent" />
      </div>

      {/* Centered Editorial Copy */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10 text-center">
        {/* Top Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="inline-flex items-center gap-2.5 border border-[#FAF6F0]/15 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-[#D4BFC5]"
        >
          <span
            className="h-2 w-2 rounded-full bg-[#C80A28] shrink-0"
            aria-hidden="true"
          />
          <span>Bangladesh&apos;s First Practical Learning Education System</span>
        </motion.div>

        {/* Main Editorial Serif Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: EDITORIAL_EASE }}
          className="mt-8 font-serif text-[#FAF6F0] text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[1.03] tracking-tight max-w-4xl mx-auto"
        >
          Education to Skills.
          <br />
          Skills to{' '}
          <span className="italic text-[#FDA4AF]">Employment.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: EDITORIAL_EASE }}
          className="max-w-2xl mx-auto mt-6 text-[#D4BFC5] text-base md:text-lg leading-relaxed"
        >
          Bridging the gap between classroom degrees and real-world capability — empowering
          Bangladesh&apos;s youth through practical learning, mentorship, and social impact.
        </motion.p>

        {/* Subtle Bangla Motto */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: EDITORIAL_EASE }}
          className="font-bangla text-sm text-[#D4BFC5]/80 mt-3"
        >
          “শিক্ষা থেকে দক্ষতা, দক্ষতা থেকে কর্মসংস্থান এবং কর্মসংস্থান থেকে আত্মনির্ভরশীলতা।”
        </motion.p>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.28, ease: EDITORIAL_EASE }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#programs"
            className="bg-[#C80A28] hover:bg-[#A0153E] text-[#FAF6F0] rounded-full px-7 py-3.5 text-sm font-medium transition-colors"
          >
            Explore Programs
          </a>
          <button
            type="button"
            onClick={() => onOpenModal?.('partner')}
            className="border border-[#FAF6F0]/25 text-[#FAF6F0] hover:bg-[#FAF6F0]/10 rounded-full px-7 py-3.5 text-sm font-medium transition-colors"
          >
            Partner With Us
          </button>
        </motion.div>
        </div>
      </motion.div>

      {/* Subtle Dark Vignette Overlay as DifferenceSection Rises Over Hero */}
      <motion.div
        style={{ opacity: heroVignetteOpacity }}
        className="pointer-events-none absolute inset-0 bg-[#140106] z-30"
        aria-hidden="true"
      />
      </section>
    </div>
  );
}
