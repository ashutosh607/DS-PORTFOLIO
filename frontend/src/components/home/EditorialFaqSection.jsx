import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import TextBlurReveal from '../common/TextBlurReveal';

export const HOMEPAGE_FAQS = [
  {
    id: 'pricing-factors',
    question: 'How much does wedding photography cost in Mumbai?',
    answer:
      'Wedding photography investment in Mumbai depends on event duration (single-day versus multi-day ceremonies), required crew size (candid photographers, traditional photographers, and cinematographers), venue locations, and selected deliverables such as handcrafted fine-art heirloom albums or aerial drone coverage. We provide bespoke quotes tailored to each celebration.',
  },
  {
    id: 'how-to-book',
    question: 'How can I book DS Photography & Films?',
    answer:
      'You can reserve your date through the online booking brief on our Services page (https://www.dishantshelarphotography.in/services) or message Dishant Shelar directly on WhatsApp at +91 90823 78510. We recommend reserving 4 to 9 months in advance.',
  },
  {
    id: 'pre-wedding',
    question: 'Does DS Photography & Films offer pre-wedding photography?',
    answer:
      'Yes, we specialize in intimate, cinematic pre-wedding photography sessions across Mumbai, coastal retreats in Alibaug, and scenic destination estates across Maharashtra.',
  },
  {
    id: 'services-available',
    question: 'What types of photography services are available?',
    answer:
      'We provide luxury wedding photography and films, candid pre-wedding couple sessions, editorial personal portraits, milestone birthday celebrations, atmospheric events, and commercial brand commissions.',
  },
  {
    id: 'view-portfolio',
    question: 'How can I view the photography portfolio?',
    answer:
      'You can explore our complete photography portfolio across all collections—including weddings, pre-wedding sessions, portraits, events, and commercial commissions—directly on our Collections page at https://www.dishantshelarphotography.in/collections',
  },
  {
    id: 'destination-travel',
    question: 'Does DS Photography & Films travel outside Mumbai?',
    answer:
      'Yes. While based in Mumbai, Dishant Shelar regularly travels across Maharashtra, including Alibaug, Lonavala, Pune, Karjat, and nearby scenic destinations. Travel logistics are coordinated during booking.',
  },
  {
    id: 'photographer-identity',
    question: 'Who is the photographer behind DS Photography & Films?',
    answer:
      'DS Photography & Films is founded and led by Dishant Shelar, a Mumbai-based fine-art photographer and cinematographer. Specializing in candid weddings, intimate pre-wedding shoots, and professional portraits, Dishant personally leads the photography and creative direction for every client.',
  },
  {
    id: 'delivery-timeline',
    question: 'How long does photo editing and album delivery take?',
    answer:
      'Curated digital previews and color-graded proofs are shared via a private client gallery. Bespoke handcrafted fine-art albums are printed, bound, quality-inspected, and delivered within 3 weeks following the client’s final photo selection approval.',
  },
  {
    id: 'service-locations',
    question: 'Which locations in Mumbai and Maharashtra does the studio serve?',
    answer:
      'Our primary coverage spans all across Mumbai (including South Mumbai, Bandra, Juhu, Thane, and Navi Mumbai), coastal retreats in Alibaug, hill destinations in Lonavala & Khandala, and Pune & Karjat retreats.',
  },
];

/**
 * Animated word-by-word reveal component.
 * When the accordion panel opens, each word glides up smoothly with subtle blur dissolve.
 */
function AnimatedAnswer({ text }) {
  const words = text.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.016,
        delayChildren: 0.06,
      },
    },
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 10,
      filter: 'blur(7px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.42,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.p
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="pt-3.5 pr-4 sm:pr-8 text-[13.5px] sm:text-[14.5px] text-[#4A463F] leading-relaxed font-sans max-w-3xl flex flex-wrap"
    >
      {words.map((word, i) => {
        const isUrl = word.startsWith('http://') || word.startsWith('https://');
        return (
          <span key={i} className="inline-block overflow-hidden mr-[0.28em] py-0.5">
            <motion.span
              variants={wordVariants}
              className="inline-block will-change-transform"
            >
              {isUrl ? (
                <a
                  href={word}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#101010] underline underline-offset-4 hover:text-[#7A746B] transition-colors"
                >
                  {word}
                </a>
              ) : (
                word
              )}
            </motion.span>
          </span>
        );
      })}
    </motion.p>
  );
}

