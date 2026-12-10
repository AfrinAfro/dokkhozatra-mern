import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { EDITORIAL_EASE } from '../lib/motion.js';

const FAQS = [
  {
    question:
      'What is Dokkhozatra and how is it different from traditional coaching?',
    answer:
      "Dokkhozatra is Bangladesh's first Practical Learning Education System operating as a non-profit social enterprise. Instead of rote memorization, we focus on applied workshops, real-world skills, mentorship, and career readiness.",
  },
  {
    question: "Who can join Dokkhozatra's programs and workshops?",
    answer:
      'Our initiatives are open to university and college students, young professionals, women, teachers, and underserved youth across Bangladesh looking to build practical capability.',
  },
  {
    question: 'Are the programs free or paid?',
    answer:
      'As a non-profit social enterprise, most of our community workshops, digital literacy drives (like TechBridge), and awareness sessions are free or heavily subsidized to ensure equal opportunity for everyone.',
  },
  {
    question: 'What is TechBridge?',
    answer:
      "TechBridge is Dokkhozatra's digital awareness and IT literacy initiative designed to empower youth with essential digital skills, responsible technology use, and modern workplace tools.",
  },
  {
    question:
      'How can universities, clubs, or corporate organizations partner with Dokkhozatra?',
    answer:
      'We actively collaborate with educational institutions, student clubs, NGOs, and corporate leaders for campus workshops, teacher training, mentorship, and social impact initiatives. Use our "Partner With Us" button or email dokkhozatra@gmail.com.',
  },
  {
    question: 'Can I join as a mentor, speaker, or campus volunteer?',
    answer:
      'Yes. Industry professionals, educators, and passionate Gen Z leaders can join our community network to mentor learners or host practical sessions in their institutions.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      className="relative z-10 w-full bg-transparent text-[#450512] py-20 md:py-28 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-2.5">
            <span
              className="h-2 w-2 rounded-full bg-[#C80A28] shrink-0"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A0153E]">
              FREQUENTLY ASKED QUESTIONS
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl text-[#450512] leading-[1.08] mt-3 tracking-tight">
            Everything You Need to Know.
          </h2>
        </div>

        {/* Collapsible Beige Bars */}
        <div className="mt-12 space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={item.question}
                className={`bg-[#EFE7DC] hover:bg-[#E7DDD0] border rounded-2xl transition-colors overflow-hidden ${isOpen ? 'border-[#A0153E]/30' : 'border-[#450512]/[0.08]'
                  }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => handleToggle(idx)}
                  className="w-full px-6 md:px-8 py-5 md:py-6 flex items-center justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C80A28]"
                >
                  <span className="font-serif text-xl md:text-2xl text-[#450512] leading-snug">
                    {item.question}
                  </span>

                  <span
                    className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen
                      ? 'bg-[#C80A28] border-[#C80A28] text-[#FAF6F0] rotate-45'
                      : 'border-[#450512]/15 text-[#450512]'
                      }`}
                    aria-hidden="true"
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`faq-answer-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 md:px-8 pb-6 text-sm md:text-base text-[#63424C] leading-relaxed max-w-3xl">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
