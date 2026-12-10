import { useRef, useState, useEffect } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  animate,
} from 'framer-motion';
import { Star, UserPlus, Award, BookOpen } from 'lucide-react';
import { EDITORIAL_EASE } from '../lib/motion.js';

const EDGE_GLINTS = [
  { top: '18%', left: '7%', size: 12, color: '#F7D9C4', delay: 0 },
  { top: '72%', left: '4%', size: 9, color: '#F9B4C6', delay: 1.1 },
  { top: '26%', left: '22%', size: 8, color: '#F7D9C4', delay: 2.0 },
  { top: '78%', right: '8%', size: 13, color: '#F7D9C4', delay: 0.7 },
  { top: '34%', right: '15%', size: 9, color: '#F9B4C6', delay: 1.6 },
  { top: '62%', right: '4%', size: 10, color: '#F7D9C4', delay: 2.4 },
];

const LEARNER_SPARKLES = [
  { top: '-10px', left: '14%', size: 4, delay: 0 },
  { top: '6px', right: '14%', size: 3.5, delay: 0.6 },
  { top: '38%', left: '8%', size: 3, delay: 1.2 },
  { top: '42%', right: '10%', size: 4, delay: 1.8 },
  { bottom: '-6px', left: '24%', size: 3.5, delay: 0.9 },
  { bottom: '-4px', right: '22%', size: 3, delay: 1.5 },
];

function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.35 });
  const motionVal = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      motionVal.set(0);
      setDisplayValue(0);
      const controls = animate(motionVal, target, {
        duration: 2.1,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          setDisplayValue(Math.round(latest));
        },
      });
      return () => controls.stop();
    } else {
      motionVal.set(0);
      setDisplayValue(0);
    }
  }, [isInView, target, motionVal]);

  return (
    <span
      ref={ref}
      className="font-['Cormorant_Garamond',serif] text-5xl sm:text-6xl xl:text-[4.35rem] font-semibold leading-none tracking-tight bg-gradient-to-b from-[#FFF8EE] via-[#F5D3BC] to-[#D49178] bg-clip-text text-transparent drop-shadow-[0_6px_26px_rgba(245,211,188,0.28)] tabular-nums inline-block"
    >
      {displayValue}
      {suffix}
    </span>
  );
}

const HALO_CLASS =
  'w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-[#FAF6F0]/[0.07] border border-[#F7D9C4]/25 shadow-[0_0_32px_rgba(247,217,196,0.28)] mb-6 relative transition-transform duration-500 ease-editorial group-hover:scale-105';