export default function EditorialFaqSection({ faqs = HOMEPAGE_FAQS }) {
  const shouldReduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState(faqs[0]?.id || null);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="w-full bg-[#FAF8F5] text-[#101010] pt-12 sm:pt-16 pb-16 sm:pb-24 border-t border-[#E3DBCC] relative overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-14">
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, x: -20, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="text-[11px] font-mono tracking-[0.25em] uppercase text-[#625D55] block mb-3 font-semibold"
          >
            FREQUENTLY ASKED QUESTIONS · AEO
          </motion.span>
          <TextBlurReveal
            as="h2"
            className="font-serif text-[32px] sm:text-[42px] lg:text-[46px] font-normal text-[#101010] leading-tight mb-4 block"
            text="Frequently Asked Questions"
            delay={0.06}
            stagger={0.075}
            blurAmount={10}
            yOffset={12}
            duration={0.65}
          />
          <TextBlurReveal
            as="p"
            className="text-[14px] sm:text-[15px] text-[#4A463F] leading-relaxed"
            text="Direct, factual guidance on wedding coverage, booking timelines, destination commissions, and archival delivery with Dishant Shelar."
            delay={0.14}
            stagger={0.024}
            blurAmount={6}
            yOffset={8}
            duration={0.52}
          />
        </div>

        {/* FAQ Accordion List with Smooth Alternating Directional Entrances */}
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;
            const numberFormatted = String(index + 1).padStart(2, '0');

            return (
              <motion.div
                key={faq.id || index}
                layout
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        x: index % 2 === 0 ? -22 : 22,
                        y: 12,
                        filter: 'blur(5px)',
                      }
                }
                whileInView={{ opacity: 1, x: 0, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: 0.58,
                  delay: Math.min(index * 0.045, 0.32),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => {
                  if (
                    typeof window !== 'undefined' &&
                    window.matchMedia('(hover: hover) and (pointer: fine)').matches
                  ) {
                    setOpenId(faq.id);
                  }
                }}
                className={`transition-colors duration-300 rounded-2xl ${
                  isOpen
                    ? 'bg-[#FAF7F2] p-5 sm:p-6 border border-[#E3DBCC] shadow-[0_8px_30px_-6px_rgba(20,18,15,0.06)]'
                    : 'p-5 sm:p-6 hover:bg-[#FAF7F2]/60 border border-[#E3DBCC]/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101010] focus-visible:ring-offset-2 rounded-xs"
                >
                  <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                    <span
                      className={`font-serif text-base sm:text-lg transition-colors shrink-0 mt-0.5 ${
                        isOpen ? 'text-[#101010] font-normal' : 'text-[#625D55] font-light group-hover:text-[#101010]'
                      }`}
                    >
                      {numberFormatted}
                    </span>
                    <h3
                      className={`font-serif text-[18px] sm:text-[21px] leading-snug transition-colors m-0 p-0 inline-block ${
                        isOpen
                          ? 'text-[#101010] font-medium'
                          : 'text-[#2C2722] font-normal group-hover:text-[#101010]'
                      }`}
                    >
                      {faq.question}
                    </h3>
                  </div>
                  <motion.span
                    animate={{
                      rotate: isOpen ? 180 : 0,
                      backgroundColor: isOpen ? '#101010' : '#FAF8F5',
                      borderColor: isOpen ? '#101010' : '#C5B9A5',
                      color: isOpen ? '#FAF8F5' : '#625D55',
                      scale: isOpen ? 1.05 : 1,
                    }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-1 w-7 h-7 rounded-full border flex items-center justify-center shrink-0 group-hover:border-[#101010] group-hover:text-[#101010]"
                  >
                    <ChevronDown size={14} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.36, ease: [0.16, 1, 0.3, 1] },
                        opacity: { duration: 0.28, ease: 'easeOut' },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pl-7 sm:pl-9">
                        <AnimatedAnswer text={faq.answer} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Helpful Footer CTAs */}
        <div className="mt-12 pt-8 border-t border-[#E3DBCC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[13px] text-[#625D55]">
            Have a custom destination wedding or date in mind?
          </p>
          <div className="flex items-center gap-4 flex-wrap">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.15em] font-semibold text-[#101010] hover:text-[#3D3A35] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#101010]"
            >
              <span>Explore Services &amp; Pricing</span>
              <ArrowRight size={13} />
            </Link>
            <span className="text-[#9E9587]" aria-hidden="true">•</span>
            <Link
              to="/terms"
              className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.15em] font-semibold text-[#101010] hover:text-[#3D3A35] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#101010]"
            >
              <span>View Client Terms</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
