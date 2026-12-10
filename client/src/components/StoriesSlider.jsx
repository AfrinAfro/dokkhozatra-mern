import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EDITORIAL_EASE } from '../lib/motion.js';

// NOTE: These stories will be hydrated from MongoDB (GET /api/stories) in Step 8.
// TODO: Swap placeholder Unsplash avatar URLs with real learner & educator portraits.
const COMMUNITY_STORIES = [
  {
    id: 'story-1',
    category: 'TechBridge Cohort',
    quote:
      'Before TechBridge, I only knew how to browse on my phone. Within two weeks of practical sessions, I built my first structured resume, spreadsheet workflow, and digital portfolio.',
    name: 'Sadia Afrin',
    role: 'Undergraduate Student, Dhaka',
    // Replace with: '/images/hero/learner-sadia.jpg'
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'story-2',
    category: '3Zero Gathering',
    quote:
      'Listening to social-business pioneers and pitching our campus sustainability project side by side showed me that youth in Bangladesh do not have to wait until graduation to create impact.',
    name: 'Tanvir Ahmed',
    role: 'Youth Speaker & 3Zero Participant',
    // Replace with: '/images/hero/learner-tanvir.jpg'
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'story-3',
    category: 'Career Readiness',
    quote:
      'The Women Skill Track gave me more than technical tools—it gave me a room where practicing presentations, negotiating roles, and receiving honest feedback felt genuinely empowering.',
    name: 'Mehnaz Tabassum',
    role: 'Skill Development Fellow, Chattogram',
    // Replace with: '/images/hero/learner-mehnaz.jpg'
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'story-4',
    category: 'Teacher Training',
    quote:
      'Dokkhozatra’s educator workshop reshaped how I run my lectures. Replacing passive slides with live problem-solving exercises immediately doubled student participation in class.',
    name: 'Prof. Kamrul Hasan',
    role: 'College Lecturer, Rajshahi',
    // Replace with: '/images/hero/educator-kamrul.jpg'
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'story-5',
    category: 'Entrepreneurship',
    quote:
      'Our team arrived with a rough notebook idea and left with a validated service model, mentor check-ins, and our first five local clients within a single month.',
    name: 'Nafisa Chowdhury',
    role: 'Student Founder, Sylhet',
    // Replace with: '/images/hero/learner-nafisa.jpg'
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
];

const STAGE_SPARKLES = [
  { top: '20%', left: '10%', size: 13, color: '#A0153E', delay: 0 },
  { top: '28%', right: '11%', size: 12, color: '#FFFFFF', delay: 0.7 },
  { top: '66%', left: '7%', size: 10, color: '#FFFFFF', delay: 1.4 },
  { top: '74%', right: '9%', size: 14, color: '#A0153E', delay: 0.4 },
  { top: '42%', left: '18%', size: 9, color: '#A0153E', delay: 1.9 },
  { top: '52%', right: '17%', size: 10, color: '#FFFFFF', delay: 1.1 },
  { top: '16%', left: '54%', size: 9, color: '#A0153E', delay: 2.2 },
];

function getCardTransform(rel, isMobile) {
  if (rel === 0) {
    return { x: 0, z: 110, rotateY: 0, scale: 1, opacity: 1, zIndex: 30 };
  }
  const absRel = Math.abs(rel);
  if (absRel === 1) {
    return {
      x: rel * (isMobile ? 190 : 320),
      z: -75,
      rotateY: -rel * 44,
      scale: 0.83,
      opacity: 0.92,
      zIndex: 20,
    };
  }
  if (absRel === 2) {
    return {
      x: rel * (isMobile ? 270 : 485),
      z: -210,
      rotateY: -rel * 64,
      scale: 0.65,
      opacity: 0.55,
      zIndex: 10,
    };
  }
  return {
    x: Math.sign(rel) * 520,
    z: -320,
    rotateY: -Math.sign(rel) * 76,
    scale: 0.46,
    opacity: 0.18,
    zIndex: 5,
  };
}

export default function StoriesSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const storiesRef = useRef(null);
  const touchStartXRef = useRef(null);
  const len = COMMUNITY_STORIES.length;

  const { scrollYProgress } = useScroll({
    target: storiesRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    mass: 0.5,
  });
  const contentScale = useTransform(smoothScroll, [0, 0.55, 1], [1, 1, 0.95]);
  const contentOpacity = useTransform(smoothScroll, [0, 0.55, 1], [1, 1, 0.5]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + len) % len);
  }, [len]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % len);
  }, [len]);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (delta > 42) goPrev();
    else if (delta < -42) goNext();
  };

  return (
    <section
      ref={storiesRef}
      aria-label="Stories from Our Community"
      className="relative z-10 lg:h-[245vh] overflow-x-clip"
    >
      <div className="relative lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between py-10 sm:py-12 overflow-hidden bg-[#450512]">
      {/* Dynamic Red & White Blended Atmospheric Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* 1. Seamless Vertical Burgundy-to-Pearl-White Multi-Stop Blend */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #450512 0%, #6A1429 9%, #E6BCC4 19%, #FCF6F4 30%, #FAF0EE 70%, #E6BCC4 81%, #6A1429 91%, #450512 100%)',
          }}
        />

        {/* 2. Breathing Crimson & Pearl-White Aurora Orbs */}
        <motion.div
          animate={{ x: [-22, 22, -22], y: [-14, 14, -14], scale: [1, 1.08, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[18%] -left-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(160,21,62,0.20)_0%,rgba(225,29,72,0.08)_48%,transparent_76%)] will-change-transform"
        />
        <motion.div
          animate={{ x: [22, -22, 22], y: [14, -14, 14], scale: [1, 1.08, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[16%] -right-24 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(249,180,198,0.22)_46%,transparent_75%)] will-change-transform"
        />

        {/* 3. Architectural Red & White Orbital Rings + Corner Dot-Matrix SVG */}
        <svg
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <pattern
              id="storiesDotMatrix"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2.5" cy="2.5" r="1.5" fill="#A0153E" fillOpacity="0.14" />
            </pattern>
          </defs>

          {/* Subtle Corner Dot-Grid Accents */}
          <rect x="44" y="130" width="140" height="120" fill="url(#storiesDotMatrix)" />
          <rect x="1256" y="450" width="140" height="120" fill="url(#storiesDotMatrix)" />

          {/* Overlapping Crimson & White Orbital Rings Behind 3D Stage */}
          <ellipse
            cx="720"
            cy="390"
            rx="590"
            ry="175"
            stroke="#A0153E"
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
          <ellipse
            cx="720"
            cy="390"
            rx="470"
            ry="135"
            stroke="#FFFFFF"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          <ellipse
            cx="720"
            cy="390"
            rx="340"
            ry="96"
            stroke="#A0153E"
            strokeOpacity="0.12"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>

        {/* Twinkling Red & White 4-Point Star Sparkles */}
        {STAGE_SPARKLES.map((sp, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 24 24"
            fill="none"
            animate={{ opacity: [0.22, 0.8, 0.22], scale: [0.88, 1.12, 0.88] }}
            transition={{
              duration: 4 + (i % 3),
              delay: sp.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              top: sp.top,
              left: sp.left,
              right: sp.right,
              width: sp.size,
              height: sp.size,
            }}
            className="absolute"
          >
            <path
              d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z"
              fill={sp.color}
            />
          </motion.svg>
        ))}
      </div>

      {/* Foreground Content Wrapper with Subtle Receding Depth */}
      <motion.div
        style={{ scale: contentScale, opacity: contentOpacity }}
        className="relative z-10 w-full flex-1 flex flex-col justify-between will-change-transform origin-center"
      >
      {/* Centered Luxury Editorial Header */}
      <div className="relative z-20 pt-2 sm:pt-4 text-center max-w-3xl mx-auto px-4 mb-4 sm:mb-6">
        {/* Luminous Pearl-Ivory Radial Spotlight Behind Header Text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[520px] sm:w-[760px] h-[240px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,252,250,0.96)_0%,rgba(253,246,243,0.78)_48%,transparent_78%)] blur-md -z-10"
        />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-[#A0153E]/25 shadow-[0_6px_20px_-6px_rgba(45,4,13,0.18)] text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#7A0C28]">
          <span
            className="w-2 h-2 rounded-full bg-[#E11D48] shrink-0"
            aria-hidden="true"
          />
          <span>REAL VOICES &amp; OUTCOMES</span>
        </div>

        <h2 className="mt-3.5 font-['Cormorant_Garamond',serif] text-4xl sm:text-5xl lg:text-[3.65rem] font-bold leading-[1.08] tracking-tight">
          <span className="text-[#260209]">Stories from Our </span>
          <span className="italic font-semibold text-[#B80D38] drop-shadow-[0_2px_10px_rgba(255,255,255,0.85)]">
            Community.
          </span>
        </h2>

        <div
          aria-hidden="true"
          className="mx-auto mt-3 w-20 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#A0153E] to-transparent"
        />
      </div>

      {/* 3D Cylindrical / Coverflow Ring Carousel Stage */}
      <div
        tabIndex={0}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') goNext();
          if (e.key === 'ArrowLeft') goPrev();
        }}
        className="relative z-10 w-full max-w-6xl mx-auto h-[365px] sm:h-[395px] flex items-center justify-center [perspective:1400px] overflow-visible select-none focus:outline-none"
      >
        {/* Grounding Center Spotlight Floor Reflection Glow */}
        <div
          className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 w-[320px] sm:w-[420px] h-[64px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(160,21,62,0.28)_0%,transparent_72%)] blur-xl z-0"
          aria-hidden="true"
        />

        {COMMUNITY_STORIES.map((story, index) => {
          let rel = index - activeIndex;
          if (rel > len / 2) rel -= len;
          if (rel < -len / 2) rel += len;

          const transform = getCardTransform(rel, isMobile);
          const isActive = rel === 0;
          const isRedCard = index % 2 === 0;
          const stepNumber = String(index + 1).padStart(2, '0');

          return (
            <motion.article
              key={story.id}
              onClick={() => {
                if (!isActive) setActiveIndex(index);
              }}
              animate={{
                x: transform.x,
                z: transform.z,
                rotateY: transform.rotateY,
                scale: transform.scale,
                opacity: transform.opacity,
              }}
              transition={{
                type: 'spring',
                stiffness: 165,
                damping: 24,
                mass: 0.9,
              }}
              style={{
                zIndex: transform.zIndex,
                transformStyle: 'preserve-3d',
              }}
              className={`absolute w-[310px] sm:w-[430px] md:w-[470px] min-h-[310px] sm:min-h-[330px] rounded-[1.75rem] p-7 sm:p-8 flex flex-col justify-between overflow-hidden cursor-pointer will-change-transform ${
                isRedCard
                  ? `bg-gradient-to-br from-[#6E0B24] via-[#4D0516] to-[#32020D] text-[#FAF6F0] ${
                      isActive
                        ? 'border-2 border-[#FFF4F6]/75 shadow-[0_28px_70px_-14px_rgba(160,21,62,0.55),0_0_32px_rgba(249,180,198,0.4)]'
                        : 'border border-[#F9B4C6]/25 shadow-[0_20px_45px_rgba(30,2,10,0.35)]'
                    }`
                  : `bg-gradient-to-br from-[#FFFFFF] via-[#FFF9F8] to-[#FBECEF] text-[#3A0613] ${
                      isActive
                        ? 'border-2 border-[#C81649]/70 shadow-[0_28px_70px_-14px_rgba(160,21,62,0.38),0_0_28px_rgba(225,29,72,0.22)]'
                        : 'border border-[#A0153E]/20 shadow-[0_20px_45px_rgba(69,5,18,0.16)]'
                    }`
              }`}
            >
              {/* Subtle Inner Corner Sheen */}
              <div
                className={`pointer-events-none absolute inset-0 ${
                  isRedCard
                    ? 'bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_62%)]'
                    : 'bg-[radial-gradient(circle_at_top_right,rgba(160,21,62,0.10),transparent_62%)]'
                }`}
                aria-hidden="true"
              />

              {/* Oversized Background Quote Watermark */}
              <span
                className={`pointer-events-none absolute -top-2 right-5 font-['Cormorant_Garamond',serif] text-[8.5rem] leading-none select-none ${
                  isRedCard ? 'text-white/[0.07]' : 'text-[#A0153E]/[0.07]'
                }`}
                aria-hidden="true"
              >
                “
              </span>

              {/* Active Card Diagonal Glass Shimmer Sweep */}
              {isActive && (
                <motion.div
                  key={`shimmer-${activeIndex}`}
                  initial={{ x: '-160%', opacity: 0 }}
                  animate={{ x: '360%', opacity: [0, 0.85, 0] }}
                  transition={{ duration: 1.15, ease: EDITORIAL_EASE }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent z-20"
                  aria-hidden="true"
                />
              )}

              {/* Top Row: Category Pill + Italic Step Number */}
              <div className="relative z-10 flex items-center justify-between gap-3">
                <span
                  className={`rounded-full px-3.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] border ${
                    isRedCard
                      ? 'bg-white/[0.12] border-white/25 text-[#FFD9E2]'
                      : 'bg-[#A0153E]/10 border-[#A0153E]/25 text-[#A0153E]'
                  }`}
                >
                  {story.category}
                </span>

                <span
                  className={`font-['Cormorant_Garamond',serif] italic text-lg font-semibold ${
                    isRedCard ? 'text-[#F9B4C6]' : 'text-[#A0153E]/80'
                  }`}
                >
                  {stepNumber}
                </span>
              </div>

              {/* Middle Editorial Quote */}
              <p className="font-['Cormorant_Garamond',serif] text-xl sm:text-[1.42rem] leading-[1.45] font-medium my-5 relative z-10">
                “{story.quote}”
              </p>

              {/* Bottom Author Bar */}
              <div
                className={`relative z-10 flex items-center gap-3.5 pt-4 border-t ${
                  isRedCard ? 'border-white/15' : 'border-[#A0153E]/15'
                }`}
              >
                <img
                  src={story.avatar}
                  alt={story.name}
                  loading="lazy"
                  className={`w-11 h-11 rounded-full object-cover shrink-0 ring-2 ${
                    isRedCard ? 'ring-[#F9B4C6]/65' : 'ring-[#A0153E]/45'
                  }`}
                />
                <div className="min-w-0">
                  <p
                    className={`text-sm font-semibold truncate ${
                      isRedCard ? 'text-[#FAF6F0]' : 'text-[#3A0613]'
                    }`}
                  >
                    {story.name}
                  </p>
                  <p
                    className={`text-xs truncate ${
                      isRedCard ? 'text-[#F9B4C6]/85' : 'text-[#63424C]'
                    }`}
                  >
                    {story.role}
                  </p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Centered Bottom Navigation Pills & Pagination Dots */}
      <div className="relative z-20 flex flex-col items-center gap-3.5 mt-5 sm:mt-7">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous community story"
            className="w-14 h-10 rounded-full flex items-center justify-center bg-white/90 border border-[#A0153E]/25 text-[#450512] shadow-md hover:bg-[#A0153E] hover:text-white hover:border-[#A0153E] transition-all duration-300 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next community story"
            className="w-14 h-10 rounded-full flex items-center justify-center bg-gradient-to-r from-[#A0153E] to-[#D11A4E] text-white shadow-[0_10px_25px_rgba(160,21,62,0.38)] hover:brightness-110 transition-all duration-300 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Clickable Crimson / Pearl Pagination Dots */}
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Community story pagination"
        >
          {COMMUNITY_STORIES.map((story, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={story.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`View story ${idx + 1}: ${story.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A0153E] ${
                  isCurrent
                    ? 'w-7 bg-[#A0153E]'
                    : 'w-2 bg-[#A0153E]/25 hover:bg-[#A0153E]/55'
                }`}
              />
            );
          })}
        </div>
      </div>
      </motion.div>
      </div>
    </section>
  );
}
