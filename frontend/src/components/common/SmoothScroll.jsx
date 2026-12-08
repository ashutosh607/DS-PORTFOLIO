import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * SmoothScroll Component
 * Integrates Studio Freight's Lenis for buttery-smooth, momentum-driven
 * scrolling across the portfolio, harmonizing with pinned editorial scroll animations.
 */
export default function SmoothScroll({ children }) {
  const location = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Respect user preference for reduced motion
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // Keep admin panel scroll native and immediate for data tables
    if (location.pathname.startsWith('/admin')) {
      return;
    }

    const isMobile = window.innerWidth < 768;

    let lenisInstance = null;
    let tickerUpdate = null;
    let resizeObserver = null;
    let refreshTimer = null;
    let rafInitId = null;

    rafInitId = requestAnimationFrame(() => {
      const lenis = new Lenis({
        duration: isMobile ? 0.95 : 1.28,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential ease-out for velvet glide
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.0,
        syncTouch: false, // Maintain native 120Hz touch scrolling on mobile
        infinite: false,
        autoRaf: false,
      });

      lenisInstance = lenis;
      window.lenis = lenis;

      // Connect Lenis to ScrollTrigger for synchronized trigger & scrub updates
      lenis.on('scroll', ScrollTrigger.update);

      // Single GSAP ticker drives Lenis RAF in lockstep (60/120fps)
      tickerUpdate = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerUpdate);
      gsap.ticker.lagSmoothing(0);

      // Keep Lenis bounds & ScrollTrigger synced when lazy sections mount/resize
      if (typeof ResizeObserver !== 'undefined' && document.body) {
        resizeObserver = new ResizeObserver(() => {
          if (refreshTimer) clearTimeout(refreshTimer);
          refreshTimer = setTimeout(() => {
            lenis.resize();
            ScrollTrigger.refresh();
          }, 120);
        });
        resizeObserver.observe(document.body);
      }
    });

    return () => {
      if (rafInitId) cancelAnimationFrame(rafInitId);
      if (refreshTimer) clearTimeout(refreshTimer);
      if (resizeObserver) resizeObserver.disconnect();
      if (tickerUpdate) {
        gsap.ticker.remove(tickerUpdate);
      }
      if (lenisInstance) {
        lenisInstance.destroy();
        if (window.lenis === lenisInstance) {
          window.lenis = null;
        }
      }
    };
  }, [location.pathname]);

  return children;
}
