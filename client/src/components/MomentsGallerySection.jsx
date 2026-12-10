import { motion } from 'framer-motion';
import { EDITORIAL_EASE } from '../lib/motion.js';

const momentSrc = (file) => `/images/moments/${encodeURIComponent(file)}`;
const FALLBACK_MOMENT_SRC =
  '/images/moments/481210762_1167873268018559_1631439920350228360_n.jpg';

// All 17 real local Dokkhozatra photos distributed across Row 1 (9) and Row 2 (8)
const ROW_ONE_PHOTOS = [
  {
    id: 'r1-1',
    tag: 'Dokkhozatra Moment',
    caption: 'Community Gathering',
    image: momentSrc('481210762_1167873268018559_1631439920350228360_n.jpg'),
  },
  {
    id: 'r1-2',
    tag: 'Practical Learning',
    caption: 'Hands-On Session',
    image: momentSrc('687040726_1507210381063074_3083916529736286470_n.jpg'),
  },
  {
    id: 'r1-3',
    tag: 'Campus Workshop',
    caption: 'Interactive Youth Lab',
    image: momentSrc('688433494_1507210294396416_9137513445024117189_n.jpg'),
  },
  {
    id: 'r1-4',
    tag: 'Youth Leadership',
    caption: 'Student Cohort Showcase',
    image: momentSrc('730608059_887565340439321_3042261076457051558_n.jpg'),
  },
  {
    id: 'r1-5',
    tag: 'Skill Building',
    caption: 'Applied Learning Track',
    image: momentSrc('730694944_1657775728669732_3013470083973462032_n.jpg'),
  },
  {
    id: 'r1-6',
    tag: 'Community',
    caption: 'Youth Collaboration',
    image: momentSrc('730890689_1681250769823973_5558971684911868650_n.jpg'),
  },
  {
    id: 'r1-7',
    tag: 'Dokkhozatra Moment',
    caption: 'Practical Education Drive',
    image: momentSrc('732441729_1787670159253657_556543379048855087_n.png'),
  },
  {
    id: 'r1-8',
    tag: 'Mentorship',
    caption: 'Peer & Mentor Exchange',
    image: momentSrc('734094348_27537444029229360_2099987802200913574_n.png'),
  },
  {
    id: 'r1-9',
    tag: 'Future Leaders',
    caption: 'Dokkhozatra Vision Moment',
    image: '/images/moments/dokkhozatra-vision-moment.png',
  },
];

const ROW_TWO_PHOTOS = [
  {
    id: 'r2-1',
    tag: 'Campus Workshop',
    caption: 'Engaged Learners in Action',
    image: momentSrc('IMG_5776.jpeg'),
  },
  {
    id: 'r2-2',
    tag: 'Practical Learning',
    caption: 'Real-World Capability Lab',
    image: momentSrc('IMG_5800.jpeg'),
  },
  {
    id: 'r2-3',
    tag: 'Youth Leadership',
    caption: 'Community Gathering',
    image: momentSrc('IMG_5914 (1).jpeg'),
  },
  {
    id: 'r2-4',
    tag: 'Dokkhozatra Moment',
    caption: 'Evening Session Highlights',
    image: momentSrc('WhatsApp Image 2026-04-29 at 10.30.11 PM.jpeg'),
  },
  {
    id: 'r2-5',
    tag: 'Community Gathering',
    caption: 'Youth Network Meetup',
    image: momentSrc('WhatsApp Image 2026-04-29 at 7.24.45 PM (2).jpeg'),
  },
  {
    id: 'r2-6',
    tag: 'Skill Track',
    caption: 'Collaborative Team Activity',
    image: momentSrc('WhatsApp Image 2026-04-29 at 7.24.45 PM (7).jpeg'),
  },
  {
    id: 'r2-7',
    tag: 'Practical Learning',
    caption: 'Interactive Workshop Moments',
    image: momentSrc('WhatsApp Image 2026-04-30 at 1.37.58 PM (1).jpeg'),
  },
  {
    id: 'r2-8',
    tag: 'Dokkhozatra Moment',
    caption: 'Shaping Tomorrow’s Leaders',
    image: momentSrc('WhatsApp Image 2026-04-30 at 1.37.58 PM (2).jpeg'),
  },
];

