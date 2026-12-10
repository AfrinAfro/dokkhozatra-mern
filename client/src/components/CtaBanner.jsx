import { motion } from 'framer-motion';
import { EDITORIAL_EASE } from '../lib/motion.js';

const COLLABORATION_AREAS = [
  'Partnerships',
  'Corporate Collaboration',
  'Education & Training',
  'Campus Workshops',
  'Social Initiatives',
  'Institutional Collaboration',
];

export default function CtaBanner({ onOpenModal }) {
  return (
    <section
      id="partner"
      className="relative z-10 w-full bg-transparent pt-8 pb-24 md:pb-32 px-6 scroll-mt-20"
    >
      <motion.div
        id="join"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="max-w-6xl mx-auto bg-[#450512] text-[#FAF6F0] rounded-[2rem] md:rounded-[2.75rem] p-8 sm:p-12 md:p-16 lg:p-20 relative overflow-hidden border border-[#FAF6F0]/10"
      >
        {/* Subtle Architectural Grid Overlay */}
        <div
          className="pointer-events-none absolute inset-0 editorial-grid-dark opacity-70"
          aria-hidden="true"
        />

        {/* Refined Editorial Ambient Crimson Radial Glow (Bottom-Right) */}
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(160, 21, 62, 0.35) 0%, rgba(160, 21, 62, 0.1) 50%, rgba(69, 5, 18, 0) 75%)',
          }}
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="h-2 w-2 rounded-full bg-[#C80A28] shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs uppercase tracking-[0.2em] text-[#FDA4AF]">
                OPEN FOR COLLABORATIONS &amp; COHORTS
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#FAF6F0] leading-[1.06] mt-4 tracking-tight">
              Ready to Build Skills — Or{' '}
              <span className="italic text-[#FDA4AF]">Partner</span> for Impact?
            </h2>

            <p className="text-[#D4BFC5] text-base md:text-lg mt-5 max-w-xl leading-relaxed">
              Whether you are a student ready to learn practically, or an institution looking to
              host workshops, let&apos;s shape a capable, self-reliant generation together.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {onOpenModal ? (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenModal('join')}
                    className="bg-[#C80A28] hover:bg-[#A0153E] text-[#FAF6F0] rounded-full px-7 py-3.5 text-sm font-medium transition-colors"
                  >
                    Join a Program
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal('partner')}
                    className="border border-[#FAF6F0]/25 hover:bg-[#FAF6F0]/10 text-[#FAF6F0] rounded-full px-7 py-3.5 text-sm font-medium transition-colors"
                  >
                    Partner With Us
                  </button>
                </>
              ) : (
                <>
                  <a
                    href="mailto:dokkhozatra@gmail.com?subject=Join%20a%20Dokkhozatra%20Program"
                    className="bg-[#C80A28] hover:bg-[#A0153E] text-[#FAF6F0] rounded-full px-7 py-3.5 text-sm font-medium transition-colors"
                  >
                    Join a Program
                  </a>
                  <a
                    href="mailto:dokkhozatra@gmail.com?subject=Partnership%20Inquiry%20%E2%80%94%20Dokkhozatra"
                    className="border border-[#FAF6F0]/25 hover:bg-[#FAF6F0]/10 text-[#FAF6F0] rounded-full px-7 py-3.5 text-sm font-medium transition-colors"
                  >
                    Partner With Us
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Elevated Collaboration Areas Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#590C1C]/80 border border-[#FAF6F0]/12 rounded-3xl p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.18em] text-[#FDA4AF] font-semibold">
                AREAS OF COLLABORATION
              </p>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-4 gap-y-3.5">
                {COLLABORATION_AREAS.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2.5 text-sm text-[#FAF6F0]/90"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#C80A28] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-[#FAF6F0]/10 text-xs text-[#D4BFC5]">
                Direct contact:{' '}
                <a
                  href="mailto:dokkhozatra@gmail.com"
                  className="text-[#FAF6F0] underline decoration-[#C80A28] underline-offset-4 hover:text-[#FDA4AF] transition-colors"
                >
                  dokkhozatra@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
