import React, { useState, useEffect, useRef, useCallback, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import photographerPhoto from '../../assets/photographer.webp';
import photographerThumb from '../../assets/photographer-400w.webp';
import timelessPhoto from '../../assets/landing-down-animation/IMG_7785.webp';
import timelessThumb from '../../assets/landing-down-animation/IMG_7785-300w.webp';
import storytellingPhoto from '../../assets/landing-page-images/landing-03.webp';
import storytellingThumb from '../../assets/landing-page-images/landing-03-400w.webp';
import heirloomsPhoto from '../../assets/landing-down-animation/IMG_7783.webp';
import heirloomsThumb from '../../assets/landing-down-animation/IMG_7783-300w.webp';
import coveragePhoto from '../../assets/landing-down-animation/_0005916.webp';
import coverageThumb from '../../assets/landing-down-animation/_0005916-300w.webp';

gsap.registerPlugin(ScrollTrigger);

const HEADING_WORDS = ['Why', 'Choose', 'DS', 'Photography', '&', 'Films?'];

const PILLARS = [
  {
    number: '01',
    shortLabel: 'Direction',
    heading: 'Personal Photography & Creative Direction',
    description:
      'Every wedding and portrait photography assignment is personally directed and photographed by Dishant Shelar, ensuring consistent quality, attention to detail and a distinctive artistic vision.',
    image: photographerPhoto,
    thumb: photographerThumb,
    desktopPos: '50% 24%',
    mobilePos: '50% 33%',
    alt: 'Dishant Shelar, professional photographer in Mumbai, holding a camera outdoors',
    imgTitle: 'Personal Photography & Creative Direction — Dishant Shelar',
  },
  {
    number: '02',
    shortLabel: 'Timeless',
    heading: 'Timeless Wedding Photography',
    description:
      'Thoughtfully captured wedding photographs with natural skin tones, elegant compositions and timeless editing that preserve the emotions and beauty of your celebration.',
    image: timelessPhoto,
    thumb: timelessThumb,
    desktopPos: '50% 54%',
    mobilePos: '50% 62%',
    alt: 'Timeless wedding couple portrait in Mumbai with natural skin tones by Dishant Shelar',
    imgTitle: 'Timeless Wedding Photography — DS Photography & Films',
  },
  {
    number: '03',
    shortLabel: 'Candid',
    heading: 'Candid Wedding Storytelling',
    description:
      'From meaningful family moments to spontaneous celebrations, we capture candid wedding photography that tells your story naturally, without interrupting the experience.',
    image: storytellingPhoto,
    thumb: storytellingThumb,
    desktopPos: '50% 30%',
    mobilePos: '50% 34%',
    alt: 'Candid wedding photographer in Mumbai capturing genuine emotions and celebration moments',
    imgTitle: 'Candid Wedding Storytelling — DS Photography & Films',
  },
  {
    number: '04',
    shortLabel: 'Albums',
    heading: 'Premium Albums & Digital Delivery',
    description:
      'Receive professionally edited, high-resolution wedding photographs and beautifully handcrafted fine-art albums, preserving your most meaningful memories for generations.',
    image: heirloomsPhoto,
    thumb: heirloomsThumb,
    desktopPos: '50% 48%',
    mobilePos: '50% 48%',
    alt: 'Bridal heirloom detail and fine-art wedding photography craftsmanship by DS Photography & Films',
    imgTitle: 'Premium Albums & Digital Delivery — DS Photography & Films',
  },
  {
    number: '05',
    shortLabel: 'Coverage',
    heading: 'Mumbai & Maharashtra Photography Coverage',
    description:
      'Based in Mumbai, we provide wedding and portrait photography across Mumbai, Thane, Navi Mumbai, Pune, Nashik, Alibaug, Lonavala and destinations throughout Maharashtra.',
    image: coveragePhoto,
    thumb: coverageThumb,
    desktopPos: '50% 34%',
    mobilePos: '50% 38%',
    alt: 'Wedding photography across Mumbai, Alibaug, and heritage venues in Maharashtra by Dishant Shelar',
    imgTitle: 'Mumbai & Maharashtra Photography Coverage — DS Photography & Films',
  },
];

// Corner inward displacement offsets for camera focus-lock feel
const FOCUS_INWARD_OFFSETS = [
  { x: 7, y: 7 },   // Top-left
  { x: -7, y: 7 },  // Top-right
  { x: 7, y: -7 },  // Bottom-left
  { x: -7, y: -7 }, // Bottom-right
];

export default function WhyChooseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [photoTransition, setPhotoTransition] = useState({
    baseIndex: 0,
    incomingIndex: null,
    key: 0,
  });
  const [counterState, setCounterState] = useState({
    current: '01',
    prev: null,
    key: 0,
  });

  const sectionRef = useRef(null);
  const curtainRef = useRef(null);
  const baseLayerRef = useRef(null);
  const incomingLayerRef = useRef(null);
  const bracketRefs = useRef([]);
  const counterCurrentRef = useRef(null);
  const counterPrevRef = useRef(null);

  const desktopTablistRef = useRef(null);
  const desktopHighlightRef = useRef(null);
  const desktopDotRef = useRef(null);
  const desktopTabRefs = useRef([]);

  const mobileTablistRef = useRef(null);
  const mobileIndicatorRef = useRef(null);
  const mobileTabRefs = useRef([]);

  const panelRefs = useRef([]);
  const ctaLinkRef = useRef(null);
  const ctaMagnetInnerRef = useRef(null);
  const magnetQuickX = useRef(null);
  const magnetQuickY = useRef(null);

  const selectionTokenRef = useRef(0);
  const hasMountedHighlightRef = useRef(false);
  const hasMountedTransitionRef = useRef(false);
  const decodedCacheRef = useRef(new Map());

  // Sync --navbar-height via ResizeObserver for accurate desktop 100svh viewport budget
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

  // Preload + decode an image safely once and share promise to prevent redundant downloads
  const ensureImageReady = useCallback((src) => {
    if (!src || typeof window === 'undefined') return Promise.resolve();
    if (decodedCacheRef.current.has(src)) {
      return decodedCacheRef.current.get(src);
    }

    const promise = new Promise((resolve) => {
      const img = new window.Image();
      img.src = src;

      const finish = () => resolve();
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(() => {
          if (img.complete) finish();
          else {
            img.onload = finish;
            img.onerror = finish;
          }
        });
      } else if (img.complete) {
        finish();
      } else {
        img.onload = finish;
        img.onerror = finish;
      }
    });

    decodedCacheRef.current.set(src, promise);
    return promise;
  }, []);

  // Select reason with monotonic token guard so rapid clicks never let slow older loads win
  const handleSelectReason = useCallback(
    (nextIndex) => {
      if (nextIndex === activeIndex || nextIndex < 0 || nextIndex >= PILLARS.length) {
        return;
      }

      const token = ++selectionTokenRef.current;

      // Update active semantic state immediately for instant indicator, counter & text response
      setActiveIndex(nextIndex);
      setCounterState((prev) => ({
        current: PILLARS[nextIndex].number,
        prev: prev.current,
        key: token,
      }));

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        setPhotoTransition({ baseIndex: nextIndex, incomingIndex: null, key: token });
        return;
      }

      // Decode incoming image before triggering two-layer crossfade
      ensureImageReady(PILLARS[nextIndex].image).then(() => {
        if (selectionTokenRef.current !== token) return;
        setPhotoTransition((prev) => ({
          baseIndex: prev.baseIndex,
          incomingIndex: nextIndex,
          key: token,
        }));
      });

      // Quietly warm the next adjacent image
      ensureImageReady(PILLARS[(nextIndex + 1) % PILLARS.length].image);
    },
    [activeIndex, ensureImageReady]
  );

  // Sync sliding highlight bar + dot (desktop) and active indicator (mobile) across layout changes
  const syncActiveIndicators = useCallback(
    (animate = true) => {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const shouldAnimate = animate && !prefersReducedMotion;

      // Desktop highlight + travelling dot
      const targetBtn = desktopTabRefs.current[activeIndex];
      const highlightEl = desktopHighlightRef.current;
      const dotEl = desktopDotRef.current;
      if (targetBtn && highlightEl && targetBtn.offsetHeight > 0) {
        const targetY = targetBtn.offsetTop;
        const targetH = targetBtn.offsetHeight;

        gsap.killTweensOf(highlightEl);
        if (shouldAnimate) {
          gsap.to(highlightEl, {
            y: targetY,
            height: targetH,
            duration: 0.45,
            ease: 'power3.inOut',
            overwrite: 'auto',
          });
        } else {
          gsap.set(highlightEl, { y: targetY, height: targetH });
        }

        if (dotEl) {
          const dotY = targetY + targetH / 2 - 3;
          gsap.killTweensOf(dotEl);
          if (shouldAnimate) {
            gsap.to(dotEl, {
              y: dotY,
              duration: 0.45,
              ease: 'power3.inOut',
              overwrite: 'auto',
            });
          } else {
            gsap.set(dotEl, { y: dotY });
          }
        }
      }

      // Mobile contact-sheet sliding bottom bar indicator
      const thumbBtn = mobileTabRefs.current[activeIndex];
      const mobileInd = mobileIndicatorRef.current;
      if (thumbBtn && mobileInd && thumbBtn.offsetWidth > 0) {
        const targetX = thumbBtn.offsetLeft;
        const targetW = thumbBtn.offsetWidth;
        gsap.killTweensOf(mobileInd);
        if (shouldAnimate) {
          gsap.to(mobileInd, {
            x: targetX,
            width: targetW,
            duration: 0.35,
            ease: 'power3.inOut',
            overwrite: 'auto',
          });
        } else {
          gsap.set(mobileInd, { x: targetX, width: targetW });
        }
      }
    },
    [activeIndex]
  );

  // Align highlight synchronously before paint on selection, and re-align on resize/font load/zoom
  useLayoutEffect(() => {
    syncActiveIndicators(hasMountedHighlightRef.current);
    hasMountedHighlightRef.current = true;
  }, [syncActiveIndicators]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const realign = () => syncActiveIndicators(false);

    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(realign);
      if (desktopTablistRef.current) ro.observe(desktopTablistRef.current);
      if (mobileTablistRef.current) ro.observe(mobileTablistRef.current);
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        realign();
        ScrollTrigger.refresh();
      });
    }

    window.addEventListener('resize', realign, { passive: true });
    window.addEventListener('orientationchange', realign, { passive: true });

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', realign);
      window.removeEventListener('orientationchange', realign);
    };
  }, [syncActiveIndicators]);

  // 1) MASTER SECTION ENTRANCE TIMELINE (Plays once, honors prefers-reduced-motion)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(
          [
            '.vf-enter-eyebrow',
            '.vf-heading-word',
            '.vf-curtain-mask',
            '.vf-base-photo-img',
            '.viewfinder-bracket',
            '.vf-counter-wrap',
            '.vf-list-top-divider',
            '.vf-row-divider',
            '.vf-row-num',
            '.vf-row-title',
            '.vf-highlight-layer',
            '.vf-active-dot',
            '.vf-mobile-thumb',
            '.vf-mobile-indicator',
            '.vf-initial-desc',
            '.vf-cta-divider',
            '.vf-cta-copy',
            '.vf-cta-btn',
          ],
          { clearProps: 'all' }
        );
      });

      // Desktop (>= 1024px) Master Choreographed Exhibition Entrance
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.set('.vf-enter-eyebrow', { opacity: 0, x: -16, filter: 'blur(5px)' });
        gsap.set('.vf-heading-word', { yPercent: 60, opacity: 0, filter: 'blur(9px)', willChange: 'transform, opacity, filter' });
        gsap.set('.vf-curtain-mask', { clipPath: 'inset(0% 100% 0% 0%)', willChange: 'clip-path' });
        gsap.set('.vf-base-photo-img', { scale: 1.06, willChange: 'transform' });
        gsap.set(['.vf-list-top-divider', '.vf-row-divider'], {
          scaleX: 0,
          transformOrigin: 'left center',
        });
        gsap.set(['.vf-row-num', '.vf-row-title'], { opacity: 0, y: 14 });
        gsap.set(['.vf-highlight-layer', '.vf-active-dot'], { opacity: 0 });

        bracketRefs.current.forEach((b, i) => {
          if (!b) return;
          const off = FOCUS_INWARD_OFFSETS[i];
          gsap.set(b, { opacity: 0, x: -off.x, y: -off.y });
        });
        gsap.set('.vf-counter-wrap', { opacity: 0, y: 6 });
        gsap.set('.vf-initial-desc', { opacity: 0, y: 8 });
        gsap.set('.vf-cta-divider', { scaleX: 0, transformOrigin: 'left center' });
        gsap.set(['.vf-cta-copy', '.vf-cta-btn'], { opacity: 0, y: 10 });

        const masterTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true,
          },
          onComplete: () => {
            gsap.set(['.vf-curtain-mask', '.vf-base-photo-img', '.vf-heading-word', '.vf-enter-eyebrow'], {
              clearProps: 'willChange,clipPath,filter',
            });
          },
        });

        // 0.00s: Eyebrow directional blur-to-clear reveal
        masterTl.to(
          '.vf-enter-eyebrow',
          { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.48, ease: 'power3.out' },
          0
        );

        // 0.08s: Word-by-word blur-to-clear heading reveal
        masterTl.to(
          '.vf-heading-word',
          {
            yPercent: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.72,
            stagger: 0.075,
            ease: 'power3.out',
          },
          0.08
        );

        // 0.15s: Horizontal curtain reveal + 1.06 -> 1 image settle
        masterTl.to(
          '.vf-curtain-mask',
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.05,
            ease: 'power3.inOut',
          },
          0.15
        );
        masterTl.to(
          '.vf-base-photo-img',
          {
            scale: 1,
            duration: 1.05,
            ease: 'power3.inOut',
          },
          0.15
        );

        // 0.30s: Editorial reasons list stagger
        masterTl.to(
          '.vf-list-top-divider',
          { scaleX: 1, duration: 0.5, ease: 'power3.out' },
          0.3
        );
        masterTl.to(
          '.vf-row-divider',
          { scaleX: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out' },
          0.32
        );
        masterTl.to(
          '.vf-row-num',
          { opacity: 1, y: 0, duration: 0.52, stagger: 0.08, ease: 'power3.out' },
          0.32
        );
        masterTl.to(
          '.vf-row-title',
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: 'power3.out' },
          0.34
        );
        masterTl.to(
          ['.vf-highlight-layer', '.vf-active-dot'],
          { opacity: 1, duration: 0.45, ease: 'power2.out' },
          0.42
        );

        // 0.75s: Four viewfinder corners settle inward 8px + counter fades in
        masterTl.to(
          bracketRefs.current.filter(Boolean),
          {
            opacity: 0.85,
            x: 0,
            y: 0,
            duration: 0.46,
            ease: 'power3.out',
            stagger: 0.03,
          },
          0.75
        );
        masterTl.to(
          '.vf-counter-wrap',
          { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' },
          0.8
        );

        // 0.85s: Initial active description gently appears
        masterTl.to(
          '.vf-initial-desc',
          { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out' },
          0.85
        );

        // 1.00s: Booking divider, supporting text, and CTA complete by ~1.45s
        masterTl.to(
          '.vf-cta-divider',
          { scaleX: 1, duration: 0.5, ease: 'power3.out' },
          1.0
        );
        masterTl.to(
          ['.vf-cta-copy', '.vf-cta-btn'],
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.08, ease: 'power3.out' },
          1.05
        );
      });

      // Mobile & Portrait Tablet (< 1024px) Compact Fast Entrance
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.set('.vf-enter-eyebrow', { opacity: 0, x: -12, filter: 'blur(4px)' });
        gsap.set('.vf-heading-word', { yPercent: 55, opacity: 0, filter: 'blur(8px)', willChange: 'transform, opacity, filter' });
        gsap.set('.vf-curtain-mask', { clipPath: 'inset(0% 100% 0% 0%)', willChange: 'clip-path' });
        gsap.set('.vf-base-photo-img', { scale: 1.03, willChange: 'transform' });
        bracketRefs.current.forEach((b, i) => {
          if (!b) return;
          const off = FOCUS_INWARD_OFFSETS[i];
          gsap.set(b, { opacity: 0, x: -off.x, y: -off.y });
        });
        gsap.set('.vf-counter-wrap', { opacity: 0 });
        gsap.set('.vf-mobile-thumb', { opacity: 0, y: 10 });
        gsap.set('.vf-mobile-indicator', { opacity: 0 });
        gsap.set('.vf-initial-desc', { opacity: 0, y: 8 });
        gsap.set('.vf-cta-divider', { scaleX: 0, transformOrigin: 'left center' });
        gsap.set(['.vf-cta-copy', '.vf-cta-btn'], { opacity: 0, y: 10 });

        const mobileTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            once: true,
          },
          onComplete: () => {
            gsap.set(['.vf-curtain-mask', '.vf-base-photo-img', '.vf-heading-word', '.vf-enter-eyebrow'], {
              clearProps: 'willChange,clipPath,filter',
            });
          },
        });

        mobileTl
          .to('.vf-enter-eyebrow', { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.42, ease: 'power3.out' }, 0)
          .to(
            '.vf-heading-word',
            { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 0.66, stagger: 0.065, ease: 'power3.out' },
            0.06
          )
          .to(
            '.vf-curtain-mask',
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.72, ease: 'power3.inOut' },
            0.12
          )
          .to(
            '.vf-base-photo-img',
            { scale: 1, duration: 0.72, ease: 'power3.inOut' },
            0.12
          )
          .to(
            '.vf-mobile-thumb',
            { opacity: 1, y: 0, duration: 0.4, stagger: 0.045, ease: 'power3.out' },
            0.3
          )
          .to('.vf-mobile-indicator', { opacity: 1, duration: 0.3 }, 0.36)
          .to(
            bracketRefs.current.filter(Boolean),
            { opacity: 0.85, x: 0, y: 0, duration: 0.4, ease: 'power3.out' },
            0.45
          )
          .to('.vf-counter-wrap', { opacity: 1, duration: 0.3 }, 0.48)
          .to('.vf-initial-desc', { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }, 0.55)
          .to('.vf-cta-divider', { scaleX: 1, duration: 0.4, ease: 'power3.out' }, 0.62)
          .to(
            ['.vf-cta-copy', '.vf-cta-btn'],
            { opacity: 1, y: 0, duration: 0.38, stagger: 0.06, ease: 'power3.out' },
            0.66
          );
      });

      const handleLoad = () => ScrollTrigger.refresh();
      window.addEventListener('load', handleLoad, { passive: true });
      return () => window.removeEventListener('load', handleLoad);
    },
    { scope: sectionRef }
  );

  // 2) TWO-LAYER OVERLAPPING PHOTOGRAPH CROSSFADE + CAMERA FOCUS-LOCK
  useEffect(() => {
    const incomingIdx = photoTransition.incomingIndex;
    const token = photoTransition.key;
    if (incomingIdx === null || !incomingLayerRef.current) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const incomingEl = incomingLayerRef.current;
    gsap.killTweensOf(incomingEl);

    // Photograph Layer B crossfade over resting Layer A
    gsap.fromTo(
      incomingEl,
      {
        opacity: 0,
        scale: 1.025,
        filter: isMobile ? 'none' : 'blur(2px)',
        willChange: isMobile ? 'transform, opacity' : 'transform, opacity, filter',
      },
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: isMobile ? 0.42 : 0.5,
        ease: 'power3.out',
        overwrite: 'auto',
        onComplete: () => {
          gsap.set(incomingEl, { filter: 'none', willChange: 'auto' });
          if (selectionTokenRef.current === token) {
            setPhotoTransition({ baseIndex: incomingIdx, incomingIndex: null, key: token });
          }
        },
      }
    );

    // Coordinated 4-corner camera focus-lock inward pulse (400ms total)
    bracketRefs.current.forEach((bracket, bIdx) => {
      if (!bracket) return;
      const offset = FOCUS_INWARD_OFFSETS[bIdx];
      gsap.killTweensOf(bracket);
      const bTl = gsap.timeline({ overwrite: true });
      bTl
        .to(bracket, {
          x: offset.x,
          y: offset.y,
          opacity: 1,
          duration: 0.16,
          ease: 'power2.out',
        })
        .to(bracket, {
          x: 0,
          y: 0,
          opacity: 0.85,
          duration: 0.24,
          ease: 'power3.out',
        });
    });

    return undefined;
  }, [photoTransition.incomingIndex, photoTransition.key]);

  // 3) ROLLING COUNTER DIGIT ANIMATION (01 -> 02, "/ 05" stationary)
  useEffect(() => {
    if (!counterState.prev) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const curEl = counterCurrentRef.current;
    const prevEl = counterPrevRef.current;
    if (prefersReducedMotion) {
      if (curEl) gsap.set(curEl, { yPercent: 0, opacity: 1 });
      if (prevEl) gsap.set(prevEl, { opacity: 0 });
      return undefined;
    }

    if (prevEl) {
      gsap.killTweensOf(prevEl);
      gsap.fromTo(
        prevEl,
        { yPercent: 0, opacity: 1 },
        { yPercent: -105, opacity: 0, duration: 0.26, ease: 'power3.out', overwrite: true }
      );
    }
    if (curEl) {
      gsap.killTweensOf(curEl);
      gsap.fromTo(
        curEl,
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.28, ease: 'power3.out', overwrite: true }
      );
    }

    return undefined;
  }, [counterState]);

  // 4) DESCRIPTION REVEAL (Restrained phrase/word stagger on desktop, clean fade-slide on mobile)
  useEffect(() => {
    if (!hasMountedTransitionRef.current) {
      hasMountedTransitionRef.current = true;
      return undefined;
    }

    const activePanel = panelRefs.current[activeIndex];
    if (!activePanel) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    const headingEl = activePanel.querySelector('.vf-panel-mobile-heading');
    const wordEls = activePanel.querySelectorAll('.vf-desc-word');

    gsap.killTweensOf([activePanel, headingEl, ...wordEls].filter(Boolean));

    if (prefersReducedMotion) {
      gsap.set([activePanel, headingEl, ...wordEls].filter(Boolean), {
        opacity: 1,
        y: 0,
      });
      return undefined;
    }

    if (isMobile || !wordEls.length) {
      gsap.fromTo(
        activePanel,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.28, ease: 'power3.out', overwrite: 'auto' }
      );
    } else {
      gsap.set(activePanel, { opacity: 1, y: 0 });
      if (headingEl) {
        gsap.fromTo(
          headingEl,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.28, ease: 'power3.out', overwrite: 'auto' }
        );
      }
      gsap.fromTo(
        wordEls,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.24,
          stagger: { amount: 0.16, from: 'start' },
          delay: 0.04,
          ease: 'power3.out',
          overwrite: 'auto',
        }
      );
    }

    return undefined;
  }, [activeIndex]);

  // 5) REACT BITS MAGNET-INSPIRED SUBTLE CTA HOVER (Desktop fine pointers only)
  useEffect(() => {
    const innerEl = ctaMagnetInnerRef.current;
    if (typeof window === 'undefined' || !innerEl) return undefined;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReducedMotion || !isFinePointer) return undefined;

    magnetQuickX.current = gsap.quickTo(innerEl, 'x', {
      duration: 0.35,
      ease: 'power3.out',
    });
    magnetQuickY.current = gsap.quickTo(innerEl, 'y', {
      duration: 0.35,
      ease: 'power3.out',
    });

    return () => {
      gsap.killTweensOf(innerEl);
      magnetQuickX.current = null;
      magnetQuickY.current = null;
    };
  }, []);

  const handleCtaMouseMove = (e) => {
    if (!ctaLinkRef.current || !magnetQuickX.current || !magnetQuickY.current) return;
    const rect = ctaLinkRef.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    magnetQuickX.current(Math.max(-4, Math.min(4, relX * 4)));
    magnetQuickY.current(Math.max(-3.5, Math.min(3.5, relY * 3.5)));
  };

  const handleCtaMouseLeave = () => {
    if (magnetQuickX.current) magnetQuickX.current(0);
    if (magnetQuickY.current) magnetQuickY.current(0);
  };

  const handleTabKeyDown = (e, currentIdx, isDesktopList) => {
    const refs = isDesktopList ? desktopTabRefs : mobileTabRefs;
    const prevKey = isDesktopList ? 'ArrowUp' : 'ArrowLeft';
    const nextKey = isDesktopList ? 'ArrowDown' : 'ArrowRight';

    let targetIdx = null;
    if (
      e.key === nextKey ||
      (!isDesktopList && e.key === 'ArrowDown') ||
      (isDesktopList && e.key === 'ArrowRight')
    ) {
      targetIdx = (currentIdx + 1) % PILLARS.length;
    } else if (
      e.key === prevKey ||
      (!isDesktopList && e.key === 'ArrowUp') ||
      (isDesktopList && e.key === 'ArrowLeft')
    ) {
      targetIdx = (currentIdx - 1 + PILLARS.length) % PILLARS.length;
    } else if (e.key === 'Home') {
      targetIdx = 0;
    } else if (e.key === 'End') {
      targetIdx = PILLARS.length - 1;
    }

    if (targetIdx !== null) {
      e.preventDefault();
      handleSelectReason(targetIdx);
      refs.current[targetIdx]?.focus();
    }
  };

  const basePillar = PILLARS[photoTransition.baseIndex] || PILLARS[0];
  const incomingPillar =
    photoTransition.incomingIndex !== null ? PILLARS[photoTransition.incomingIndex] : null;

  return (
    <section
      id="why-choose"
      ref={sectionRef}
      aria-labelledby="why-choose-heading"
      className="viewfinder-section w-full bg-[#FAF8F5] text-[#101010] border-t border-[#E3DBCC] relative overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto w-full px-4 min-[360px]:px-5 sm:px-8 lg:px-8 xl:px-14">
        {/* Compact Section Header */}
        <header className="viewfinder-header mb-5 sm:mb-6 lg:mb-6">
          <span className="vf-enter-eyebrow block text-[11px] font-sans tracking-[0.22em] uppercase text-[#625D55] font-medium mb-1.5">
            THE DS EXPERIENCE
          </span>

          {/* SplitText Accessible Word-Masked Heading */}
          <h2
            id="why-choose-heading"
            className="viewfinder-heading font-serif font-normal text-[#101010]"
          >
            <span className="sr-only">Why Choose DS Photography &amp; Films?</span>
            <span aria-hidden="true">
              {HEADING_WORDS.map((word, wIdx) => (
                <React.Fragment key={wIdx}>
                  <span className="vf-split-mask">
                    <span className="vf-heading-word">{word}</span>
                  </span>
                  {wIdx < HEADING_WORDS.length - 1 ? ' ' : ''}
                </React.Fragment>
              ))}
            </span>
          </h2>
        </header>

        {/* Main Interactive Viewfinder Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 xl:gap-12 items-stretch">
          {/* LEFT COLUMN: Stationary Stage Container with Two Overlapping Photograph Layers */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="viewfinder-stage relative w-full max-w-[640px] lg:max-w-none mx-auto aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto rounded-[8px] overflow-hidden bg-[#E8E2D5]">
              {/* Curtain Reveal Mask Inside Stationary Container */}
              <div ref={curtainRef} className="vf-curtain-mask absolute inset-0 w-full h-full">
                {/* Base Photograph Layer (Remains visible until incoming finishes) */}
                <div
                  ref={baseLayerRef}
                  className="viewfinder-photo-layer absolute inset-0 w-full h-full z-10 pointer-events-none"
                >
                  <img
                    src={basePillar.image}
                    alt={basePillar.alt}
                    title={basePillar.imgTitle}
                    width="600"
                    height="750"
                    loading="eager"
                    decoding="async"
                    style={{
                      '--pos-desktop': basePillar.desktopPos,
                      '--pos-mobile': basePillar.mobilePos,
                    }}
                    className="vf-base-photo-img viewfinder-photo-img w-full h-full object-cover select-none block"
                  />
                </div>

                {/* Incoming Crossfade Layer (Removed cleanly once transition settles) */}
                {incomingPillar && (
                  <div
                    key={photoTransition.key}
                    ref={incomingLayerRef}
                    className="viewfinder-photo-layer absolute inset-0 w-full h-full z-20 pointer-events-none"
                  >
                    <img
                      src={incomingPillar.image}
                      alt={incomingPillar.alt}
                      title={incomingPillar.imgTitle}
                      width="600"
                      height="750"
                      decoding="async"
                      style={{
                        '--pos-desktop': incomingPillar.desktopPos,
                        '--pos-mobile': incomingPillar.mobilePos,
                      }}
                      className="viewfinder-photo-img w-full h-full object-cover select-none block"
                    />
                  </div>
                )}
              </div>

              {/* Four Minimal Camera Viewfinder Focus Corners & Rolling Counter */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-3 sm:inset-4 z-30">
                <svg
                  ref={(el) => (bracketRefs.current[0] = el)}
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="viewfinder-bracket absolute top-0 left-0 opacity-85"
                >
                  <path d="M1 19V1H19" stroke="#FDFCF8" strokeWidth="1.5" strokeLinecap="square" />
                </svg>

                <svg
                  ref={(el) => (bracketRefs.current[1] = el)}
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="viewfinder-bracket absolute top-0 right-0 opacity-85"
                >
                  <path d="M1 1H19V19" stroke="#FDFCF8" strokeWidth="1.5" strokeLinecap="square" />
                </svg>

                <svg
                  ref={(el) => (bracketRefs.current[2] = el)}
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="viewfinder-bracket absolute bottom-0 left-0 opacity-85"
                >
                  <path d="M1 1V19H19" stroke="#FDFCF8" strokeWidth="1.5" strokeLinecap="square" />
                </svg>

                <svg
                  ref={(el) => (bracketRefs.current[3] = el)}
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="viewfinder-bracket absolute bottom-0 right-0 opacity-85"
                >
                  <path d="M19 1V19H1" stroke="#FDFCF8" strokeWidth="1.5" strokeLinecap="square" />
                </svg>

                {/* Rolling Camera Frame Counter ("/ 05" stationary) */}
                <span className="vf-counter-wrap absolute bottom-1.5 right-2 inline-flex items-center gap-[0.35ch] font-mono text-[11px] tracking-[0.16em] text-[#FDFCF8]/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)] select-none tabular-nums">
                  <span className="vf-counter-slot">
                    {counterState.prev && (
                      <span
                        key={`prev-${counterState.key}`}
                        ref={counterPrevRef}
                        className="vf-counter-digit"
                      >
                        {counterState.prev}
                      </span>
                    )}
                    <span
                      key={`cur-${counterState.key}`}
                      ref={counterCurrentRef}
                      className="vf-counter-digit"
                    >
                      {counterState.current}
                    </span>
                  </span>
                  <span>/ 05</span>
                </span>
              </div>
            </div>

            {/* MOBILE & PORTRAIT TABLET (< 1024px): Contact-Sheet Thumbnails + Sliding Bar */}
            <div
              ref={mobileTablistRef}
              role="tablist"
              aria-label="Photography reasons contact sheet"
              aria-orientation="horizontal"
              className="relative flex lg:hidden items-start justify-between gap-1.5 min-[360px]:gap-2 max-w-[640px] w-full mx-auto mt-3 pb-1.5"
            >
              {/* Shared Sliding Selection Underline for Mobile Thumbnails */}
              <span
                ref={mobileIndicatorRef}
                aria-hidden="true"
                className="vf-mobile-indicator absolute bottom-0 left-0 h-[1.5px] bg-[#101010] pointer-events-none"
              />

              {PILLARS.map((pillar, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={pillar.number}
                    ref={(el) => (mobileTabRefs.current[idx] = el)}
                    id={`why-tab-mobile-${pillar.number}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`why-panel-${pillar.number}`}
                    aria-label={`${pillar.number}: ${pillar.heading}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => handleSelectReason(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx, false)}
                    className="vf-mobile-thumb viewfinder-thumb-btn group flex-1 min-w-0 min-h-[44px] flex flex-col items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-[#101010] focus-visible:outline-offset-2 rounded-[6px]"
                  >
                    <span
                      className={`block w-full aspect-[4/3] rounded-[6px] overflow-hidden border transition-all duration-250 ${
                        isActive
                          ? 'border-[#101010] opacity-100'
                          : 'border-[#D9D0C1] opacity-60 group-hover:opacity-90'
                      }`}
                    >
                      <img
                        src={pillar.thumb}
                        alt=""
                        aria-hidden="true"
                        width="160"
                        height="120"
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: pillar.mobilePos }}
                        className="w-full h-full object-cover block select-none"
                      />
                    </span>
                    <span
                      className={`font-sans text-[10px] min-[360px]:text-[11px] sm:text-[12px] tracking-[-0.01em] min-[360px]:tracking-normal leading-tight truncate max-w-full transition-colors duration-200 ${
                        isActive ? 'text-[#101010] font-semibold' : 'text-[#5C574F] font-normal'
                      }`}
                    >
                      {pillar.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Selectable Editorial List + Single Active Description + Magnetic CTA */}
          <div className="lg:col-span-6 flex flex-col justify-center max-w-[640px] lg:max-w-none w-full mx-auto">
            {/* DESKTOP (>= 1024px): 5 Selectable Editorial Reasons with Shared Sliding Highlight */}
            <div
              ref={desktopTablistRef}
              role="tablist"
              aria-label="Reasons to choose DS Photography & Films"
              aria-orientation="vertical"
              className="hidden lg:flex flex-col relative"
            >
              {/* Top Section Hairline */}
              <div aria-hidden="true" className="vf-list-top-divider h-[1px] w-full bg-[#E3DBCC]" />

              {/* Shared Sliding Active-Row Background */}
              <div
                ref={desktopHighlightRef}
                aria-hidden="true"
                className="vf-highlight-layer absolute top-0 left-0 w-full bg-[#F3EFE6]/95 rounded-[4px] pointer-events-none z-0"
              />

              {/* Shared Travelling Black Active Indicator Dot */}
              <span
                ref={desktopDotRef}
                aria-hidden="true"
                className="vf-active-dot absolute top-0 right-3.5 h-1.5 w-1.5 rounded-full bg-[#101010] pointer-events-none z-20"
              />

              {PILLARS.map((pillar, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={pillar.number}
                    ref={(el) => (desktopTabRefs.current[idx] = el)}
                    id={`why-tab-desktop-${pillar.number}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`why-panel-${pillar.number}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => handleSelectReason(idx)}
                    onMouseEnter={() => ensureImageReady(pillar.image)}
                    onFocus={() => ensureImageReady(pillar.image)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx, true)}
                    className={`viewfinder-reason-btn group relative z-10 w-full text-left px-3 pr-8 py-2.5 xl:py-3 flex items-center gap-3.5 transition-colors duration-300 cursor-pointer bg-transparent border-0 focus-visible:outline-2 focus-visible:outline-[#101010] focus-visible:outline-offset-[-2px] ${
                      isActive ? 'text-[#101010]' : 'text-[#5C574F] hover:text-[#101010]'
                    }`}
                  >
                    <span
                      className={`vf-row-num font-mono text-[11px] tracking-[0.14em] shrink-0 transition-colors duration-300 ${
                        isActive ? 'text-[#101010] font-semibold' : 'text-[#8C8478]'
                      }`}
                    >
                      {pillar.number}
                    </span>
                    <span
                      className={`vf-row-title font-serif text-[18px] xl:text-[20.5px] font-normal leading-snug transition-colors duration-300 ${
                        isActive ? 'text-[#101010]' : 'text-[#4A463F] group-hover:text-[#101010]'
                      }`}
                    >
                      {pillar.heading}
                    </span>

                    {/* Individual Bottom Divider Animated ScaleX 0 -> 1 */}
                    <span
                      aria-hidden="true"
                      className="vf-row-divider absolute bottom-0 left-0 right-0 h-[1px] bg-[#E3DBCC] pointer-events-none"
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Reason Tabpanels (Consistent reserved space to avoid button jump) */}
            <div className="vf-initial-desc pt-1 lg:pt-4 min-h-[96px] lg:min-h-[92px]">
              {PILLARS.map((pillar, idx) => {
                const isActive = activeIndex === idx;
                const descWords = pillar.description.split(' ');
                return (
                  <div
                    key={pillar.number}
                    id={`why-panel-${pillar.number}`}
                    ref={(el) => (panelRefs.current[idx] = el)}
                    role="tabpanel"
                    aria-labelledby={`why-panel-heading-${pillar.number}`}
                    hidden={!isActive}
                    className="viewfinder-panel-content"
                  >
                    <h3
                      id={`why-panel-heading-${pillar.number}`}
                      className="vf-panel-mobile-heading font-serif text-[21px] sm:text-[23px] lg:sr-only font-normal text-[#101010] leading-snug mb-1.5"
                    >
                      {pillar.heading}
                    </h3>
                    <p className="font-sans text-[15px] sm:text-[16px] xl:text-[17px] text-[#3D3A34] leading-[1.6]">
                      <span className="sr-only">{pillar.description}</span>
                      <span aria-hidden="true">
                        {descWords.map((w, wIdx) => (
                          <React.Fragment key={wIdx}>
                            <span className="vf-desc-word">{w}</span>
                            {wIdx < descWords.length - 1 ? ' ' : ''}
                          </React.Fragment>
                        ))}
                      </span>
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Booking Row with Animated Divider, Supporting Copy & Magnetic Button */}
            <div className="relative pt-4 lg:pt-5 mt-4 lg:mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div
                aria-hidden="true"
                className="vf-cta-divider absolute top-0 left-0 right-0 h-[1px] bg-[#E3DBCC]/85"
              />

              <p className="vf-cta-copy font-sans text-[13.5px] sm:text-[14px] text-[#5C574F]">
                Let&apos;s plan your special day.
              </p>

              <Link
                ref={ctaLinkRef}
                to="/services#book"
                onMouseMove={handleCtaMouseMove}
                onMouseLeave={handleCtaMouseLeave}
                className="vf-cta-btn group/cta relative inline-flex items-center justify-center w-full lg:w-auto min-h-[48px] lg:min-h-[44px] bg-[#101010] hover:bg-[#242424] text-[#FDFCF8] px-7 py-3 rounded-full font-sans text-[14px] sm:text-[15px] font-medium tracking-[0.02em] transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#101010] focus-visible:outline-offset-3 shrink-0"
              >
                <span
                  ref={ctaMagnetInnerRef}
                  className="inline-flex items-center justify-center gap-2 pointer-events-none"
                >
                  <span>Check Availability</span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-out group-hover/cta:translate-x-[3px] group-hover/cta:-translate-y-[3px]"
                  />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
