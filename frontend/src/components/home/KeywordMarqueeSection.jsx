import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const KEYWORDS = [
  'Fine Art Weddings',
  'Pre-Wedding Stories',
  'Editorial Portraits',
  'Cinematic Films',
  'South Mumbai',
  'Bandra & Juhu',
  'Thane & Navi Mumbai',
  'Alibaug Coastal',
  'Lonavala & Khandala',
  'Pune & Karjat',
  'Classic Film Tones',
];

export default function KeywordMarqueeSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      aria-label="Studio Disciplines and Coverage Locations Marquee"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="w-full bg-[#FAF8F5] py-5 sm:py-6 border-y border-[#E3DBCC] overflow-hidden select-none"
    >
      <div
        className="relative flex overflow-x-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        }}
      >
        {/* Continuous Marquee Track */}
        <div className="animate-marquee-slow flex items-center whitespace-nowrap">
          {KEYWORDS.concat(KEYWORDS).map((keyword, index) => (
            <div key={index} className="flex items-center">
              <span className="font-serif text-[18px] sm:text-[22px] md:text-[24px] font-light tracking-wide text-[#3D3A35] px-4 sm:px-6 hover:text-[#101010] transition-colors">
                {keyword}
              </span>
              <span className="text-[#CBB9A4] text-xs" aria-hidden="true">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
