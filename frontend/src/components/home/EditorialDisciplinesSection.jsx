import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Plus } from 'lucide-react';
import { useEditorialReveal } from '../../utils/useEditorialReveal';
import TextBlurReveal from '../common/TextBlurReveal';
import { useCategories, toCanonicalCategoryKey, findBaselineCategory } from '../../utils/categoryManager';
import { getApiUrl } from '../../utils/api';
import { hasCustomFraming, extractFramingFromUrl, stripFramingHash } from '../../utils/mediaFraming';

import weddingImg from '../../assets/landing-page-images/landing-07.webp';
import preWeddingImg from '../../assets/landing-down-animation/_0006027.webp';
import portraitImg from '../../assets/landing-page-images/landing-01.webp';
import eventImg from '../../assets/landing-page-images/landing-03.webp';

const BASE_DISCIPLINES = [
  {
    id: '01',
    key: 'weddings',
    title: 'Weddings',
    description: 'The little moments and sacred rituals that last a lifetime across Mumbai and Maharashtra.',
    image: weddingImg,
    objectPosition: '50% 18%',
    alt: 'Wedding photographer in Mumbai capturing an intimate couple portrait by Dishant Shelar',
    imgTitle: 'Wedding Photographer in Mumbai — DS Photography & Films',
    link: '/collections/weddings',
  },
  {
    id: '02',
    key: 'pre-wedding',
    title: 'Pre-Wedding',
    description: 'Unposed couple stories framed in golden-hour light along South Mumbai and coastal estates.',
    image: preWeddingImg,
    objectPosition: '50% 28%',
    alt: 'Candid pre-wedding photography session in Mumbai and Alibaug natural light by Dishant Shelar',
    imgTitle: 'Candid Pre-Wedding Photographer in Mumbai — DS Photography & Films',
    link: '/collections/pre-wedding',
  },
  {
    id: '03',
    key: 'portraits',
    title: 'Portraits',
    description: 'Natural daylight portraits and expressive editorial studies crafted in Mumbai.',
    image: portraitImg,
    objectPosition: '50% 38%',
    alt: 'Portrait photography in Mumbai framed in natural daylight by Dishant Shelar',
    imgTitle: 'Professional Portrait Photographer in Mumbai — DS Photography & Films',
    link: '/collections/portraits',
  },
  {
    id: '04',
    key: 'events',
    title: 'Events & Commercial',
    description: 'Milestone gatherings, intimate galas, and refined brand commissions across Mumbai.',
    image: eventImg,
    objectPosition: '50% 24%',
    alt: 'Event and commercial celebration photography in Mumbai by DS Photography & Films',
    imgTitle: 'Event & Commercial Photography in Mumbai — DS Photography & Films',
    link: '/collections/events',
  },
];

