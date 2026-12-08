import React, { useEffect, Suspense, lazy } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSpotlightCarousel from '../../components/home/HeroSpotlightCarousel';
import KeywordMarqueeSection from '../../components/home/KeywordMarqueeSection';
import SEOHead from '../../components/common/SEOHead';
import {
  buildLocalBusinessSchema,
  buildWebSiteSchema,
  buildServicesListSchema,
  buildFaqSchema,
} from '../../utils/structuredData';
import { SEO_CONFIG } from '../../utils/seoConfig';
import EditorialFaqSection, { HOMEPAGE_FAQS } from '../../components/home/EditorialFaqSection';

// Below-the-fold components lazily loaded via React Suspense
const loadEditorialDisciplines = () => import('../../components/home/EditorialDisciplinesSection');
const loadWhyChoose = () => import('../../components/home/WhyChooseSection');
const loadWhatWeDo = () => import('../../components/home/WhatWeDoEditorial');

const EditorialDisciplinesSection = lazy(loadEditorialDisciplines);
const WhyChooseSection = lazy(loadWhyChoose);
const WhatWeDoEditorial = lazy(loadWhatWeDo);

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    // Prefetch below-the-fold homepage chunks cleanly on idle so scrolling never stalls on Suspense
    const prefetchSections = () => {
      loadEditorialDisciplines();
      loadWhyChoose();
      loadWhatWeDo();
    };
    if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(prefetchSections, { timeout: 900 });
      return () => window.cancelIdleCallback(idleId);
    }
    const timer = setTimeout(prefetchSections, 250);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // If navigated with hash (e.g. #disciplines, #why-choose, or #faq), scroll to target
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        setTimeout(() => {
          if (window.lenis && typeof window.lenis.scrollTo === 'function') {
            window.lenis.scrollTo(el, { duration: 1.1 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 140);
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [location.pathname, location.hash]);

  const faqSchema = buildFaqSchema(HOMEPAGE_FAQS);

  return (
    <>
      <SEOHead
        title="Professional Photographer in Mumbai | DS Photography"
        description="Looking for a professional photographer in Mumbai? DS Photography captures weddings, pre-weddings and portraits with a refined, candid approach. Enquire today."
        keywords="professional photographer in mumbai, photographer in mumbai, best photographer in mumbai, wedding photographer in mumbai, best wedding photographer in mumbai, candid wedding photographer mumbai, pre wedding photographer in mumbai, portrait photographer in mumbai, event photographer in mumbai, photography services in mumbai, dishant shelar, ds photography"
        canonicalUrl={`${SEO_CONFIG.siteUrl}/`}
        ogType="website"
        schema={[
          buildLocalBusinessSchema(),
          buildWebSiteSchema(),
          buildServicesListSchema(),
          ...(faqSchema ? [faqSchema] : []),
        ]}
      />

      <main>
        {/* Section A: Hero Spotlight Gallery & Story Disclosure */}
        <HeroSpotlightCarousel />

        {/* Section F: Studio Disciplines & Locations Marquee */}
        <KeywordMarqueeSection />

        <Suspense fallback={<div className="min-h-[300px] bg-[var(--color-off-white)]" />}>
          {/* Section B: Editorial Expanding Photography Panels */}
          <EditorialDisciplinesSection />

          {/* Section D: Why Choose DS Photography & Films (5 Rows, Arch Photo & Dark Card) */}
          <WhyChooseSection />

          {/* Section 5: Pinned Scroll Monograph Deck ("Our Photography Portfolio") */}
          <WhatWeDoEditorial />

          {/* Section E: Minimalist Numbered Accordion FAQ */}
          <EditorialFaqSection />
        </Suspense>
      </main>
    </>
  );
}
