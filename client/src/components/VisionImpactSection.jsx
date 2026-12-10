import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';
import { BookOpen, Sparkles, Briefcase, Award } from 'lucide-react';
import { EDITORIAL_EASE } from '../lib/motion.js';

const JOURNEY_STEPS = [
  { num: '01', label: 'Education', icon: BookOpen },
  { num: '02', label: 'Skills', icon: Sparkles },
  { num: '03', label: 'Employment', icon: Briefcase },
  { num: '04', label: 'Self-Reliance', icon: Award },
];

// NOTE: These impact metrics are structured for easy replacement with live figures
// (e.g., learner counts, workshop totals, community reach) fetched from MongoDB in Step 8.
const IMPACT_BUBBLES = [
  {
    id: 'practical-learning',
    stat: '100%',
    label: 'Practical Learning',
    subtext: 'Real-world workshops & applied capability over rote theory.',
    wrapperOffset: 'lg:-translate-y-4 lg:mr-[-16px] xl:mr-[-22px] z-10 hover:z-30',
    bubbleClass:
      'w-72 h-72 sm:w-80 sm:h-80 md:w-[22rem] md:h-[22rem] xl:w-[23rem] xl:h-[23rem] rounded-full bg-[#FAF6F0] text-[#450512] flex flex-col items-center justify-center text-center p-10 shadow-[0_24px_60px_rgba(30,2,10,0.32)] ring-1 ring-white/80 cursor-pointer relative',
    statClass:
      "font-['Cormorant_Garamond',serif] text-5xl sm:text-6xl xl:text-7xl font-semibold leading-none text-[#450512]",
    labelClass: 'text-xs uppercase tracking-widest font-semibold text-[#A0153E] mt-3.5',
    subtextClass: 'text-xs sm:text-sm text-[#63424C] mt-2.5 leading-relaxed max-w-[210px]',
  },
  {
    id: 'holistic-ecosystem',
    stat: '7 Pillars',
    label: 'Holistic Ecosystem',
    subtext: 'Empowering youth, women, teachers & underserved communities.',
    wrapperOffset: 'lg:translate-y-8 lg:mx-[-16px] xl:mx-[-24px] z-20 hover:z-30',
    bubbleClass:
      'w-80 h-80 sm:w-[22rem] sm:h-[22rem] md:w-[24.5rem] md:h-[24.5rem] xl:w-[26rem] xl:h-[26rem] rounded-full bg-[#4A0716]/90 backdrop-blur-md border border-[#FFF8F6]/30 text-[#FAF6F0] flex flex-col items-center justify-center text-center p-10 shadow-[0_24px_60px_rgba(20,0,6,0.45)] relative cursor-pointer',
    statClass:
      "font-['Cormorant_Garamond',serif] text-5xl sm:text-6xl xl:text-7xl font-semibold leading-none text-[#FAF6F0]",
    labelClass: 'text-xs uppercase tracking-widest font-semibold text-[#FDA4AF] mt-3.5',
    subtextClass: 'text-xs sm:text-sm text-[#D4BFC5] mt-2.5 leading-relaxed max-w-[230px]',
  },
  {
    id: 'social-enterprise',
    stat: 'Non-Profit',
    label: 'Social Enterprise',
    subtext: 'Open, inclusive pathways bridging education to employment.',
    wrapperOffset: 'lg:-translate-y-4 z-10 hover:z-30',
    bubbleClass:
      'w-[17rem] h-[17rem] sm:w-[19rem] sm:h-[19rem] md:w-[21rem] md:h-[21rem] xl:w-[22rem] xl:h-[22rem] rounded-full bg-gradient-to-br from-[#B51745] to-[#8F0E33] border border-[#FFF8F6]/25 text-[#FAF6F0] flex flex-col items-center justify-center text-center p-9 shadow-[0_24px_60px_rgba(25,2,10,0.4)] cursor-pointer relative',
    statClass:
      "font-['Cormorant_Garamond',serif] text-4xl sm:text-5xl xl:text-6xl font-semibold leading-none text-[#FAF6F0]",
    labelClass: 'text-xs uppercase tracking-widest font-semibold text-[#FAF6F0] mt-3.5',
    subtextClass: 'text-xs sm:text-sm text-[#FAF6F0]/85 mt-2.5 leading-relaxed max-w-[200px]',
  },
];

