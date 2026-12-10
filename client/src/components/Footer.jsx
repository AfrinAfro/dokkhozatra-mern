import { motion } from 'framer-motion';

const EXPLORE_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Vision', href: '#vision' },
  { label: 'Impact', href: '#impact' },
  { label: 'Moments', href: '#moments' },
  { label: 'FAQ', href: '#faq' },
];

const COLLABORATE_LINKS = [
  'Partnerships',
  'Corporate Connect',
  'Campus Workshops',
  'Teacher Training',
  'Social Initiatives',
];

export default function Footer({ onOpenModal }) {
  return (
    <footer className="relative z-20 w-full bg-gradient-to-b from-[#450512] to-[#36030E] text-[#FAF6F0] editorial-grid-dark border-t border-[#FAF6F0]/10 pb-0 overflow-hidden">
      {/* 1. Clean Compact Top Footer Row */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-14 sm:pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left: Compact Brand Lockup + Mission + Direct Contact */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#FAF6F0] p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/images/dokkhozatra-star.png"
                  alt="Dokkhozatra Emblem"
                  className="w-full h-full object-contain select-none"
                />
              </div>
              <div className="h-6 w-[1px] bg-[#FAF6F0]/20" aria-hidden="true" />
              <img
                src="/images/dokkhozatra-navbar-light.png"
                alt="দক্ষযাত্রা"
                className="h-8 w-auto object-contain select-none -translate-y-[3px]"
              />
            </div>

            <p className="text-[11px] uppercase tracking-[0.2em] text-[#FDA4AF]">
              SKILLS • LEARNING • EMPLOYMENT
            </p>

            <p className="text-sm text-[#D4BFC5] leading-relaxed mt-3 max-w-sm">
              Bangladesh&apos;s first Practical Learning Education System — operating as a non-profit
              social enterprise bridging education, practical skills, and employment.
            </p>

            <p className="font-bangla text-xs text-[#D4BFC5]/75 mt-2.5">
              আজকের শিক্ষা, আগামীর সক্ষমতা
            </p>

            <div className="mt-5 space-y-1.5 text-sm text-[#FAF6F0]">
              <div>
                <a
                  href="https://www.dokkhozatra.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FDA4AF] transition-colors"
                >
                  www.dokkhozatra.com
                </a>
              </div>
              <div>
                <a
                  href="mailto:dokkhozatra@gmail.com"
                  className="hover:text-[#FDA4AF] transition-colors"
                >
                  dokkhozatra@gmail.com
                </a>
              </div>
              <div>
                {/* TODO: Confirm exact Instagram handle spelling (@dokkhozatra.offical vs @dokkhozatra.official) before launch */}
                <a
                  href="https://instagram.com/dokkhozatra.offical"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FDA4AF] transition-colors"
                >
                  @dokkhozatra.offical
                </a>
              </div>
            </div>
          </div>

          {/* Middle: Explore & Collaborate Columns */}
          <div className="md:col-span-5 grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#D4BFC5]/70 mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FAF6F0]/85">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-[#FDA4AF] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#D4BFC5]/70 mb-4">
                Collaborate
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FAF6F0]/85">
                {COLLABORATE_LINKS.map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => onOpenModal?.('partner')}
                      className="text-left hover:text-[#FDA4AF] transition-colors focus:outline-none focus-visible:text-[#FDA4AF]"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Top-Right: Subtle Copyright & Tagline (Keeps Bottom Edge Uninterrupted) */}
          <div className="md:col-span-3 md:text-right space-y-2">
            <p className="text-xs text-[#D4BFC5]/80">
              © 2026 Dokkhozatra. All rights reserved.
            </p>
            <p className="text-xs text-[#D4BFC5]/60 leading-relaxed">
              Non-Profit Social Enterprise.
              <br />
              Built for Bangladesh&apos;s Next Generation.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Bottom Brand Row: Official Bangla "দক্ষযাত্রা" Logo with Bouncing Inner Red Dot + Minimal Brand Tagline */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 pt-6 pb-8 sm:pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        {/* Left: Crisp Bangla "দক্ষযাত্রা" Logo with ONLY its Inner Red Dot Bouncing */}
        <div className="lg:w-[64%] flex items-end select-none">
          <div className="relative inline-block w-full max-w-[680px]">
            <img
              src="/images/dokkhozatra-footer-nodot.png"
              alt="দক্ষযাত্রা"
              className="block w-full h-auto select-none"
            />
            <motion.span
              aria-hidden="true"
              style={{
                left: '42.886%',
                top: '63.401%',
                width: '6.707%',
                height: '18.732%',
              }}
              animate={{
                y: [0, -18, 0, -6, 0],
                scaleX: [1, 0.93, 1.08, 0.98, 1],
                scaleY: [1, 1.09, 0.91, 1.03, 1],
              }}
              transition={{
                duration: 2.0,
                repeat: Infinity,
                repeatDelay: 0.7,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="absolute rounded-full bg-gradient-to-br from-[#EE2250] via-[#E11D48] to-[#B80B30] shadow-[0_8px_18px_rgba(0,0,0,0.4),inset_2px_3px_8px_rgba(255,170,188,0.35)] origin-bottom pointer-events-none"
            />
          </div>
        </div>

        {/* Right: Minimal Brand Tagline Typography (No Card Box) */}
        <div className="lg:w-[34%] lg:text-right flex flex-col lg:items-end justify-end pb-2 sm:pb-4">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-[#F9B4C6]/85">
            SKILLS • LEARNING • EMPLOYMENT
          </p>

          <p className="font-bangla text-xl sm:text-2xl lg:text-[1.65rem] font-medium text-[#FAF6F0]/90 mt-2.5">
            আজকের শিক্ষা, আগামীর সক্ষমতা
          </p>

          <div
            className="w-16 h-[1.5px] bg-gradient-to-r from-[#E11D48] to-transparent lg:bg-gradient-to-l mt-3.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </footer>
  );
}
