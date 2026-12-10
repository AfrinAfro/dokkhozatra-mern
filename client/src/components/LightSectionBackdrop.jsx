import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export default function LightSectionBackdrop({ containerRef }) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    restDelta: 0.001,
  });

  // Bell-curve breathing motion: grows smoothly entering the section, returns smoothly when scrolling past
  const leftCircleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.9, 1.25, 0.9]);
  const leftCircleX = useTransform(smoothProgress, [0, 0.5, 1], [-20, 18, -20]);
  const leftCircleY = useTransform(smoothProgress, [0, 0.5, 1], [-14, 16, -14]);

  const rightCircleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.9, 1.28, 0.9]);
  const rightCircleX = useTransform(smoothProgress, [0, 0.5, 1], [20, -18, 20]);
  const rightCircleY = useTransform(smoothProgress, [0, 0.5, 1], [16, -16, 16]);
  const ringRotate = useTransform(smoothProgress, [0, 0.5, 1], [0, 24, 0]);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    >
      {/* Viewport-Locked Sticky Frame so all 4 corner illustrations remain visible at 100% zoom */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#FDF8F6]">
        {/* Full-Viewport Illustrated Background Layer */}
        <img
          src="/images/light-section-bg.jpeg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover md:object-fill select-none"
        />

        {/* Subtle Top & Bottom Vertical Edge Fades */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#FDF8F6]/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FDF8F6]/60 to-transparent" />

        {/* Top-Left Concentric Round Shape (Scroll-Reactive, mix-blend-multiply) */}
        <motion.div
          style={{
            scale: leftCircleScale,
            x: leftCircleX,
            y: leftCircleY,
          }}
          className="absolute -top-20 -left-20 md:-top-24 md:-left-24 mix-blend-multiply opacity-85 will-change-transform"
        >
          <div className="w-72 h-72 md:w-[340px] md:h-[340px] rounded-full border border-[#A0153E]/40 flex items-center justify-center">
            <div className="w-56 h-56 md:w-[270px] md:h-[270px] rounded-full bg-[#E8BCC4]/60 flex items-center justify-center">
              <div className="w-40 h-40 md:w-[190px] md:h-[190px] rounded-full bg-[#B5485E]/75" />
            </div>
          </div>
        </motion.div>

        {/* Bottom-Right Concentric Round Shape (Scroll-Reactive, mix-blend-multiply) */}
        <motion.div
          style={{
            scale: rightCircleScale,
            x: rightCircleX,
            y: rightCircleY,
            rotate: ringRotate,
          }}
          className="absolute -bottom-24 -right-20 md:-bottom-28 md:-right-24 mix-blend-multiply opacity-80 will-change-transform"
        >
          <div className="w-80 h-80 md:w-[390px] md:h-[390px] rounded-full bg-[#F1D4DA]/65 border border-[#A0153E]/25 flex items-center justify-center">
            <div className="w-56 h-56 md:w-[270px] md:h-[270px] rounded-full bg-[#C45B70]/65" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
