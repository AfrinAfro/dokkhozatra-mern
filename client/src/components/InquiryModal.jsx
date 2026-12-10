import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, Check } from 'lucide-react';
import { EDITORIAL_EASE } from '../lib/motion.js';

const ROLES = [
  'University Student',
  'College Student',
  'Fresh Graduate',
  'Educator / Teacher',
  'Young Professional',
];

const INTEREST_AREAS = [
  'Practical Learning',
  'TechBridge Digital Literacy',
  'Skill Development',
  'Employment Prep',
  'Entrepreneurship',
  'Teacher Development',
  'Free Skill Roadmap',
];

const COLLABORATION_TYPES = [
  'Partnerships',
  'Corporate Collaboration',
  'Campus Workshops',
  'Education & Training',
  'Social Initiatives',
  'Institutional Collaboration',
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  currentRole: ROLES[0],
  interestArea: INTEREST_AREAS[0],
  organization: '',
  collaborationType: COLLABORATION_TYPES[0],
  message: '',
};

export default function InquiryModal({ isOpen, activeTab = 'join', onClose, onTabChange }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Reset confirmation/errors when modal opens or tab changes
  useEffect(() => {
    if (isOpen) {
      setError('');
      setIsSubmitted(false);
    }
  }, [isOpen]);

  // Close on Escape & lock background scroll when open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim()) {
      setError('Please enter your full name and email address.');
      return;
    }

    if (activeTab === 'partner' && !formData.organization.trim()) {
      setError('Please enter your organization or institution name.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      // TODO Step 8: Replace simulated timeout with axios.post('/api/inquiries', formData)
      await new Promise((resolve) => setTimeout(resolve, 800));
      setIsSubmitted(true);
      setFormData(INITIAL_FORM);
    } catch {
      setError('Something went wrong. Please try again or email dokkhozatra@gmail.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full rounded-xl border border-[#450512]/15 bg-white/70 px-4 py-3 text-sm text-[#450512] placeholder:text-[#63424C]/60 focus:border-[#A0153E] focus:outline-none focus:ring-2 focus:ring-[#A0153E]/20 transition-colors';

  const labelBaseClass =
    'block text-xs font-semibold uppercase tracking-[0.12em] text-[#63424C] mb-1.5';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="inquiry-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#450512]/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            key="inquiry-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-modal-title"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF6F0] text-[#450512] rounded-3xl max-w-xl w-full p-6 sm:p-8 md:p-10 relative border border-[#450512]/10 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            {/* Top-Right Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 sm:top-6 sm:right-6 w-9 h-9 rounded-full border border-[#450512]/15 hover:bg-[#450512] hover:text-[#FAF6F0] text-[#450512] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C80A28]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {isSubmitted ? (
              /* Confirmation State */
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C80A28] text-[#FAF6F0]">
                  <Check className="h-7 w-7" aria-hidden="true" />
                </div>

                <h3
                  id="inquiry-modal-title"
                  className="font-serif text-3xl sm:text-4xl text-[#450512] mt-6 leading-tight"
                >
                  Thank You for Reaching Out.
                </h3>

                <p className="text-sm sm:text-base text-[#63424C] mt-3 max-w-md mx-auto leading-relaxed">
                  {activeTab === 'join'
                    ? 'Your program interest has been received. Our team will share upcoming cohort dates and practical learning resources shortly.'
                    : 'Your partnership inquiry has been received. Our leadership team will review your proposal and connect with you soon.'}
                </p>

                <button
                  type="button"
                  onClick={onClose}
                  className="mt-8 bg-[#450512] hover:bg-[#A0153E] text-[#FAF6F0] rounded-full px-8 py-3 text-sm font-medium transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                {/* Segmented Mode Tabs */}
                <div className="bg-[#EFE7DC] p-1 rounded-full grid grid-cols-2 mb-6 mr-10">
                  <button
                    type="button"
                    onClick={() => {
                      onTabChange('join');
                      setError('');
                    }}
                    className={`rounded-full py-2 text-xs sm:text-sm font-medium transition-all ${
                      activeTab === 'join'
                        ? 'bg-[#450512] text-[#FAF6F0]'
                        : 'text-[#63424C] hover:text-[#450512]'
                    }`}
                  >
                    Join a Program
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onTabChange('partner');
                      setError('');
                    }}
                    className={`rounded-full py-2 text-xs sm:text-sm font-medium transition-all ${
                      activeTab === 'partner'
                        ? 'bg-[#450512] text-[#FAF6F0]'
                        : 'text-[#63424C] hover:text-[#450512]'
                    }`}
                  >
                    Partner With Us
                  </button>
                </div>

                {/* Dynamic Serif Heading */}
                <div className="mb-6">
                  <div className="inline-flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full bg-[#C80A28] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A0153E]">
                      {activeTab === 'join' ? 'Learner & Community Intake' : 'Institutional & Corporate Inquiry'}
                    </span>
                  </div>

                  <h3
                    id="inquiry-modal-title"
                    className="font-serif text-3xl sm:text-4xl text-[#450512] leading-tight mt-2"
                  >
                    {activeTab === 'join'
                      ? 'Start Your Practical Journey.'
                      : 'Collaborate With Dokkhozatra.'}
                  </h3>
                </div>

                {/* Editorial Form */}
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className={labelBaseClass}>
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={inputBaseClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className={labelBaseClass}>
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={inputBaseClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className={labelBaseClass}>
                      Phone / WhatsApp <span className="normal-case font-normal">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+880 1XXX-XXXXXX"
                      className={inputBaseClass}
                    />
                  </div>

                  {activeTab === 'join' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="currentRole" className={labelBaseClass}>
                          Current Role
                        </label>
                        <select
                          id="currentRole"
                          name="currentRole"
                          value={formData.currentRole}
                          onChange={handleChange}
                          className={inputBaseClass}
                        >
                          {ROLES.map((role) => (
                            <option key={role} value={role}>
                              {role}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="interestArea" className={labelBaseClass}>
                          Area of Interest
                        </label>
                        <select
                          id="interestArea"
                          name="interestArea"
                          value={formData.interestArea}
                          onChange={handleChange}
                          className={inputBaseClass}
                        >
                          {INTEREST_AREAS.map((area) => (
                            <option key={area} value={area}>
                              {area}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="organization" className={labelBaseClass}>
                          Organization / Institution *
                        </label>
                        <input
                          id="organization"
                          name="organization"
                          type="text"
                          required
                          value={formData.organization}
                          onChange={handleChange}
                          placeholder="University, club, or company"
                          className={inputBaseClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="collaborationType" className={labelBaseClass}>
                          Collaboration Type
                        </label>
                        <select
                          id="collaborationType"
                          name="collaborationType"
                          value={formData.collaborationType}
                          onChange={handleChange}
                          className={inputBaseClass}
                        >
                          {COLLABORATION_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  <div>
                    <label htmlFor="message" className={labelBaseClass}>
                      Message / Notes
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={
                        activeTab === 'join'
                          ? 'Tell us what practical skills you want to build...'
                          : 'Share your collaboration idea, timeline, or campus details...'
                      }
                      className={`${inputBaseClass} resize-none`}
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[#C80A28] bg-[#C80A28]/10 border border-[#C80A28]/25 rounded-xl px-4 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#C80A28] hover:bg-[#A0153E] text-[#FAF6F0] rounded-full py-3.5 text-sm font-medium transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2"
                  >
                    {isSubmitting && (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    )}
                    <span>
                      {isSubmitting
                        ? 'Submitting...'
                        : activeTab === 'join'
                        ? 'Submit Program Inquiry'
                        : 'Send Partnership Inquiry'}
                    </span>
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
