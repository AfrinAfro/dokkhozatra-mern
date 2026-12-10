import { useRef } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const TEAM_MEMBERS = [
  {
    name: 'Mumtahina Nuha',
    designation: 'Founder & CEO',
    tag: 'Vision & Strategy',
    image: '/images/team/nuha.png',
  },
  {
    name: 'Shahriar Ahmed Mridul',
    designation: 'Co-Founder & Managing Director',
    tag: 'Growth & Innovation',
    image: '/images/team/mridul.png',
  },
  {
    name: 'Afshana Antor',
    designation: 'Co-Founder & COO',
    tag: 'Operations Excellence',
    image: '/images/team/afsana.png',
  },
];

export default function TeamSection() {
  const sectionRef = useRef(null);
  const teamRef = useRef(null);
  const isInView = useInView(teamRef, { amount: 0.08, once: false });

  // Scroll-reactive multi-directional transforms for the large background circles
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    mass: 0.5,
  });

  const circleOneY = useTransform(smoothScroll, [0, 1], [-90, 90]);
  const circleOneX = useTransform(smoothScroll, [0, 1], [-35, 45]);
  const circleTwoY = useTransform(smoothScroll, [0, 1], [100, -100]);
  const circleTwoX = useTransform(smoothScroll, [0, 1], [40, -40]);
  const ringRotate = useTransform(smoothScroll, [0, 1], [-18, 18]);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 lg:-mt-[95vh] pt-12 sm:pt-14 lg:pt-16 pb-20 sm:pb-24 overflow-hidden rounded-t-[2.25rem] sm:rounded-t-[3rem] lg:rounded-t-[3.5rem] border-t border-[#A0153E]/25 shadow-[0_-32px_90px_rgba(25,2,10,0.45)] bg-gradient-to-b from-[#FAF2EE] via-[#FDF7F4] to-[#F7EAE6] text-[#450512]"
    >
      {/* Delicate Luminous Rose-Crimson Highlight Along Curved Top Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-12 sm:inset-x-24 h-[1.5px] bg-gradient-to-r from-transparent via-[#A0153E]/50 to-transparent z-30"
      />
      {/* Large Scroll-Reactive Sculpted Crimson-Rose & Champagne-Gold Circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* 1. Giant Upper-Left Soft Rose-Crimson Circle + Nested Offset Ring */}
        <motion.div
          style={{ x: circleOneX, y: circleOneY }}
          className="absolute -top-24 -left-24 sm:-left-12 will-change-transform flex items-center justify-center"
        >
          <div className="relative w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] lg:w-[560px] lg:h-[560px] rounded-full bg-gradient-to-br from-[#A0153E]/[0.13] via-[#E11D48]/[0.07] to-transparent">
            <div className="absolute -top-5 -left-5 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] lg:w-[600px] lg:h-[600px] rounded-full border border-[#A0153E]/[0.15]" />
          </div>
        </motion.div>

        {/* 2. Giant Lower-Right Warm Champagne-Gold & Blush Circle + Offset Concentric Ring */}
        <motion.div
          style={{ x: circleTwoX, y: circleTwoY }}
          className="absolute -bottom-28 -right-24 sm:-right-10 will-change-transform flex items-center justify-center"
        >
          <div className="relative w-[360px] h-[360px] sm:w-[500px] sm:h-[500px] lg:w-[580px] lg:h-[580px] rounded-full bg-gradient-to-tl from-[#C48A55]/[0.15] via-[#E8B892]/[0.08] to-transparent">
            <div className="absolute -bottom-6 -right-6 w-[400px] h-[400px] sm:w-[545px] sm:h-[545px] lg:w-[625px] lg:h-[625px] rounded-full border border-[#B87D4B]/20" />
          </div>
        </motion.div>

        {/* 3. Center-Spanning Delicate Orbital Ring & Floating Accent Spheres */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            style={{ rotate: ringRotate }}
            className="relative w-[680px] sm:w-[920px] h-[340px] sm:h-[440px] rounded-full border border-[#A0153E]/[0.12] will-change-transform"
          >
            {/* Floating Crimson Sphere on Upper-Left Perimeter */}
            <span className="absolute top-[14%] left-[12%] w-4 h-4 rounded-full bg-[#A0153E]/30 backdrop-blur-sm shadow-[0_0_16px_rgba(160,21,62,0.22)]" />
            {/* Floating Champagne-Gold Sphere on Lower-Right Perimeter */}
            <span className="absolute bottom-[12%] right-[14%] w-6 h-6 rounded-full bg-[#C48A55]/25 backdrop-blur-sm border border-[#B87D4B]/25 shadow-[0_0_18px_rgba(196,138,85,0.2)]" />
          </motion.div>
        </div>
      </div>

      {/* Centered Editorial Header */}
      <div className="relative z-10 max-w-3xl mx-auto text-center px-6 mb-14 sm:mb-16">
        <div className="inline-flex items-center justify-center gap-2.5">
          <span
            className="h-2 w-2 rounded-full bg-[#C80A28] shrink-0"
            aria-hidden="true"
          />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A0153E]">
            LEADERSHIP &amp; CORE TEAM
          </span>
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#450512] leading-[1.08] flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 mt-3">
          <span>The Visionaries Behind</span>
          <img
            src="/images/dokkhozatra-bangla-dark.png"
            alt="দক্ষযাত্রা"
            className="inline-block h-11 sm:h-14 md:h-[4.25rem] w-auto object-contain select-none -translate-y-1"
          />
        </h2>

        <p className="text-[#63424C] text-base mt-4 max-w-xl mx-auto leading-relaxed">
          A youth-driven team of educators, builders, and organizers committed to turning academic
          potential into practical capability across Bangladesh.
        </p>
      </div>

      {/* 3-Column Borderless Sculpted Portrait Showcase */}
      <div
        ref={teamRef}
        className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-14 max-w-5xl mx-auto px-4 sm:px-6 items-end group/trio"
      >
        {TEAM_MEMBERS.map((member, index) => (
          <article
            key={member.name}
            className="flex flex-col items-center text-center relative group transition-opacity duration-500 md:group-hover/trio:opacity-[0.65] md:hover:!opacity-100"
          >
            {/* Sculpted Arch-Halo Portrait Stage */}
            <div className="relative w-[240px] sm:w-[265px] h-[300px] sm:h-[330px] flex items-end justify-center">
              {/* 1. Expanding Bloom Ripple Ring on Entry */}
              <motion.div
                aria-hidden="true"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={
                  isInView
                    ? { scale: [0.8, 1.12], opacity: [0, 0.65, 0] }
                    : { scale: 0.8, opacity: 0 }
                }
                transition={{
                  duration: 0.65,
                  delay: 0.05 + index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none absolute inset-x-1 bottom-2 top-5 rounded-t-full rounded-b-[45%] border border-[#A0153E]/[0.45]"
              />

              {/* 2. Organic Sculpted Crimson-Blush Arch Aura (Spring Bloom) */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.72, y: 24 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1, y: 0 }
                    : { opacity: 0, scale: 0.72, y: 24 }
                }
                transition={{
                  type: 'spring',
                  stiffness: 150,
                  damping: 20,
                  delay: index * 0.12,
                }}
                className="pointer-events-none absolute inset-0"
              >
                {/* Translucent curved dome/arch backdrop */}
                <div className="absolute inset-x-3 bottom-4 top-8 rounded-t-full rounded-b-[45%] bg-gradient-to-b from-[#A0153E]/[0.16] via-[#F2C6D0]/[0.35] to-transparent transition-all duration-500 group-hover:from-[#A0153E]/[0.26] group-hover:via-[#E11D48]/[0.18]" />

                {/* Offset razor-thin editorial concentric arch ring */}
                <div className="absolute inset-x-1 bottom-2 top-5 rounded-t-full rounded-b-[45%] border border-[#A0153E]/25 transition-all duration-500 group-hover:scale-[1.03] group-hover:border-[#A0153E]/[0.55]" />

                {/* Warm crimson radial spotlight glow directly behind shoulders */}
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(160,21,62,0.22)_0%,transparent_72%)] blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>

              {/* 3. Seamlessly Blended Portrait (Blur-to-Sharp Glide) */}
              <motion.div
                initial={{ opacity: 0, y: 38, scale: 0.94, filter: 'blur(6px)' }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
                    : { opacity: 0, y: 38, scale: 0.94, filter: 'blur(6px)' }
                }
                transition={{
                  duration: 0.55,
                  delay: 0.06 + index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10 w-full h-full flex items-end justify-center overflow-hidden rounded-t-full"
              >
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.designation}`}
                  loading="lazy"
                  className="w-[92%] h-[96%] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to bottom, black 0%, black 70%, transparent 100%)',
                    maskImage:
                      'linear-gradient(to bottom, black 0%, black 70%, transparent 100%)',
                  }}
                />
              </motion.div>

              {/* Soft matching bottom mist veil */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FDF7F4] via-[#FDF7F4]/70 to-transparent z-20"
              />
            </div>

            {/* 4. Clean Editorial Nameplate & Focus Pill Below Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{
                duration: 0.5,
                delay: 0.14 + index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-20 -mt-3 flex flex-col items-center"
            >
              {/* Delicate expanding crimson-gold accent hairline */}
              <span
                aria-hidden="true"
                className="w-12 h-[1.5px] bg-gradient-to-r from-transparent via-[#A0153E]/70 to-transparent mb-3.5 group-hover:w-20 transition-all duration-500"
              />

              <h3 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-[1.85rem] font-semibold leading-tight text-[#3A0613] tracking-tight">
                {member.name}
              </h3>

              <p className="text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase text-[#A0153E] mt-1.5">
                {member.designation}
              </p>

              <span className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/75 backdrop-blur-sm border border-[#A0153E]/[0.18] text-[11px] font-medium tracking-[0.04em] text-[#4A1C26]/[0.85] shadow-[0_6px_18px_-8px_rgba(69,5,18,0.14)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48]" aria-hidden="true" />
                {member.tag}
              </span>
            </motion.div>
          </article>
        ))}
      </div>
    </section>
  );
}