export default function CollaborationsMarquee() {
  return (
    <section
      aria-label="Dokkhozatra Impact Highlights"
      className="relative z-20 py-20 sm:py-24 lg:py-28 overflow-hidden bg-gradient-to-b from-[#2B020A] via-[#560C1E] to-[#450512]"
    >
      {/* Dynamic Ambient Glow & Editorial Accent Layers */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Center-Left Warm Rose-Copper Breathing Luminescence Orb */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.8, 0.55] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_30%_50%,rgba(196,68,94,0.34)_0%,rgba(128,20,44,0.16)_50%,transparent_78%)] will-change-transform"
        />

        {/* Center-Right Warm Champagne-Amber Breathing Luminescence Orb */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.8, 0.55] }}
          transition={{
            duration: 8,
            delay: 1.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_72%_48%,rgba(235,168,125,0.22)_0%,rgba(160,21,62,0.14)_52%,transparent_78%)] will-change-transform"
        />

        {/* Subtle Floating Line-Art Graduation Cap Accent (Upper-Right Edge) */}
        <motion.svg
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          viewBox="0 0 120 120"
          fill="none"
          className="hidden md:block absolute top-8 right-10 lg:right-16 w-28 h-28 opacity-[0.14]"
        >
          <path
            d="M60 26L14 48L60 70L106 48L60 26Z"
            stroke="#F7D9C4"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M32 57V79C32 85 45 92 60 92C75 92 88 85 88 79V57"
            stroke="#F7D9C4"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M100 51V77"
            stroke="#F9B4C6"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="100" cy="81" r="3" stroke="#F9B4C6" strokeWidth="1.5" />
        </motion.svg>

        {/* Subtle Twinkling 4-Point Star Glints Near Edges */}
        {EDGE_GLINTS.map((glint, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 24 24"
            fill="none"
            animate={{ opacity: [0.25, 0.85, 0.25], scale: [0.9, 1.12, 0.9] }}
            transition={{
              duration: 4.5 + (i % 3),
              delay: glint.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              top: glint.top,
              left: glint.left,
              right: glint.right,
              width: glint.size,
              height: glint.size,
            }}
            className="absolute"
          >
            <path
              d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
              fill={glint.color}
            />
          </motion.svg>
        ))}

        {/* Top & Bottom Feathered Fade Masks for 100% Seamless Section Blending */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#2B020A] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#450512] to-transparent" />
      </div>

      {/* Refined Top Header */}
      <div className="relative z-10 text-center mb-12 sm:mb-14 px-4">
        <p className="text-sm sm:text-base font-medium tracking-[0.04em] text-[#FAF6F0]/85">
          Trusted across campuses, youth gatherings &amp; impact initiatives
        </p>
        <div
          className="w-36 h-[1px] mx-auto mt-3 bg-gradient-to-r from-transparent via-[#F7D9C4]/45 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* 4-Column Luxury Animated Stats Grid */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#F7D9C4]/[0.12]">
          {/* Column 1 — 12K+ (Learners & Counting) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0, ease: EDITORIAL_EASE }}
            className="flex flex-col items-center text-center px-6 py-8 lg:py-4 relative group"
          >
            <div className={HALO_CLASS}>
              <Star
                className="w-6 h-6 text-[#F7D9C4] stroke-[1.4]"
                aria-hidden="true"
              />
            </div>

            <div className="relative inline-flex items-center justify-center px-4">
              {/* Subtle Floating Champagne-Gold Sparkle Dots Around 12K+ */}
              {LEARNER_SPARKLES.map((dot, idx) => (
                <motion.span
                  key={idx}
                  animate={{ y: [0, -10, 0], opacity: [0.3, 0.9, 0.3] }}
                  transition={{
                    duration: 3.4 + (idx % 3) * 0.6,
                    delay: dot.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    top: dot.top,
                    bottom: dot.bottom,
                    left: dot.left,
                    right: dot.right,
                    width: dot.size,
                    height: dot.size,
                  }}
                  className="pointer-events-none absolute rounded-full bg-[#F7D9C4] shadow-[0_0_8px_rgba(247,217,196,0.9)]"
                  aria-hidden="true"
                />
              ))}

              <AnimatedCounter target={12} suffix="K+" />
            </div>

            <p className="font-['Cormorant_Garamond',serif] italic text-lg sm:text-xl text-[#FAF6F0]/85 tracking-[0.02em] mt-3.5">
              Learners &amp; Counting
            </p>
          </motion.div>

          {/* Column 2 — 150+ (Mentors & Resources) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EDITORIAL_EASE }}
            className="flex flex-col items-center text-center px-6 py-8 lg:py-4 relative group"
          >
            <div className={HALO_CLASS}>
              <UserPlus
                className="w-6 h-6 text-[#F9B4C6] stroke-[1.4]"
                aria-hidden="true"
              />
            </div>

            <AnimatedCounter target={150} suffix="+" />

            <p className="font-['Cormorant_Garamond',serif] italic text-lg sm:text-xl text-[#FAF6F0]/85 tracking-[0.02em] mt-3.5">
              Mentors &amp; Resources
            </p>
          </motion.div>

          {/* Column 3 — 100% (Mission Driven) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.24, ease: EDITORIAL_EASE }}
            className="flex flex-col items-center text-center px-6 py-8 lg:py-4 relative group"
          >
            <div className={HALO_CLASS}>
              <Award
                className="w-6 h-6 text-[#F7D9C4] stroke-[1.4]"
                aria-hidden="true"
              />
            </div>

            <AnimatedCounter target={100} suffix="%" />

            <p className="font-['Cormorant_Garamond',serif] italic text-lg sm:text-xl text-[#FAF6F0]/85 tracking-[0.02em] mt-3.5">
              Mission Driven
            </p>
          </motion.div>

          {/* Column 4 — Accessible Learning (for Everyone) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.36, ease: EDITORIAL_EASE }}
            className="flex flex-col items-center text-center px-6 py-8 lg:py-4 relative group"
          >
            <div className={HALO_CLASS}>
              <BookOpen
                className="w-6 h-6 text-[#F7D9C4] stroke-[1.4]"
                aria-hidden="true"
              />
              <Star
                className="w-3 h-3 text-[#F9B4C6] fill-[#F9B4C6]/70 absolute top-2.5 right-2.5"
                aria-hidden="true"
              />
            </div>

            <div className="overflow-hidden">
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.35 }}
                transition={{ duration: 0.85, delay: 0.2, ease: EDITORIAL_EASE }}
                className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl xl:text-[2.6rem] font-semibold leading-[1.08] tracking-tight bg-gradient-to-b from-[#FFF8EE] via-[#F7DBC7] to-[#E2A992] bg-clip-text text-transparent drop-shadow-[0_6px_26px_rgba(245,211,188,0.24)]"
              >
                Accessible
                <br />
                Learning
              </motion.div>
            </div>

            <p className="font-['Cormorant_Garamond',serif] italic text-lg sm:text-xl text-[#FAF6F0]/85 tracking-[0.02em] mt-3.5">
              for Everyone
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