function PhotoTrack({ photos, ariaHidden = false }) {
  return (
    <div
      className="flex shrink-0 items-center gap-4 sm:gap-5 pr-4 sm:pr-5"
      aria-hidden={ariaHidden}
    >
      {photos.map((item) => (
        <figure
          key={item.id}
          className="group relative shrink-0 w-[260px] sm:w-[320px] lg:w-[360px] aspect-[16/10] rounded-2xl overflow-hidden border border-[#450512]/10 bg-[#450512] shadow-[0_14px_36px_-14px_rgba(69,5,18,0.22)]"
        >
          <img
            src={item.image}
            alt={item.caption}
            loading="lazy"
            onError={(e) => {
              if (e.currentTarget.src !== window.location.origin + FALLBACK_MOMENT_SRC) {
                e.currentTarget.src = FALLBACK_MOMENT_SRC;
              }
            }}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105 select-none"
          />

          {/* Subtle Warm Burgundy Hover Overlay + Caption */}
          <figcaption className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#450512]/85 via-[#450512]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-5">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFD9E2]">
              {item.tag}
            </span>
            <span className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-medium text-[#FAF6F0] leading-snug mt-1.5">
              {item.caption}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function MomentsGallerySection() {
  return (
    <section
      aria-label="Dokkhozatra Moments Photo Gallery"
      className="relative z-20 py-20 sm:py-24 lg:py-28 overflow-hidden bg-gradient-to-b from-[#FDF8F6] via-[#FAF0ED] to-[#FDF8F6]"
    >
      {/* Subtle Ambient Background Depth */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_20%_30%,rgba(160,21,62,0.07)_0%,transparent_72%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_80%_75%,rgba(225,29,72,0.06)_0%,transparent_72%)]" />
      </div>

      {/* Centered Editorial Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center mb-12 sm:mb-14"
      >
        <h2 className="font-['Cormorant_Garamond',serif] text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.08] tracking-tight text-[#3A0613] mt-0">
          Every Moment{' '}
          <span className="italic font-medium text-[#A0153E]">Creates</span> A{' '}
          <span className="italic font-medium text-[#A0153E]">Future.</span>
        </h2>

        <p className="text-sm sm:text-base lg:text-[1.05rem] leading-relaxed text-[#4A1C26]/75 mt-4 max-w-2xl mx-auto">
          Thousands of students, unforgettable experiences, practical learning, and moments that
          shape tomorrow&apos;s leaders.
        </p>
      </motion.div>

      {/* Full-Width Dual-Row Opposing Infinite Photo Marquee */}
      <div className="relative z-10 w-full space-y-5 sm:space-y-6">
        {/* Left & Right Feathered Edge Masks */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 lg:w-40 z-20 bg-gradient-to-r from-[#FDF8F6] via-[#FDF8F6]/70 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 lg:w-40 z-20 bg-gradient-to-l from-[#FDF8F6] via-[#FDF8F6]/70 to-transparent"
          aria-hidden="true"
        />

        {/* Row 1 — Smooth Leftward Drift (Pauses on Hover) */}
        <div className="marquee-group w-full overflow-hidden">
          <div className="animate-editorial-marquee [animation-duration:46s]">
            <PhotoTrack photos={ROW_ONE_PHOTOS} />
            <PhotoTrack photos={ROW_ONE_PHOTOS} ariaHidden />
          </div>
        </div>

        {/* Row 2 — Smooth Opposing Rightward Drift (Pauses on Hover) */}
        <div className="marquee-group w-full overflow-hidden">
          <div className="animate-editorial-marquee-reverse [animation-duration:50s]">
            <PhotoTrack photos={ROW_TWO_PHOTOS} />
            <PhotoTrack photos={ROW_TWO_PHOTOS} ariaHidden />
          </div>
        </div>
      </div>
    </section>
  );
}