function SideEditorialMotif({ mirrored = false }) {
  return (
    <svg
      viewBox="0 0 260 420"
      fill="none"
      className={`w-full h-auto ${mirrored ? '-scale-x-100' : ''}`}
    >
      {/* Layered Soft Blush-Crimson Nested Arch Fills */}
      <path
        d="M-10 95 C 95 95, 165 150, 165 210 C 165 270, 95 325, -10 325 Z"
        fill="#A0153E"
        fillOpacity="0.06"
      />
      <path
        d="M-10 140 C 65 140, 118 172, 118 210 C 118 248, 65 280, -10 280 Z"
        fill="#A0153E"
        fillOpacity="0.06"
      />

      {/* Overlapping Translucent Crimson-Rose Concentric Arcs */}
      <circle
        cx="0"
        cy="210"
        r="195"
        stroke="#A0153E"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <circle
        cx="0"
        cy="210"
        r="148"
        stroke="#A0153E"
        strokeOpacity="0.12"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle
        cx="0"
        cy="210"
        r="102"
        stroke="#A0153E"
        strokeOpacity="0.10"
        strokeWidth="1"
      />

      {/* 3 Delicate 4-Point Crimson Star Sparkles */}
      <path
        d="M158 84 L161 92 L169 95 L161 98 L158 106 L155 98 L147 95 L155 92 Z"
        fill="#A0153E"
        fillOpacity="0.35"
      />
      <path
        d="M196 202 L199 209 L206 212 L199 215 L196 222 L193 215 L186 212 L193 209 Z"
        fill="#A0153E"
        fillOpacity="0.35"
      />
      <path
        d="M142 324 L144.5 331 L151.5 333.5 L144.5 336 L142 343 L139.5 336 L132.5 333.5 L139.5 331 Z"
        fill="#A0153E"
        fillOpacity="0.35"
      />
    </svg>
  );
}