export default function EditorialDisciplinesSection() {
  const [sectionRevealRef, isRevealed] = useEditorialReveal(0.06);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const hoverTimerRef = useRef(null);
  const buttonRefs = useRef([]);

  const { categories: liveCategories } = useCategories();

  // Keep --navbar-height synced to the exact rendered navbar height via ResizeObserver
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const navbarEl = document.getElementById('site-navbar');
    if (!navbarEl) return undefined;

    let lastHeight = -1;
    const updateNavbarHeight = () => {
      const nextHeight = Math.round(navbarEl.getBoundingClientRect().height);
      if (nextHeight > 0 && nextHeight !== lastHeight) {
        lastHeight = nextHeight;
        document.documentElement.style.setProperty('--navbar-height', `${nextHeight}px`);
      }
    };

    updateNavbarHeight();

    let observer;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateNavbarHeight);
      observer.observe(navbarEl);
    }
    window.addEventListener('resize', updateNavbarHeight, { passive: true });

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('resize', updateNavbarHeight);
    };
  }, []);

  // Clean up any pending hover timer on unmount
  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  // Preserve dynamic admin-managed categories, custom cover photos & slugs
  const disciplines = useMemo(() => {
    return BASE_DISCIPLINES.map((base) => {
      const targetKey = toCanonicalCategoryKey(base.key);
      const matched = Array.isArray(liveCategories)
        ? liveCategories.find((cat) => {
            const baseline = findBaselineCategory(cat.id) || findBaselineCategory(cat.slug);
            return (
              toCanonicalCategoryKey(cat.slug) === targetKey ||
              toCanonicalCategoryKey(cat.name) === targetKey ||
              toCanonicalCategoryKey(baseline?.slug) === targetKey
            );
          })
        : null;

      if (!matched) return base;

      const baseline = findBaselineCategory(matched.id) || findBaselineCategory(matched.slug);
      const wasRenamed =
        matched.name &&
        baseline?.name &&
        toCanonicalCategoryKey(matched.name) !== toCanonicalCategoryKey(baseline.name);

      const rawCover = stripFramingHash(matched.coverImage || '');
      const hasAdminCustomImage =
        rawCover &&
        !rawCover.includes('images.unsplash.com') &&
        (rawCover.includes('res.cloudinary.com') || rawCover.startsWith('/uploads') || rawCover.startsWith('data:'));

      const framing =
        (hasCustomFraming(matched.display) && matched.display) ||
        extractFramingFromUrl(matched.coverImage);

      const resolvedPosition =
        hasAdminCustomImage && framing?.position
          ? `${framing.position.x}% ${framing.position.y}%`
          : base.objectPosition;

      return {
        ...base,
        title: wasRenamed ? matched.name : base.title,
        image: hasAdminCustomImage ? getApiUrl(rawCover, { width: 1200 }) : base.image,
        objectPosition: resolvedPosition,
        link: matched.slug ? `/collections/${matched.slug}` : base.link,
      };
    });
  }, [liveCategories]);

  const handlePanelMouseEnter = (idx) => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
    if (idx === activeIndex) return;

    hoverTimerRef.current = setTimeout(() => {
      setActiveIndex(idx);
    }, 55);
  };

  const handlePanelMouseLeave = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handlePanelActivate = (idx) => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setActiveIndex(idx);
  };

  const handlePanelKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = (idx + 1) % disciplines.length;
      setActiveIndex(nextIdx);
      buttonRefs.current[nextIdx]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIdx = (idx - 1 + disciplines.length) % disciplines.length;
      setActiveIndex(prevIdx);
      buttonRefs.current[prevIdx]?.focus();
    }
  };

  return (
    <section
      ref={sectionRevealRef}
      id="disciplines"
      aria-label="Photography Disciplines & Atelier Services"
      className="disciplines-section w-full bg-[#FAF8F5] text-[#101010] border-t border-[#E3DBCC] relative overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto w-full h-full px-5 sm:px-8 lg:px-8 xl:px-14 flex flex-col">
        {/* Compact Editorial Section Header */}
        <header className="disciplines-header shrink-0 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-6">
          <div className="min-w-0">
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, x: -20, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[11px] font-mono tracking-[0.24em] uppercase text-[#625D55] font-medium mb-1.5"
            >
              OUR EXPERTISE
            </motion.span>
            <TextBlurReveal
              as="h2"
              text="Every moment, a story."
              delay={0.08}
              stagger={0.075}
              blurAmount={11}
              yOffset={14}
              duration={0.68}
              className="disciplines-heading font-serif font-normal text-[#101010] tracking-[-0.02em]"
            />
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 22, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="shrink-0 self-start sm:self-end pb-1"
          >
            <Link
              to="/services"
              className="group/services inline-flex items-center gap-1.5 text-[11px] font-mono tracking-[0.2em] uppercase text-[#4A463F] hover:text-[#101010] transition-colors"
            >
              <span>EXPLORE OUR SERVICES</span>
              <ArrowDownRight
                size={13}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover/services:translate-x-0.5 group-hover/services:translate-y-0.5"
              />
            </Link>
          </motion.div>
        </header>

        {/* Expanding Horizontal Panels (Desktop) / Vertical Accordion (Tablet & Mobile) */}
        <div
          className="disciplines-grid"
          role="region"
          aria-label="Interactive photography service panels"
        >
          {disciplines.map((item, idx) => {
            const isActive = activeIndex === idx;
            const detailsId = `discipline-details-${item.id}`;
            const entryVectors = [
              { x: '-28px', y: '22px' },
              { x: '-10px', y: '32px' },
              { x: '10px', y: '32px' },
              { x: '28px', y: '22px' },
            ];
            const entry = entryVectors[idx % entryVectors.length];

            return (
              <article
                key={item.id}
                onMouseEnter={() => handlePanelMouseEnter(idx)}
                onMouseLeave={handlePanelMouseLeave}
                style={{
                  '--panel-idx': idx,
                  '--entry-x': entry.x,
                  '--entry-y': entry.y,
                }}
                className={`discipline-panel discipline-panel-entrance group ${
                  isActive ? 'is-active' : ''
                } ${isRevealed ? 'is-revealed' : ''}`}
              >
                {/* Full-Bleed Photograph */}
                <img
                  src={item.image}
                  alt={item.alt}
                  title={item.imgTitle}
                  width="800"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.objectPosition }}
                  className="discipline-panel-img absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
                />

                {/* Localized Readability Gradient */}
                <div
                  aria-hidden="true"
                  className="discipline-panel-scrim absolute inset-0 pointer-events-none"
                />

                {/* Panel Activation Button (Sibling of Collection Link to avoid nested interactive elements) */}
                <button
                  ref={(el) => {
                    buttonRefs.current[idx] = el;
                  }}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={detailsId}
                  aria-label={
                    isActive
                      ? `${item.title} photography discipline selected`
                      : `Explore ${item.title} photography discipline`
                  }
                  onClick={() => handlePanelActivate(idx)}
                  onKeyDown={(e) => handlePanelKeyDown(e, idx)}
                  className="absolute inset-0 z-10 w-full h-full bg-transparent border-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FDFCF8] focus-visible:outline-offset-[-4px]"
                />

                {/* Panel Text Overlay Content */}
                <div
                  className={`relative z-20 h-full flex flex-col pointer-events-none px-5 py-0 lg:px-4 lg:py-5 xl:p-6 ${
                    isActive ? 'justify-end pb-5 lg:pb-6 xl:pb-7' : 'justify-center lg:justify-end lg:pb-5 xl:pb-6'
                  }`}
                >
                  {/* Title Row + Subtle Inactive Indicator */}
                  <div className="flex items-center justify-between gap-2 xl:gap-3">
                    <h3 className="font-serif text-[21px] lg:text-[20px] xl:text-[23px] 2xl:text-[25px] font-normal text-[#FDFCF8] leading-[1.15] tracking-[-0.01em] break-words">
                      {item.title}
                    </h3>

                    {/* Desktop Inactive Directional Arrow */}
                    <span
                      aria-hidden="true"
                      className={`hidden lg:inline-flex shrink-0 items-center justify-center text-[#FDFCF8]/80 transition-all duration-300 ${
                        isActive ? 'opacity-0 translate-x-1 pointer-events-none' : 'opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      }`}
                    >
                      <ArrowUpRight size={15} strokeWidth={1.6} />
                    </span>

                    {/* Mobile / Tablet Inactive Expand Indicator */}
                    <span
                      aria-hidden="true"
                      className={`lg:hidden inline-flex shrink-0 items-center justify-center text-[#FDFCF8]/85 transition-opacity duration-200 ${
                        isActive ? 'opacity-0 pointer-events-none' : 'opacity-90'
                      }`}
                    >
                      <Plus size={17} strokeWidth={1.6} />
                    </span>
                  </div>

                  {/* Smooth Collapsible Details: Keeps description & link in DOM without pushing resting title up */}
                  <div
                    id={detailsId}
                    aria-hidden={!isActive}
                    className="discipline-details-collapse"
                  >
                    <div className="discipline-details-inner">
                      <div className="pt-2 lg:pt-2.5 w-full min-w-[240px] sm:min-w-[290px] max-w-[380px]">
                        <p className="discipline-desc font-sans text-[13.5px] sm:text-[14.5px] text-[#FDFCF8]/90 leading-[1.5] mb-3">
                          {item.description}
                        </p>

                        <div className="discipline-link-wrap">
                          <Link
                            to={item.link}
                            tabIndex={isActive ? 0 : -1}
                            onClick={(e) => e.stopPropagation()}
                            className="group/link relative inline-flex items-center gap-1.5 font-sans text-[12px] sm:text-[13px] tracking-[0.06em] text-[#FDFCF8] hover:text-[#E3DBCC] transition-colors pb-0.5 border-b border-[#FDFCF8]/45 hover:border-[#FDFCF8] focus-visible:outline-2 focus-visible:outline-[#FDFCF8] focus-visible:outline-offset-4"
                          >
                            <span>View collection</span>
                            <ArrowUpRight
                              size={14}
                              strokeWidth={1.75}
                              aria-hidden="true"
                              className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