export default function VisionImpactSection() {
  const visionRef = useRef(null);
  const stepperCardRef = useRef(null);
  const impactRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  // Scroll-reactive transparent crimson logo + left/right side motifs (grow & shrink on scroll)
  const { scrollYProgress: bgProgress } = useScroll({
    target: visionRef,
    offset: ['start end', 'end start'],
  });
  const smoothBg = useSpring(bgProgress, {
    stiffness: 75,
    damping: 22,
    mass: 0.5,
  });
  const centerLogoScale = useTransform(smoothBg, [0, 0.5, 1], [0.74, 1.14, 0.8]);
  const centerLogoOpacity = useTransform(
    smoothBg,
    [0, 0.25, 0.5, 0.75, 1],
    [0.03, 0.11, 0.14, 0.11, 0.03]
  );
  const sideMotifScale = useTransform(smoothBg, [0, 0.48, 1], [0.72, 1.16, 0.76]);
  const sideMotifY = useTransform(smoothBg, [0, 1], [-28, 28]);

  // Dedicated scroll progress attached directly to the floating stepper card (01 -> 02 -> 03 -> 04)
  const { scrollYProgress: stepScrollProgress } = useScroll({
    target: stepperCardRef,
    offset: ['start 92%', 'center 44%'],
  });
  const smoothStepProgress = useSpring(stepScrollProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.45,
  });
  const barScaleX = useTransform(smoothStepProgress, [0.05, 0.92], [0, 1], {
    clamp: true,
  });

  useMotionValueEvent(barScaleX, 'change', (v) => {
    const next = v < 0.25 ? 0 : v < 0.58 ? 1 : v < 0.88 ? 2 : 3;
    setActiveStep((prev) => (prev === next ? prev : next));
  });

  // Subtle slow scroll-parallax float for Part B's flowing white silk SVG artwork
  const { scrollYProgress: impactScroll } = useScroll({
    target: impactRef,
    offset: ['start end', 'end start'],
  });
  const silkY = useTransform(impactScroll, [0, 1], [-16, 16]);

  return (
    <div id="vision" className="relative w-full">
      {/* Part A: Seamlessly Blended Vision Section + Compact 4-Step Progressive Journey Stepper */}
      <section
        ref={visionRef}
        className="relative z-20 overflow-hidden bg-[#450512] py-20 sm:py-24 lg:py-28"
      >
        {/* Seamless Multi-Stop Vertical Tonal Blend (#450512 -> #FAF2EC -> #450512) */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'linear-gradient(180deg, #450512 0%, #6B162B 10%, #D9A7AF 20%, #FAF2EC 30%, #FAF2EC 70%, #D9A7AF 80%, #6B162B 90%, #450512 100%)',
          }}
          aria-hidden="true"
        />

        {/* Center Transparent Red Dokkhozatra Star Watermark (Upright, Grows & Shrinks on Scroll) */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center"
          aria-hidden="true"
        >
          <motion.img
            src="/images/dokkhozatra-star.png"
            alt=""
            aria-hidden="true"
            style={{ scale: centerLogoScale, opacity: centerLogoOpacity }}
            className="w-[260px] sm:w-[340px] lg:w-[400px] h-auto object-contain rotate-0 mix-blend-multiply drop-shadow-[0_0_24px_rgba(160,21,62,0.35)] select-none will-change-transform"
          />
        </div>

        {/* Left Scroll-Reactive Aesthetic Side Motif */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-[1] flex items-center"
          aria-hidden="true"
        >
          <motion.div
            style={{ scale: sideMotifScale, y: sideMotifY }}
            className="relative -left-12 sm:-left-6 w-44 sm:w-64 lg:w-72 will-change-transform"
          >
            <SideEditorialMotif />
          </motion.div>
        </div>

        {/* Right Scroll-Reactive Aesthetic Side Motif (Mirrored) */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-[1] flex items-center"
          aria-hidden="true"
        >
          <motion.div
            style={{ scale: sideMotifScale, y: sideMotifY }}
            className="relative -right-12 sm:-right-6 w-44 sm:w-64 lg:w-72 will-change-transform"
          >
            <SideEditorialMotif mirrored />
          </motion.div>
        </div>

        {/* Compact Centered Editorial Quote + Progressive Journey Stepper Card */}
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center py-6 sm:py-8">
          {/* Compact Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#450512]/[0.05] border border-[#B87D4B]/25 text-[10px] font-medium tracking-[0.22em] uppercase text-[#5C1A28]"
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#C48A55] shrink-0"
              aria-hidden="true"
            />
            <span>
              OUR VISION •{' '}
              <span className="font-bangla normal-case tracking-normal text-[11px] font-semibold">
                আজকের শিক্ষা, আগামীর সক্ষমতা
              </span>
            </span>
          </motion.div>

          {/* Compact Main Quote */}
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EDITORIAL_EASE }}
            className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.12] tracking-tight text-[#2D0811] mt-4"
          >
            “From Education to Skills, Skills to Employment, and Employment to{' '}
            <span className="italic font-medium text-[#A0153E]">Self-Reliance.</span>”
          </motion.h2>

          {/* Compact Bangla Motto */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.16, ease: EDITORIAL_EASE }}
            className="font-bangla text-sm sm:text-base text-[#4A1C26]/75 mt-3 font-medium max-w-xl mx-auto leading-relaxed"
          >
            “শিক্ষা থেকে দক্ষতা, দক্ষতা থেকে কর্মসংস্থান এবং কর্মসংস্থান থেকে আত্মনির্ভরশীলতা।”
          </motion.p>

          {/* Shortened Animated Vertical Connector Stem */}
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.18, ease: EDITORIAL_EASE }}
            className="mx-auto my-4 w-[1.5px] h-7 bg-gradient-to-b from-[#C48A55]/20 via-[#C48A55] to-[#F3CFA6] relative origin-top"
            aria-hidden="true"
          >
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#F3CFA6] shadow-[0_0_10px_rgba(243,207,166,0.95)]" />
          </motion.div>

          {/* Compact Dark Velvet Obsidian-Plum Floating 4-Step Journey Card */}
          <div
            ref={stepperCardRef}
            className="relative w-full max-w-2xl mx-auto rounded-[1.5rem] px-5 sm:px-8 py-6 sm:py-7 bg-gradient-to-br from-[#1C0E14] via-[#28111A] to-[#16090E] border border-[#E6C3A5]/25 shadow-[0_24px_60px_-16px_rgba(38,6,15,0.35)] overflow-hidden"
          >
            {/* Inner Top Shimmer Hairline */}
            <div
              className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#F3CFA6]/55 to-transparent"
              aria-hidden="true"
            />

            {/* Subtle Ambient Inner Gold Glow */}
            <div
              className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[340px] h-40 rounded-full bg-[radial-gradient(circle,rgba(229,179,132,0.16)_0%,transparent_72%)]"
              aria-hidden="true"
            />

            {/* Stepper Nodes + Horizontal Connecting Track */}
            <div className="relative">
              {/* Horizontal Connecting Track & Glowing Champagne-Gold Fill (Desktop sm+) */}
              <div
                className="hidden sm:block absolute top-6 sm:top-7 left-[12.5%] right-[12.5%] h-[2.5px] bg-[#FAF6F0]/[0.12] rounded-full overflow-hidden z-0"
                aria-hidden="true"
              >
                <motion.div
                  style={{ scaleX: barScaleX, transformOrigin: 'left' }}
                  className="h-full w-full bg-gradient-to-r from-[#C48A55] via-[#F3CFA6] to-[#FFF2E2] shadow-[0_0_16px_rgba(243,207,166,0.85)]"
                />
              </div>

              {/* 4 Compact Circular Icon Nodes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-3 relative z-10">
                {JOURNEY_STEPS.map((step, index) => {
                  const IconComponent = step.icon;
                  const isReached = activeStep >= index;
                  const isLeading = activeStep === index;

                  return (
                    <div
                      key={step.num}
                      className="flex flex-col items-center text-center"
                    >
                      {/* Compact Circular Icon Medallion */}
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full mx-auto flex items-center justify-center relative transition-all duration-500 ${
                          isReached
                            ? 'bg-gradient-to-br from-[#F6D7B8] via-[#D89B6C] to-[#9E4A3E] border border-[#FFF4E8]/80 text-[#1F0A10] scale-105 shadow-[0_0_24px_rgba(243,207,166,0.55)]'
                            : 'bg-[#FAF6F0]/[0.06] border border-[#FAF6F0]/15 text-[#FAF6F0]/35 scale-95'
                        }`}
                      >
                        {isLeading && (
                          <span
                            className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#F3CFA6]/45 animate-pulse"
                            aria-hidden="true"
                          />
                        )}
                        <IconComponent className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                      </div>

                      {/* Step Index Tag */}
                      <span
                        className={`text-[10px] font-semibold tracking-[0.22em] uppercase mt-3 transition-colors duration-500 ${
                          isReached ? 'text-[#F3CFA6]' : 'text-[#FAF6F0]/30'
                        }`}
                      >
                        {step.num}
                      </span>

                      {/* Step Title */}
                      <span
                        className={`font-['Cormorant_Garamond',serif] text-base sm:text-lg font-semibold mt-0.5 transition-colors duration-500 ${
                          isReached ? 'text-[#FFF8F2]' : 'text-[#FAF6F0]/40'
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Part B: PROVEN PURPOSE & IMPACT — Blended White-and-Burgundy Backdrop + One-by-One Blooming Circles (Unchanged) */}
      <section
        id="impact"
        ref={impactRef}
        className="relative overflow-hidden bg-gradient-to-b from-[#450512] via-[#5A0E22] to-[#6E182D] text-[#FAF6F0] pt-20 pb-28 md:pt-24 md:pb-36 scroll-mt-20"
      >
        {/* Blended White/Ivory Atmospheric Layers */}
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          {/* 1. Top Seamless Burgundy Blend */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#450512] via-[#450512]/50 to-transparent" />

          {/* 2. Soft Pearlescent White Mist Clouds */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_22%_58%,rgba(255,250,248,0.22)_0%,rgba(253,242,240,0.08)_48%,transparent_76%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_58%_48%_at_78%_48%,rgba(255,250,248,0.18)_0%,rgba(249,224,230,0.07)_50%,transparent_78%)]" />

          {/* 3. Flowing Translucent White Silk Wave & Architectural Arcs (Scroll-Parallax Float) */}
          <motion.svg
            style={{ y: silkY }}
            viewBox="0 0 1440 760"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-full will-change-transform"
          >
            <defs>
              <linearGradient id="whiteSilkGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,252,250,0.20)" />
                <stop offset="55%" stopColor="rgba(255,252,250,0.09)" />
                <stop offset="100%" stopColor="rgba(255,252,250,0.03)" />
              </linearGradient>
              <linearGradient id="whiteSilkGradAlt" x1="15%" y1="100%" x2="95%" y2="10%">
                <stop offset="0%" stopColor="rgba(255,252,250,0.16)" />
                <stop offset="60%" stopColor="rgba(253,242,240,0.07)" />
                <stop offset="100%" stopColor="rgba(255,252,250,0.02)" />
              </linearGradient>
            </defs>

            {/* Sweeping White Translucent Silk Curves */}
            <path
              d="M-60 660 C 260 540, 520 340, 860 360 C 1140 375, 1320 210, 1500 120 L 1500 760 L -60 760 Z"
              fill="url(#whiteSilkGrad)"
            />
            <path
              d="M-60 720 C 310 610, 610 470, 940 430 C 1200 398, 1360 300, 1500 220 L 1500 760 L -60 760 Z"
              fill="url(#whiteSilkGradAlt)"
            />

            {/* Three Delicate Thin White/Cream Concentric Orbital Arcs */}
            <ellipse
              cx="720"
              cy="430"
              rx="640"
              ry="220"
              stroke="#FFF8F6"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <ellipse
              cx="720"
              cy="430"
              rx="510"
              ry="165"
              stroke="#FFF8F6"
              strokeOpacity="0.12"
              strokeWidth="1"
              strokeDasharray="5 7"
            />
            <ellipse
              cx="720"
              cy="430"
              rx="380"
              ry="120"
              stroke="#FFF8F6"
              strokeOpacity="0.10"
              strokeWidth="1"
            />

            {/* Five Delicate White 4-Point Star Sparkles */}
            <path
              d="M190 250 L193 259 L202 262 L193 265 L190 274 L187 265 L178 262 L187 259 Z"
              fill="#FFF8F6"
              fillOpacity="0.45"
            />
            <path
              d="M1230 190 L1233 199 L1242 202 L1233 205 L1230 214 L1227 205 L1218 202 L1227 199 Z"
              fill="#FFF8F6"
              fillOpacity="0.45"
            />
            <path
              d="M1110 590 L1112 597 L1119 599 L1112 601 L1110 608 L1108 601 L1101 599 L1108 597 Z"
              fill="#FFF8F6"
              fillOpacity="0.45"
            />
            <path
              d="M310 610 L312 617 L319 619 L312 621 L310 628 L308 621 L301 619 L308 617 Z"
              fill="#FFF8F6"
              fillOpacity="0.45"
            />
            <path
              d="M720 155 L722 161 L728 163 L722 165 L720 171 L718 165 L712 163 L718 161 Z"
              fill="#FFF8F6"
              fillOpacity="0.45"
            />
          </motion.svg>

          {/* 4. Soft Blended Ivory-Blush Bottom Veil Bridging into How It Works */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#FAF2F0]/30 via-[#FFF8F6]/10 to-transparent" />
        </div>

        {/* Foreground Header */}
        <div className="relative z-10 text-center px-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#FAF6F0]/80">
            PROVEN PURPOSE &amp; IMPACT
          </p>
          <h3 className="font-['Cormorant_Garamond',serif] text-4xl sm:text-5xl md:text-[3.5rem] font-semibold text-[#FAF6F0] mt-3 tracking-tight leading-[1.08]">
            Education Built for Real{' '}
            <span className="italic font-normal text-[#F9B4C6]">Outcomes.</span>
          </h3>
        </div>

        {/* Sequential One-by-One Blooming 3-Circle Layout */}
        <div className="relative z-10 mt-16 max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center lg:justify-center gap-8 lg:gap-0 relative lg:min-h-[460px]">
            {IMPACT_BUBBLES.map((bubble, idx) => (
              <div
                key={bubble.id}
                className={`relative flex items-center justify-center transition-all ${bubble.wrapperOffset}`}
              >
                {/* Blooming White-Rose Halo Ripple Ring */}
                <motion.div
                  initial={{ scale: 0.55, opacity: 0 }}
                  whileInView={{
                    scale: [0.65, 1.12, 1.18],
                    opacity: [0, 0.7, 0],
                  }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{
                    duration: 1.05,
                    delay: 0.18 + idx * 0.26,
                    ease: EDITORIAL_EASE,
                  }}
                  className="pointer-events-none absolute -inset-3 rounded-full border border-[#FFF8F6]/55"
                  aria-hidden="true"
                />

                {/* Staggered Spring Bloom Circle */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.42, y: 48, filter: 'blur(8px)' }}
                  whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                  whileHover={{
                    scale: 1.04,
                    y: -6,
                    zIndex: 30,
                    transition: { type: 'spring', stiffness: 150, damping: 18 },
                  }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{
                    type: 'spring',
                    stiffness: 120,
                    damping: 16,
                    mass: 0.85,
                    delay: 0.12 + idx * 0.26,
                  }}
                  className={bubble.bubbleClass}
                >
                  {/* Staggered Inner Content Reveal */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.24 + idx * 0.26,
                      ease: EDITORIAL_EASE,
                    }}
                    className="flex flex-col items-center justify-center"
                  >
                    <span className={bubble.statClass}>{bubble.stat}</span>
                    <span className={bubble.labelClass}>{bubble.label}</span>
                    <p className={bubble.subtextClass}>{bubble.subtext}</p>
                  </motion.div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
